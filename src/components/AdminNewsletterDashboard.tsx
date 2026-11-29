/**
 * Admin Newsletter Analytics & Subscriber Management Dashboard
 *
 * Visualizes cumulative subscriber velocity, acquisition source splits, and
 * a dedicated 30-day rolling daily acquisition bar chart powered by Recharts.
 * Can run standalone or embedded inside `AdminPortalView` / `DatabaseConsoleModal`.
 */
import React, { useEffect, useMemo, useState } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Lock,
  LogIn,
  Mail,
  Maximize2,
  Search,
  Trash2,
  TrendingUp,
  UserCheck,
  UserMinus,
  Users,
} from "lucide-react";
import { collection, onSnapshot } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { useAuth } from "../context/AuthContext";
import {
  DbNewsletterSubscriber,
  deleteNewsletterSubscriberInDb,
  toMillis,
  updateNewsletterSubscriberStatusInDb,
} from "../services/database";

type TimeWindow = "7d" | "30d" | "90d" | "all";
type SourceFilter = "all" | "footer" | "modal" | "webmcp";
type StatusFilter = "all" | "active" | "unsubscribed";

interface AdminNewsletterDashboardProps {
  /** Pass pre-fetched live subscribers when embedded inside DatabaseConsoleModal to share a single listener */
  externalSubscribers?: DbNewsletterSubscriber[];
  /** Optional navigation callbacks for standalone full-page view or expanding from modal */
  onBackToHome?: () => void;
  onExpandFullView?: () => void;
  embedded?: boolean;
}

interface DailyPoint {
  dateKey: string;
  label: string;
  fullDate: string;
  dailySignups: number;
  cumulativeTotal: number;
  cumulativeActive: number;
  footerCount: number;
  modalCount: number;
  webmcpCount: number;
}

const SOURCE_LABELS: Record<DbNewsletterSubscriber["source"], string> = {
  footer: "Footer Form",
  modal: "Prompt Modal",
  webmcp: "WebMCP Tool",
};

const SOURCE_COLORS: Record<DbNewsletterSubscriber["source"], string> = {
  footer: "#f59e0b",
  modal: "#10b981",
  webmcp: "#38bdf8",
};

// Shared timestamp conversion helper lives in `src/services/database.ts` (`toMillis`)

function toDayKey(ms: number): string {
  const d = new Date(ms);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function startOfDayMs(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function formatShortDay(ms: number): string {
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function formatFullDate(ms: number): string {
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  if (/[",\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export const AdminNewsletterDashboard: React.FC<AdminNewsletterDashboardProps> = ({
  externalSubscribers,
  onBackToHome,
  onExpandFullView,
  embedded = false,
}) => {
  const { user, isAuthReady, isAdmin, isSigningIn, authError, signInWithGoogle } = useAuth();

  const [internalSubscribers, setInternalSubscribers] = useState<DbNewsletterSubscriber[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(externalSubscribers === undefined);
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("30d");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Only open our own Firestore listener if an outer parent didn't already pass `externalSubscribers`
  const shouldListenSelf = externalSubscribers === undefined;

  useEffect(() => {
    if (!shouldListenSelf) {
      setIsLoading(false);
      return;
    }

    if (!isAuthReady || !isAdmin) {
      setInternalSubscribers([]);
      setIsLoading(!isAuthReady);
      return;
    }

    setIsLoading(true);
    const path = "newsletter_subscribers";
    const unsubscribe = onSnapshot(
      collection(db, path),
      (snapshot) => {
        const rows: DbNewsletterSubscriber[] = snapshot.docs.map((d) => {
          const data = d.data();
          const source: DbNewsletterSubscriber["source"] =
            data.source === "modal" || data.source === "webmcp" ? data.source : "footer";
          const status: DbNewsletterSubscriber["status"] =
            data.status === "unsubscribed" ? "unsubscribed" : "active";
          return {
            id: d.id,
            email: String(data.email || ""),
            source,
            status,
            subscribedAtMs: toMillis(data.subscribedAt),
          };
        });
        rows.sort((a, b) => b.subscribedAtMs - a.subscribedAtMs);
        setInternalSubscribers(rows);
        setIsLoading(false);
      },
      (err) => {
        setIsLoading(false);
        handleFirestoreError(err, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [shouldListenSelf, isAuthReady, isAdmin]);

  const subscribers = externalSubscribers ?? internalSubscribers;

  // Compute all KPI numbers, daily time-series points, channel attribution, and 30-day rolling bars in one clean pass
  const analytics = useMemo(() => {
    const now = new Date();
    const todayStart = startOfDayMs(now);
    const dayMs = 24 * 60 * 60 * 1000;

    const windowDaysMap: Record<Exclude<TimeWindow, "all">, number> = {
      "7d": 7,
      "30d": 30,
      "90d": 90,
    };

    // Find earliest timestamp if we need the full range
    let earliestMs = Number.POSITIVE_INFINITY;
    for (const sub of subscribers) {
      if (sub.subscribedAtMs < earliestMs) earliestMs = sub.subscribedAtMs;
    }

    let rangeStartMs: number;
    if (timeWindow === "all") {
      if (Number.isFinite(earliestMs)) {
        const earliestDay = startOfDayMs(new Date(earliestMs));
        const maxLookback = todayStart - 179 * dayMs;
        rangeStartMs = Math.max(earliestDay, maxLookback);
      } else {
        rangeStartMs = todayStart - 29 * dayMs;
      }
    } else {
      rangeStartMs = todayStart - (windowDaysMap[timeWindow] - 1) * dayMs;
    }

    const rangeEndMs = todayStart + dayMs - 1;
    const spanDays = timeWindow === "all" ? 0 : windowDaysMap[timeWindow];
    const prevStartMs = rangeStartMs - spanDays * dayMs;
    const prevEndMs = rangeStartMs - 1;

    const thirtyDayStart = todayStart - 29 * dayMs;
    const prevThirtyStart = thirtyDayStart - 30 * dayMs;
    const prevThirtyEnd = thirtyDayStart - 1;

    // Single pass over subscribers collects totals, period comparisons, day buckets, and channel breakdowns
    let activeCount = 0;
    let windowSignups = 0;
    let prevWindowSignups = 0;
    let cumulativeTotal = 0;
    let cumulativeActive = 0;
    let prev30Total = 0;
    let cum30Total = 0;
    let cum30Active = 0;
    let channelSampleTotal = 0;

    const channelCounters: Record<
      DbNewsletterSubscriber["source"],
      { total: number; active: number }
    > = {
      footer: { total: 0, active: 0 },
      modal: { total: 0, active: 0 },
      webmcp: { total: 0, active: 0 },
    };

    const dayBucket = new Map<
      string,
      { total: number; active: number; footer: number; modal: number; webmcp: number }
    >();

    for (const sub of subscribers) {
      const ts = sub.subscribedAtMs;
      const isActive = sub.status === "active";
      if (isActive) activeCount += 1;

      const inSelectedWindow = ts >= rangeStartMs && ts <= rangeEndMs;
      if (inSelectedWindow) windowSignups += 1;
      if (timeWindow !== "all" && ts >= prevStartMs && ts <= prevEndMs) {
        prevWindowSignups += 1;
      }
      if (ts < rangeStartMs) {
        cumulativeTotal += 1;
        if (isActive) cumulativeActive += 1;
      }

      // Rolling 30-day baselines
      if (ts >= prevThirtyStart && ts <= prevThirtyEnd) prev30Total += 1;
      if (ts < thirtyDayStart) {
        cum30Total += 1;
        if (isActive) cum30Active += 1;
      }

      // Attribute acquisition channels for the active time window (or all-time)
      if (timeWindow === "all" || inSelectedWindow) {
        channelSampleTotal += 1;
        channelCounters[sub.source].total += 1;
        if (isActive) channelCounters[sub.source].active += 1;
      }

      // Group into calendar day buckets for charts
      const key = toDayKey(ts);
      const curr = dayBucket.get(key) ?? {
        total: 0,
        active: 0,
        footer: 0,
        modal: 0,
        webmcp: 0,
      };
      curr.total += 1;
      if (isActive) curr.active += 1;
      curr[sub.source] += 1;
      dayBucket.set(key, curr);
    }

    const totalCount = subscribers.length;
    const unsubscribedCount = totalCount - activeCount;
    const retentionRate = totalCount > 0 ? Math.round((activeCount / totalCount) * 100) : 0;

    let growthDeltaLabel = "Cumulative all-time";
    if (timeWindow !== "all") {
      if (prevWindowSignups === 0) {
        growthDeltaLabel =
          windowSignups > 0 ? `+${windowSignups} vs prior ${spanDays}d` : `0 vs prior ${spanDays}d`;
      } else {
        const pct = Math.round(((windowSignups - prevWindowSignups) / prevWindowSignups) * 100);
        growthDeltaLabel = `${pct >= 0 ? "+" : ""}${pct}% vs prior ${spanDays}d`;
      }
    }

    const series: DailyPoint[] = [];
    for (let cursor = rangeStartMs; cursor <= todayStart; cursor += dayMs) {
      const key = toDayKey(cursor);
      const bucket = dayBucket.get(key) ?? {
        total: 0,
        active: 0,
        footer: 0,
        modal: 0,
        webmcp: 0,
      };
      cumulativeTotal += bucket.total;
      cumulativeActive += bucket.active;

      series.push({
        dateKey: key,
        label: formatShortDay(cursor),
        fullDate: formatFullDate(cursor),
        dailySignups: bucket.total,
        cumulativeTotal,
        cumulativeActive,
        footerCount: bucket.footer,
        modalCount: bucket.modal,
        webmcpCount: bucket.webmcp,
      });
    }

    const channels = (["footer", "modal", "webmcp"] as const).map((srcKey) => {
      const counts = channelCounters[srcKey];
      const share = channelSampleTotal > 0 ? Math.round((counts.total / channelSampleTotal) * 100) : 0;
      return {
        key: srcKey,
        name: SOURCE_LABELS[srcKey],
        total: counts.total,
        active: counts.active,
        unsubscribed: counts.total - counts.active,
        share,
        color: SOURCE_COLORS[srcKey],
      };
    });

    const topChannel = [...channels].sort((a, b) => b.total - a.total)[0];

    let running30dTotal = 0;
    let last30PeakDay: { label: string; count: number } = { label: "—", count: 0 };

    const last30DaysSeries: Array<DailyPoint & { running30dTotal: number }> = [];
    for (let cursor = thirtyDayStart; cursor <= todayStart; cursor += dayMs) {
      const key = toDayKey(cursor);
      const bucket = dayBucket.get(key) ?? {
        total: 0,
        active: 0,
        footer: 0,
        modal: 0,
        webmcp: 0,
      };
      cum30Total += bucket.total;
      cum30Active += bucket.active;
      running30dTotal += bucket.total;

      if (bucket.total > last30PeakDay.count) {
        last30PeakDay = { label: formatShortDay(cursor), count: bucket.total };
      }

      last30DaysSeries.push({
        dateKey: key,
        label: formatShortDay(cursor),
        fullDate: formatFullDate(cursor),
        dailySignups: bucket.total,
        cumulativeTotal: cum30Total,
        cumulativeActive: cum30Active,
        footerCount: bucket.footer,
        modalCount: bucket.modal,
        webmcpCount: bucket.webmcp,
        running30dTotal,
      });
    }

    const last30Total = running30dTotal;
    const last30DailyAvg = (last30Total / 30).toFixed(1);
    const last30DeltaLabel =
      prev30Total === 0
        ? last30Total > 0
          ? `+${last30Total} vs prior 30d`
          : "0 vs prior 30d"
        : `${last30Total >= prev30Total ? "+" : ""}${Math.round(
            ((last30Total - prev30Total) / prev30Total) * 100
          )}% vs prior 30d`;

    return {
      totalCount,
      activeCount,
      unsubscribedCount,
      retentionRate,
      windowSignups,
      growthDeltaLabel,
      series,
      channels,
      topChannel,
      last30DaysSeries,
      last30Total,
      last30DailyAvg,
      last30PeakDay,
      last30DeltaLabel,
    };
  }, [subscribers, timeWindow]);

  const filteredSubscribers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subscribers.filter((sub) => {
      if (sourceFilter !== "all" && sub.source !== sourceFilter) return false;
      if (statusFilter !== "all" && sub.status !== statusFilter) return false;
      if (q && !sub.email.toLowerCase().includes(q) && !sub.source.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [subscribers, sourceFilter, statusFilter, searchQuery]);

  const handleToggleStatus = async (sub: DbNewsletterSubscriber) => {
    if (busyId) return;
    const nextStatus = sub.status === "active" ? "unsubscribed" : "active";
    setBusyId(sub.id);
    setActionError(null);
    try {
      await updateNewsletterSubscriberStatusInDb(sub.id, nextStatus);
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Failed to update subscriber status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteSubscriber = async (sub: DbNewsletterSubscriber) => {
    if (busyId) return;
    setBusyId(sub.id);
    setActionError(null);
    try {
      await deleteNewsletterSubscriberInDb(sub.id);
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Failed to delete subscriber.");
    } finally {
      setBusyId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = ["email", "source", "status", "subscribedAtIso"];
    const lines = [
      headers.join(","),
      ...filteredSubscribers.map((sub) =>
        [
          escapeCsvCell(sub.email),
          escapeCsvCell(sub.source),
          escapeCsvCell(sub.status),
          escapeCsvCell(new Date(sub.subscribedAtMs).toISOString()),
        ].join(",")
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `newsletter-subscribers-${toDayKey(Date.now())}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Auth loading state
  if (!isAuthReady) {
    return (
      <div className={embedded ? "py-10" : "min-h-screen bg-bg pt-28 pb-20 px-4 sm:px-8"}>
        <div className="max-w-6xl mx-auto border border-border-main bg-card-bg rounded-xl p-8 space-y-6 animate-pulse">
          <div className="h-6 w-64 bg-border-main rounded" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-bg/70 border border-border-main rounded-lg" />
            ))}
          </div>
          <div className="h-72 bg-bg/70 border border-border-main rounded-lg" />
        </div>
      </div>
    );
  }

  // Admin-only authorization gate
  if (!user || !isAdmin) {
    return (
      <div className={embedded ? "py-6" : "min-h-screen bg-bg pt-28 pb-20 px-4 sm:px-8"}>
        <div className="max-w-xl mx-auto border border-border-main bg-card-bg rounded-xl p-8 text-center space-y-5">
          <div className="w-12 h-12 mx-auto rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
            <Lock size={22} />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-text-main">
              Administrator Access Required
            </h2>
            <p className="text-sm text-text-dim font-sans leading-relaxed">
              {user
                ? `Signed in as ${user.email}. Newsletter subscriber analytics and trend visualizations are restricted to the verified administrator account.`
                : "Sign in with the verified administrator Google account to view newsletter subscription trends, growth cohorts, and subscriber management."}
            </p>
          </div>
          {authError && <p className="text-xs text-red-400 font-sans">{authError}</p>}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {!user && (
              <button
                type="button"
                disabled={isSigningIn}
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-amber-300 text-black font-ui font-bold text-xs uppercase tracking-widest rounded-lg transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <LogIn size={14} />
                <span>{isSigningIn ? "Connecting..." : "Admin Google Sign In"}</span>
              </button>
            )}
            {onBackToHome && (
              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-border-main hover:border-accent text-xs font-ui font-bold uppercase tracking-wider text-text-dim hover:text-text-main rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft size={14} />
                <span>Back to Journal</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={embedded ? "space-y-6" : "min-h-screen bg-bg pt-28 pb-20 px-4 sm:px-6 lg:px-10"}>
      <div className={embedded ? "space-y-6" : "max-w-7xl mx-auto space-y-6"}>
        {/* Top Bar Contract */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-border-main">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-ui uppercase tracking-widest text-text-dim">
              {onBackToHome && (
                <>
                  <button
                    type="button"
                    onClick={onBackToHome}
                    className="inline-flex items-center gap-1 text-accent hover:underline font-bold cursor-pointer"
                  >
                    <ArrowLeft size={12} /> Home
                  </button>
                  <span aria-hidden="true">/</span>
                </>
              )}
              <span>Admin</span>
              <span aria-hidden="true">/</span>
              <span className="text-text-main font-semibold">Newsletter Analytics</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-text-main flex items-center gap-2.5">
              <TrendingUp size={20} className="text-accent shrink-0" />
              <span>Newsletter Engagement &amp; Growth</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Time Window Selector */}
            <div
              role="group"
              aria-label="Analytics time range"
              className="inline-flex items-center bg-bg border border-border-main rounded-lg p-0.5"
            >
              {(
                [
                  { id: "7d", label: "7D" },
                  { id: "30d", label: "30D" },
                  { id: "90d", label: "90D" },
                  { id: "all", label: "All" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTimeWindow(opt.id)}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-ui font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    timeWindow === opt.id
                      ? "bg-accent text-black"
                      : "text-text-dim hover:text-text-main"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredSubscribers.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-main bg-bg hover:border-accent text-xs font-ui font-bold uppercase tracking-wider text-text-main transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <Download size={13} className="text-accent" />
              <span>Export CSV</span>
            </button>

            {onExpandFullView && (
              <button
                type="button"
                onClick={onExpandFullView}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent hover:bg-amber-300 text-black text-xs font-ui font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize2 size={13} />
                <span>Full View</span>
              </button>
            )}
          </div>
        </div>

        {/* Single-Elevation KPI Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-border-main bg-card-bg rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-border-main overflow-hidden">
          <div className="p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-ui uppercase tracking-wider text-text-dim">
              <span>Total Subscribers</span>
              <Users size={14} className="text-accent" />
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-text-main tabular-nums">
              {analytics.totalCount.toLocaleString()}
            </div>
            <p className="text-xs font-mono text-text-dim tabular-nums">
              {analytics.activeCount} active · {analytics.unsubscribedCount} unsubscribed
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-ui uppercase tracking-wider text-text-dim">
              <span>New ({timeWindow.toUpperCase()})</span>
              <TrendingUp size={14} className="text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-text-main tabular-nums">
              {analytics.windowSignups.toLocaleString()}
            </div>
            <p className="text-xs font-mono text-text-dim tabular-nums">
              {analytics.growthDeltaLabel}
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-ui uppercase tracking-wider text-text-dim">
              <span>Active Retention</span>
              <UserCheck size={14} className="text-accent" />
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-text-main tabular-nums">
              {analytics.retentionRate}%
            </div>
            <p className="text-xs font-mono text-text-dim tabular-nums">
              {analytics.activeCount} retained subscribers
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-ui uppercase tracking-wider text-text-dim">
              <span>Top Channel</span>
              <Mail size={14} className="text-sky-400" />
            </div>
            <div className="text-xl sm:text-2xl font-serif font-bold text-text-main truncate">
              {analytics.topChannel && analytics.topChannel.total > 0
                ? analytics.topChannel.name
                : "No signups yet"}
            </div>
            <p className="text-xs font-mono text-text-dim tabular-nums">
              {analytics.topChannel && analytics.topChannel.total > 0
                ? `${analytics.topChannel.share}% share (${analytics.topChannel.total})`
                : "Awaiting subscriber attribution"}
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Primary Chart: Cumulative Growth + Daily Signups */}
          <div className="lg:col-span-2 border border-border-main bg-card-bg rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-ui font-bold uppercase tracking-wider text-text-main">
                  Cumulative Subscriber Growth &amp; Daily Velocity
                </h2>
                <p className="text-xs text-text-dim font-sans">
                  Live Firestore signups from newsletter_subscribers ({analytics.series.length} days shown)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-text-dim">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
                  Cumulative Total
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                  Daily Signups
                </span>
              </div>
            </div>

            {isLoading ? (
              <div className="h-[280px] rounded-lg bg-bg/50 border border-border-main animate-pulse" />
            ) : (
              <div className="relative h-[280px] w-full">
                <ResponsiveContainer width="100%" height={280}>
                  <ComposedChart
                    data={analytics.series}
                    margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="newsletterCumFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      minTickGap={22}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (!active || !payload || payload.length === 0) return null;
                        const point = payload[0].payload as DailyPoint;
                        return (
                          <div className="rounded-lg border border-border-main bg-card-bg px-3.5 py-2.5 shadow-xl text-xs space-y-1 font-sans">
                            <div className="font-ui font-bold uppercase tracking-wider text-accent">
                              {point.fullDate}
                            </div>
                            <div className="flex items-center justify-between gap-5 font-mono tabular-nums text-text-main">
                              <span>Cumulative Total</span>
                              <span className="font-bold">{point.cumulativeTotal}</span>
                            </div>
                            <div className="flex items-center justify-between gap-5 font-mono tabular-nums text-emerald-400">
                              <span>Daily New Signups</span>
                              <span className="font-bold">+{point.dailySignups}</span>
                            </div>
                            {point.dailySignups > 0 && (
                              <div className="pt-1 border-t border-border-main text-[11px] font-mono text-text-dim">
                                Footer {point.footerCount} · Modal {point.modalCount} · WebMCP {point.webmcpCount}
                              </div>
                            )}
                          </div>
                        );
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cumulativeTotal"
                      name="Cumulative Total"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      fill="url(#newsletterCumFill)"
                      isAnimationActive={false}
                    />
                    <Bar
                      dataKey="dailySignups"
                      name="Daily Signups"
                      fill="#10b981"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={24}
                      isAnimationActive={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>

                {analytics.totalCount === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="px-4 py-2.5 rounded-lg bg-bg/90 border border-border-main text-center max-w-xs">
                      <p className="text-xs font-semibold text-text-main">
                        Zero subscribers recorded yet
                      </p>
                      <p className="text-[11px] text-text-dim mt-0.5">
                        New newsletter signups will chart automatically in real time.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Secondary Chart: Acquisition Source Attribution */}
          <div className="border border-border-main bg-card-bg rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-sm font-ui font-bold uppercase tracking-wider text-text-main">
                Acquisition Channels
              </h2>
              <p className="text-xs text-text-dim font-sans">
                Subscribers by capture touchpoint ({timeWindow.toUpperCase()})
              </p>
            </div>

            {isLoading ? (
              <div className="h-[190px] rounded-lg bg-bg/50 border border-border-main animate-pulse" />
            ) : (
              <div className="h-[190px] w-full">
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart
                    data={analytics.channels}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 6, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" horizontal={false} />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={96}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(148,163,184,0.08)" }}
                      content={({ active, payload }) => {
                        if (!active || !payload || payload.length === 0) return null;
                        const row = payload[0].payload as (typeof analytics.channels)[number];
                        return (
                          <div className="rounded-lg border border-border-main bg-card-bg px-3 py-2 shadow-xl text-xs font-mono tabular-nums space-y-0.5">
                            <div className="font-ui font-bold text-accent">{row.name}</div>
                            <div className="text-text-main">
                              {row.total} signups ({row.share}%)
                            </div>
                            <div className="text-text-dim">
                              {row.active} active · {row.unsubscribed} unsubscribed
                            </div>
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="total" radius={[0, 4, 4, 0]} maxBarSize={22} isAnimationActive={false}>
                      {analytics.channels.map((ch) => (
                        <Cell key={ch.key} fill={ch.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="pt-2 border-t border-border-main space-y-1.5">
              {analytics.channels.map((ch) => (
                <div
                  key={ch.key}
                  className="flex items-center justify-between text-xs font-mono tabular-nums"
                >
                  <span className="flex items-center gap-2 text-text-dim">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: ch.color }}
                    />
                    {ch.name}
                  </span>
                  <span className="text-text-main font-semibold">
                    {ch.total} ({ch.share}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dedicated 30-Day Daily Subscriber Acquisition Growth Bar Chart */}
        <section
          aria-labelledby="daily-30d-acquisition-heading"
          className="border border-border-main bg-card-bg rounded-xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2
                id="daily-30d-acquisition-heading"
                className="text-sm font-ui font-bold uppercase tracking-wider text-text-main"
              >
                Daily Subscriber Acquisition (Last 30 Days)
              </h2>
              <p className="text-xs text-text-dim font-mono tabular-nums">
                {analytics.last30Total.toLocaleString()} acquisitions · {analytics.last30DailyAvg}/day avg ·{" "}
                {analytics.last30DeltaLabel}
                {analytics.last30PeakDay.count > 0
                  ? ` · Peak ${analytics.last30PeakDay.label} (+${analytics.last30PeakDay.count})`
                  : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-text-dim">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
                Footer Form
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                Prompt Modal
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-400 inline-block" />
                WebMCP Tool
              </span>
            </div>
          </div>

          {isLoading ? (
            <div className="h-[250px] rounded-lg bg-bg/50 border border-border-main animate-pulse" />
          ) : (
            <div className="relative h-[250px] w-full">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={analytics.last30DaysSeries}
                  margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={18}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(148,163,184,0.08)" }}
                    content={({ active, payload }) => {
                      if (!active || !payload || payload.length === 0) return null;
                      const point = payload[0].payload as DailyPoint & { running30dTotal: number };
                      return (
                        <div className="rounded-lg border border-border-main bg-card-bg px-3.5 py-2.5 shadow-xl text-xs space-y-1 font-sans">
                          <div className="font-ui font-bold uppercase tracking-wider text-accent">
                            {point.fullDate}
                          </div>
                          <div className="flex items-center justify-between gap-6 font-mono tabular-nums text-text-main">
                            <span>Daily Acquired</span>
                            <span className="font-bold">+{point.dailySignups}</span>
                          </div>
                          <div className="flex items-center justify-between gap-6 font-mono tabular-nums text-text-dim">
                            <span>30-Day Running Gain</span>
                            <span className="font-semibold text-text-main">+{point.running30dTotal}</span>
                          </div>
                          <div className="pt-1 border-t border-border-main space-y-0.5 text-[11px] font-mono tabular-nums">
                            <div className="flex items-center justify-between gap-4 text-amber-400">
                              <span>Footer Form</span>
                              <span>{point.footerCount}</span>
                            </div>
                            <div className="flex items-center justify-between gap-4 text-emerald-400">
                              <span>Prompt Modal</span>
                              <span>{point.modalCount}</span>
                            </div>
                            <div className="flex items-center justify-between gap-4 text-sky-400">
                              <span>WebMCP Tool</span>
                              <span>{point.webmcpCount}</span>
                            </div>
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Bar
                    dataKey="footerCount"
                    name="Footer Form"
                    stackId="dailyAcquisition"
                    fill="#f59e0b"
                    maxBarSize={20}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="modalCount"
                    name="Prompt Modal"
                    stackId="dailyAcquisition"
                    fill="#10b981"
                    maxBarSize={20}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="webmcpCount"
                    name="WebMCP Tool"
                    stackId="dailyAcquisition"
                    fill="#38bdf8"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={20}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>

              {analytics.last30Total === 0 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="px-4 py-2.5 rounded-lg bg-bg/90 border border-border-main text-center max-w-xs">
                    <p className="text-xs font-semibold text-text-main">
                      No signups in the last 30 days
                    </p>
                    <p className="text-[11px] text-text-dim mt-0.5">
                      Daily acquisition bars by channel will populate automatically as readers subscribe.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {actionError && (
          <div
            role="alert"
            className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400 font-sans flex items-center justify-between gap-3"
          >
            <span>{actionError}</span>
            <button
              type="button"
              onClick={() => setActionError(null)}
              className="text-red-300 hover:underline font-bold cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Subscriber Directory & Status Management Table */}
        <div className="border border-border-main bg-card-bg rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-border-main flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-ui font-bold uppercase tracking-wider text-text-main">
                Subscriber Directory ({filteredSubscribers.length})
              </h2>
              <p className="text-xs text-text-dim font-sans">
                Search, filter by acquisition source, or update engagement status
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-dim" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter email..."
                  aria-label="Filter subscribers by email"
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main placeholder:text-text-dim focus:outline-none focus:border-accent w-44 sm:w-52"
                />
              </div>

              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as SourceFilter)}
                aria-label="Filter by acquisition source"
                className="px-2.5 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main focus:outline-none focus:border-accent cursor-pointer"
              >
                <option value="all">All Sources</option>
                <option value="footer">Footer Form</option>
                <option value="modal">Prompt Modal</option>
                <option value="webmcp">WebMCP Tool</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                aria-label="Filter by subscription status"
                className="px-2.5 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main focus:outline-none focus:border-accent cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="unsubscribed">Unsubscribed</option>
              </select>
            </div>
          </div>

          {filteredSubscribers.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm text-text-main font-semibold">
                {subscribers.length === 0
                  ? "No newsletter subscribers stored yet"
                  : "No subscribers match your current filters"}
              </p>
              <p className="text-xs text-text-dim font-sans max-w-md mx-auto">
                {subscribers.length === 0
                  ? "Submit any newsletter form on the journal footer, prompt modal, or WebMCP agent integration to see live growth metrics."
                  : "Try clearing the search input or switching the source and status filters."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto max-h-[340px]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-bg border-b border-border-main text-[10px] font-ui uppercase tracking-wider text-text-dim">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Email</th>
                    <th className="py-2.5 px-4 font-bold">Source</th>
                    <th className="py-2.5 px-4 font-bold">Subscribed</th>
                    <th className="py-2.5 px-4 font-bold">Status</th>
                    <th className="py-2.5 px-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-main">
                  {filteredSubscribers.map((sub) => {
                    const isBusy = busyId === sub.id;
                    return (
                      <tr
                        key={sub.id}
                        className="hover:bg-bg/60 transition-colors h-11"
                      >
                        <td className="py-2 px-4 font-mono text-text-main max-w-[240px] truncate">
                          {sub.email}
                        </td>
                        <td className="py-2 px-4 font-ui uppercase tracking-wider text-[10px] text-text-dim whitespace-nowrap">
                          {SOURCE_LABELS[sub.source]}
                        </td>
                        <td className="py-2 px-4 font-mono text-text-dim tabular-nums whitespace-nowrap">
                          {formatFullDate(sub.subscribedAtMs)}
                        </td>
                        <td className="py-2 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-ui uppercase tracking-wider font-bold ${
                              sub.status === "active" ? "text-emerald-400" : "text-amber-500"
                            }`}
                          >
                            <CheckCircle2 size={11} />
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-2 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleToggleStatus(sub)}
                              title={
                                sub.status === "active"
                                  ? `Mark ${sub.email} unsubscribed`
                                  : `Reactivate ${sub.email}`
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border-main hover:border-accent text-[10px] font-ui uppercase tracking-wider font-bold text-text-dim hover:text-text-main transition-colors cursor-pointer disabled:opacity-40"
                            >
                              {sub.status === "active" ? (
                                <>
                                  <UserMinus size={11} /> Unsubscribe
                                </>
                              ) : (
                                <>
                                  <UserCheck size={11} /> Reactivate
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDeleteSubscriber(sub)}
                              aria-label={`Delete subscriber ${sub.email}`}
                              className="p-1.5 rounded border border-border-main text-text-dim hover:text-red-400 hover:border-red-400/40 transition-colors cursor-pointer disabled:opacity-40"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
