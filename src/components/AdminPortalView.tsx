/**
 * Backend Admin Portal View
 *
 * Protected operations console accessible only to the verified administrator.
 * Combines two data sources:
 * 1. Real-time Firestore listeners (`newsletter_subscribers`, `travel_inquiries`, `shop_orders`, `blog_comments`)
 * 2. Express backend endpoints (`/api/admin/overview`, `/api/admin/seo-audit`, `/api/admin/advisor-test`, `/api/admin/price-preview`)
 *    secured with the user's Firebase ID Bearer token.
 */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Eye,
  EyeOff,
  ExternalLink,
  FileSearch,
  Globe,
  LayoutDashboard,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MessageSquare,
  Package,
  RefreshCw,
  Search,
  Send,
  Server,
  ShieldCheck,
  Tag,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { collection, onSnapshot } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { useAuth } from "../context/AuthContext";
import {
  DbBlogComment,
  DbNewsletterSubscriber,
  DbShopOrder,
  DbTravelInquiry,
  deleteBlogCommentInDb,
  toMillis,
  updateBlogCommentStatusInDb,
  updateInquiryStatusInDb,
  updateOrderStatusInDb,
} from "../services/database";
import { AdminNewsletterDashboard } from "./AdminNewsletterDashboard";

export type AdminSection =
  | "overview"
  | "newsletter"
  | "inquiries"
  | "orders"
  | "comments"
  | "server";

interface AdminPortalViewProps {
  initialSection?: AdminSection;
  onBackToHome: () => void;
  onSelectPost: (postId: string | null) => void;
}

interface BackendOverviewData {
  verifiedAdmin: { uid: string; email: string };
  runtime: {
    nodeVersion: string;
    environment: string;
    uptimeSeconds: number;
    memoryRssMb: number;
    startedAtIso: string;
  };
  integrations: {
    geminiConfigured: boolean;
    stripeMode: "live" | "test" | "unconfigured";
    indexNowConfigured: boolean;
    firebaseProjectId: string;
    firestoreDatabaseId: string;
    appOrigin: string;
  };
  counters: {
    subscribeCalls: number;
    checkoutCalls: number;
    advisorCalls: number;
    adminCalls: number;
  };
  discoveryFiles: Array<{ name: string; path: string; present: boolean }>;
  catalogItems: Array<{ name: string; priceInr: number; deliveryType: "digital" | "physical" }>;
  contentInventory: {
    blogPostsCount: number;
    destinationGuidesCount: number;
  };
}

interface SeoAuditRoute {
  category: string;
  path: string;
  canonicalUrl: string;
  title: string;
  titleLength: number;
  descriptionLength: number;
  hasSchema: boolean;
  robots: string;
  status: "pass" | "warn";
}

interface SeoAuditResponse {
  totalAudited: number;
  passing: number;
  warnings: number;
  routes: SeoAuditRoute[];
}

// Shared timestamp conversion lives in `src/services/database.ts` (`toMillis`)

function formatDateTime(ms: number): string {
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatUptime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

const SECTION_ITEMS: Array<{
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "newsletter", label: "Newsletter & 30D", icon: TrendingUp },
  { id: "inquiries", label: "Travel Inquiries", icon: Mail },
  { id: "orders", label: "Orders & Catalog", icon: Package },
  { id: "comments", label: "Blog Comments", icon: MessageSquare },
  { id: "server", label: "Backend & SEO", icon: Server },
];

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  initialSection = "overview",
  onBackToHome,
  onSelectPost,
}) => {
  const { user, isAuthReady, isAdmin, isSigningIn, authError, signInWithGoogle, logout } = useAuth();

  const [section, setSection] = useState<AdminSection>(initialSection);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  // Live Firestore collections
  const [subscribers, setSubscribers] = useState<DbNewsletterSubscriber[]>([]);
  const [inquiries, setInquiries] = useState<DbTravelInquiry[]>([]);
  const [orders, setOrders] = useState<DbShopOrder[]>([]);
  const [comments, setComments] = useState<DbBlogComment[]>([]);
  const [isDbLoading, setIsDbLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Backend API state
  const [backendData, setBackendData] = useState<BackendOverviewData | null>(null);
  const [backendError, setBackendError] = useState<string | null>(null);
  const [isBackendLoading, setIsBackendLoading] = useState(false);

  const [seoAudit, setSeoAudit] = useState<SeoAuditResponse | null>(null);
  const [seoError, setSeoError] = useState<string | null>(null);
  const [isSeoLoading, setIsSeoLoading] = useState(false);
  const [seoFilter, setSeoFilter] = useState<"all" | "warn">("all");

  // Filters for operational tabs
  const [inquiryFilter, setInquiryFilter] = useState<"all" | "new" | "reviewed" | "archived">("all");
  const [inquirySearch, setInquirySearch] = useState("");
  const [orderFilter, setOrderFilter] = useState<"all" | "pending" | "completed" | "cancelled">("all");
  const [commentFilter, setCommentFilter] = useState<"all" | "published" | "hidden">("all");
  const [commentSearch, setCommentSearch] = useState("");

  // Diagnostic tools inside Server / Catalog tabs
  const [advisorPrompt, setAdvisorPrompt] = useState("Best bike rental route from Kathgodam to Patal Bhuvaneshwar?");
  const [advisorResult, setAdvisorResult] = useState<{
    engine: string;
    latencyMs: number;
    reply?: string;
    error?: string;
  } | null>(null);
  const [isTestingAdvisor, setIsTestingAdvisor] = useState(false);

  const [simProduct, setSimProduct] = useState("Nomad Backpack v1");
  const [simQty, setSimQty] = useState(1);
  const [simCoupon, setSimCoupon] = useState("EXPEDITION");
  const [simError, setSimError] = useState<string | null>(null);
  const [simResult, setSimResult] = useState<{
    subtotalInr: number;
    discountAmountInr: number;
    shippingInr: number;
    totalInr: number;
  } | null>(null);

  // Helper that runs any Firestore write with a per-row lock and clear error reporting
  const runAdminAction = useCallback(async (id: string, task: () => Promise<void>) => {
    setBusyId(id);
    setActionError(null);
    try {
      await task();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Database update failed.");
    } finally {
      setBusyId(null);
    }
  }, []);

  // Fetch server health, config flags, and request counters using an admin Bearer token
  const fetchBackendOverview = useCallback(async () => {
    if (!user || !isAdmin) return;
    setIsBackendLoading(true);
    setBackendError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/overview", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `Backend responded with ${res.status}`);
      }
      setBackendData(json as BackendOverviewData);
    } catch (err: unknown) {
      setBackendError(err instanceof Error ? err.message : "Failed to contact backend admin endpoint.");
    } finally {
      setIsBackendLoading(false);
    }
  }, [user, isAdmin]);

  // Fetch automated canonical, title, and description checks across all SSR routes
  const fetchSeoAudit = useCallback(async () => {
    if (!user || !isAdmin) return;
    setIsSeoLoading(true);
    setSeoError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/seo-audit", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `SEO audit responded with ${res.status}`);
      }
      setSeoAudit(json as SeoAuditResponse);
    } catch (err: unknown) {
      setSeoError(err instanceof Error ? err.message : "Unable to load SEO audit.");
    } finally {
      setIsSeoLoading(false);
    }
  }, [user, isAdmin]);

  // Attach real-time Firestore listeners only for verified admin and clear state on logout
  useEffect(() => {
    if (!isAuthReady || !isAdmin) {
      setSubscribers([]);
      setInquiries([]);
      setOrders([]);
      setComments([]);
      setBackendData(null);
      setBackendError(null);
      setSeoAudit(null);
      setAdvisorResult(null);
      setSimResult(null);
      setIsDbLoading(!isAuthReady);
      return;
    }

    setIsDbLoading(true);
    // Track distinct settled collection names so repeated updates to one collection
    // cannot accidentally mark the remaining collections as finished.
    const settledCollections = new Set<string>();
    const markLoaded = (name: string) => {
      settledCollections.add(name);
      if (settledCollections.size >= 4) setIsDbLoading(false);
    };

    const unsubscribers = [
      onSnapshot(
        collection(db, "newsletter_subscribers"),
        (snap) => {
          const rows: DbNewsletterSubscriber[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              email: String(data.email || ""),
              source: data.source === "modal" || data.source === "webmcp" ? data.source : "footer",
              status: data.status === "unsubscribed" ? "unsubscribed" : "active",
              subscribedAtMs: toMillis(data.subscribedAt),
            };
          });
          rows.sort((a, b) => b.subscribedAtMs - a.subscribedAtMs);
          setSubscribers(rows);
          markLoaded("subscribers");
        },
        (err) => {
          setIsDbLoading(false);
          handleFirestoreError(err, OperationType.LIST, "newsletter_subscribers");
        }
      ),
      onSnapshot(
        collection(db, "travel_inquiries"),
        (snap) => {
          const rows: DbTravelInquiry[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              name: String(data.name || ""),
              email: String(data.email || ""),
              destination: String(data.destination || ""),
              travelers: String(data.travelers || ""),
              travelWindow: String(data.travelWindow || ""),
              inquiryType: String(data.inquiryType || ""),
              message: String(data.message || ""),
              userId: data.userId ? String(data.userId) : null,
              status:
                data.status === "reviewed" || data.status === "archived" ? data.status : "new",
              createdAtMs: toMillis(data.createdAt),
            };
          });
          rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
          setInquiries(rows);
          markLoaded("inquiries");
        },
        (err) => {
          setIsDbLoading(false);
          handleFirestoreError(err, OperationType.LIST, "travel_inquiries");
        }
      ),
      onSnapshot(
        collection(db, "shop_orders"),
        (snap) => {
          const rows: DbShopOrder[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              userId: data.userId ? String(data.userId) : null,
              customerEmail: data.customerEmail ? String(data.customerEmail) : null,
              itemCount: Number(data.itemCount || 0),
              totalInr: Number(data.totalInr || 0),
              itemSummary: String(data.itemSummary || ""),
              status:
                data.status === "completed" || data.status === "cancelled"
                  ? data.status
                  : "pending",
              createdAtMs: toMillis(data.createdAt),
            };
          });
          rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
          setOrders(rows);
          markLoaded("orders");
        },
        (err) => {
          setIsDbLoading(false);
          handleFirestoreError(err, OperationType.LIST, "shop_orders");
        }
      ),
      onSnapshot(
        collection(db, "blog_comments"),
        (snap) => {
          const rows: DbBlogComment[] = snap.docs.map((d) => {
            const data = d.data();
            const ms = toMillis(data.createdAt);
            return {
              id: d.id,
              postId: String(data.postId || ""),
              authorName: String(data.authorName || "Fellow Explorer"),
              authorUid: data.authorUid ? String(data.authorUid) : null,
              comment: String(data.comment || ""),
              status: data.status === "hidden" ? "hidden" : "published",
              createdAtMs: ms,
              dateLabel: formatDateTime(ms),
            };
          });
          rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
          setComments(rows);
          markLoaded("comments");
        },
        (err) => {
          setIsDbLoading(false);
          handleFirestoreError(err, OperationType.LIST, "blog_comments");
        }
      ),
    ];

    return () => unsubscribers.forEach((u) => u());
  }, [isAuthReady, isAdmin]);

  useEffect(() => {
    if (isAuthReady && isAdmin) {
      void fetchBackendOverview();
    }
  }, [isAuthReady, isAdmin, fetchBackendOverview]);

  useEffect(() => {
    if (section === "server" && isAuthReady && isAdmin && !seoAudit && !isSeoLoading && !seoError) {
      void fetchSeoAudit();
    }
  }, [section, isAuthReady, isAdmin, seoAudit, isSeoLoading, seoError, fetchSeoAudit]);

  const metrics = useMemo(() => {
    const activeSubs = subscribers.filter((s) => s.status === "active").length;
    const openInquiries = inquiries.filter((i) => i.status === "new").length;
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const completedRevenue = orders
      .filter((o) => o.status === "completed")
      .reduce((acc, o) => acc + o.totalInr, 0);
    const totalOrderValue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((acc, o) => acc + o.totalInr, 0);
    const publishedComments = comments.filter((c) => c.status === "published").length;

    const activity = [
      ...inquiries.slice(0, 5).map((i) => ({
        id: `inq-${i.id}`,
        ts: i.createdAtMs,
        kind: "Inquiry" as const,
        targetSection: "inquiries" as AdminSection,
        title: `${i.name} · ${i.destination}`,
        detail: `${i.inquiryType} (${i.status})`,
      })),
      ...orders.slice(0, 5).map((o) => ({
        id: `ord-${o.id}`,
        ts: o.createdAtMs,
        kind: "Order" as const,
        targetSection: "orders" as AdminSection,
        title: `₹${o.totalInr.toLocaleString("en-IN")} · ${o.customerEmail || "Guest"}`,
        detail: `${o.itemSummary} (${o.status})`,
      })),
      ...subscribers.slice(0, 5).map((s) => ({
        id: `sub-${s.id}`,
        ts: s.subscribedAtMs,
        kind: "Subscriber" as const,
        targetSection: "newsletter" as AdminSection,
        title: s.email,
        detail: `Captured via ${s.source} (${s.status})`,
      })),
      ...comments.slice(0, 5).map((c) => ({
        id: `cmt-${c.id}`,
        ts: c.createdAtMs,
        kind: "Comment" as const,
        targetSection: "comments" as AdminSection,
        title: `${c.authorName} on /${c.postId}`,
        detail: c.comment.slice(0, 90),
      })),
    ]
      .sort((a, b) => b.ts - a.ts)
      .slice(0, 10);

    return {
      activeSubs,
      openInquiries,
      pendingOrders,
      completedRevenue,
      totalOrderValue,
      publishedComments,
      activity,
    };
  }, [subscribers, inquiries, orders, comments]);

  const filteredInquiries = useMemo(() => {
    const q = inquirySearch.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (inquiryFilter !== "all" && inq.status !== inquiryFilter) return false;
      if (
        q &&
        !inq.name.toLowerCase().includes(q) &&
        !inq.email.toLowerCase().includes(q) &&
        !inq.destination.toLowerCase().includes(q) &&
        !inq.message.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [inquiries, inquiryFilter, inquirySearch]);

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => orderFilter === "all" || ord.status === orderFilter);
  }, [orders, orderFilter]);

  const filteredComments = useMemo(() => {
    const q = commentSearch.trim().toLowerCase();
    return comments.filter((c) => {
      if (commentFilter !== "all" && c.status !== commentFilter) return false;
      if (
        q &&
        !c.authorName.toLowerCase().includes(q) &&
        !c.postId.toLowerCase().includes(q) &&
        !c.comment.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [comments, commentFilter, commentSearch]);

  const handleRunAdvisorTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !advisorPrompt.trim() || isTestingAdvisor) return;
    setIsTestingAdvisor(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/advisor-test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ query: advisorPrompt.trim() }),
      });
      const json = await res.json();
      setAdvisorResult(json);
    } catch (err: any) {
      setAdvisorResult({
        engine: "error",
        latencyMs: 0,
        error: err?.message || "Failed to execute advisor test.",
      });
    } finally {
      setIsTestingAdvisor(false);
    }
  };

  const handleSimulatePrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSimError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/price-preview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: [{ name: simProduct, quantity: simQty }],
          couponCode: simCoupon.trim() || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `Price preview responded with ${res.status}`);
      }
      setSimResult(json);
    } catch (err: unknown) {
      setSimError(err instanceof Error ? err.message : "Unable to calculate server price quote.");
    }
  };

  // Loading auth gate
  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-bg pt-28 pb-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto border border-border-main bg-card-bg rounded-xl p-8 space-y-6 animate-pulse">
          <div className="h-6 w-56 bg-border-main rounded" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-bg border border-border-main rounded-lg" />
            ))}
          </div>
          <div className="h-80 bg-bg border border-border-main rounded-lg" />
        </div>
      </div>
    );
  }

  // Unauthorized screen
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-bg pt-28 pb-20 px-4 sm:px-8">
        <div className="max-w-xl mx-auto border border-border-main bg-card-bg rounded-xl p-8 text-center space-y-5">
          <div className="w-12 h-12 mx-auto rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
            <Lock size={22} />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-serif font-bold text-text-main">
              Backend Admin Portal
            </h1>
            <p className="text-sm text-text-dim font-sans leading-relaxed">
              {user
                ? `Signed in as ${user.email}. Access to server diagnostics, CRM moderation, orders, and newsletter analytics is restricted to the verified administrator account.`
                : "Sign in with the verified administrator Google account to access server telemetry, travel inquiries, shop orders, comment moderation, and SEO audits."}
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
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-border-main hover:border-accent text-xs font-ui font-bold uppercase tracking-wider text-text-dim hover:text-text-main rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft size={14} />
              <span>Back to Site</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeSectionMeta = SECTION_ITEMS.find((s) => s.id === section) || SECTION_ITEMS[0];

  return (
    <div className="min-h-screen bg-bg pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 text-text-main">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar Contract */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border-main">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-ui text-text-dim">
              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center gap-1 text-accent hover:underline font-semibold cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft size={12} /> Site
              </button>
              <span aria-hidden="true">/</span>
              <span>Backend Admin Portal</span>
              <span aria-hidden="true">/</span>
              <span className="text-text-main font-semibold truncate">{activeSectionMeta.label}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-text-main text-balance">
              Lens &amp; Latitude Operations Console
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="text-xs font-mono text-text-dim hidden sm:inline">
              {user.email}
            </span>
            <button
              type="button"
              disabled={isBackendLoading}
              onClick={() => {
                void fetchBackendOverview();
                if (section === "server") void fetchSeoAudit();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-main bg-card-bg hover:border-accent text-xs font-ui font-bold uppercase tracking-wider text-text-main transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw size={13} className={isBackendLoading ? "animate-spin text-accent" : "text-accent"} />
              <span>Sync Server</span>
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-main hover:border-red-400/50 text-xs font-ui font-bold uppercase tracking-wider text-text-dim hover:text-red-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Workspace Canvas: Sidebar + Main Content */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Persistent Sidebar Navigation */}
          <aside
            aria-label="Admin Portal Sections"
            className="w-full lg:w-60 shrink-0 lg:sticky lg:top-24 border border-border-main bg-card-bg rounded-xl p-2"
          >
            <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
              {SECTION_ITEMS.map((item) => {
                const isActive = section === item.id;
                const badgeCount =
                  item.id === "inquiries"
                    ? metrics.openInquiries
                    : item.id === "orders"
                      ? metrics.pendingOrders
                      : item.id === "newsletter"
                        ? subscribers.length
                        : item.id === "comments"
                          ? comments.length
                          : null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-ui font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-accent text-black"
                        : "text-text-dim hover:text-text-main hover:bg-bg/70"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <item.icon size={15} />
                      <span>{item.label}</span>
                    </span>
                    {badgeCount !== null && (
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? "text-black/80 font-bold" : "text-text-dim"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Section Viewport */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {actionError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400 font-sans flex items-center justify-between gap-3"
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

            {/* OVERVIEW SECTION */}
            {section === "overview" && (
              <div className="space-y-6">
                {/* 4-Column Unified KPI Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 border border-border-main bg-card-bg rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-border-main overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setSection("newsletter")}
                    className="p-4 sm:p-5 text-left space-y-1 hover:bg-bg/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-ui text-text-dim">
                      <span>Subscribers</span>
                      <TrendingUp size={14} className="text-accent" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-serif font-bold tabular-nums text-text-main">
                      {subscribers.length.toLocaleString()}
                    </div>
                    <p className="text-xs font-mono text-text-dim tabular-nums">
                      {metrics.activeSubs} active
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSection("inquiries")}
                    className="p-4 sm:p-5 text-left space-y-1 hover:bg-bg/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-ui text-text-dim">
                      <span>Travel Inquiries</span>
                      <Mail size={14} className="text-accent" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-serif font-bold tabular-nums text-text-main">
                      {inquiries.length.toLocaleString()}
                    </div>
                    <p className="text-xs font-mono text-text-dim tabular-nums">
                      {metrics.openInquiries} awaiting review
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSection("orders")}
                    className="p-4 sm:p-5 text-left space-y-1 hover:bg-bg/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-ui text-text-dim">
                      <span>Orders Volume</span>
                      <Package size={14} className="text-emerald-400" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-serif font-bold tabular-nums text-text-main">
                      ₹{metrics.totalOrderValue.toLocaleString("en-IN")}
                    </div>
                    <p className="text-xs font-mono text-text-dim tabular-nums">
                      {orders.length} total · {metrics.pendingOrders} pending
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSection("comments")}
                    className="p-4 sm:p-5 text-left space-y-1 hover:bg-bg/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-ui text-text-dim">
                      <span>Reader Comments</span>
                      <MessageSquare size={14} className="text-sky-400" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-serif font-bold tabular-nums text-text-main">
                      {comments.length.toLocaleString()}
                    </div>
                    <p className="text-xs font-mono text-text-dim tabular-nums">
                      {metrics.publishedComments} published
                    </p>
                  </button>
                </div>

                {/* Server Runtime & Integrations Matrix */}
                <div className="border border-border-main bg-card-bg rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-serif font-bold text-text-main">
                        Backend Server &amp; Integration Status
                      </h2>
                      <p className="text-xs text-text-dim font-sans">
                        Authenticated via Firebase Admin ID Token verification (/api/admin/overview)
                      </p>
                    </div>
                    {backendData && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                        <ShieldCheck size={14} /> Token Verified
                      </span>
                    )}
                  </div>

                  {backendError ? (
                    <div className="p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-400 font-sans">
                      {backendError}
                    </div>
                  ) : isBackendLoading && !backendData ? (
                    <div className="h-32 rounded-lg bg-bg/60 border border-border-main animate-pulse" />
                  ) : backendData ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 text-xs">
                      <dl className="space-y-2.5 divide-y divide-border-main">
                        <div className="flex justify-between pt-2 first:pt-0">
                          <dt className="text-text-dim">Firebase Project</dt>
                          <dd className="font-mono text-text-main">{backendData.integrations.firebaseProjectId}</dd>
                        </div>
                        <div className="flex justify-between pt-2">
                          <dt className="text-text-dim">Firestore Database</dt>
                          <dd className="font-mono text-text-main truncate max-w-[230px]">
                            {backendData.integrations.firestoreDatabaseId}
                          </dd>
                        </div>
                        <div className="flex justify-between pt-2">
                          <dt className="text-text-dim">Gemini AI Advisor</dt>
                          <dd className={`font-mono font-semibold ${backendData.integrations.geminiConfigured ? "text-emerald-400" : "text-amber-400"}`}>
                            {backendData.integrations.geminiConfigured ? "Connected (GEMINI_API_KEY)" : "Fallback Mode"}
                          </dd>
                        </div>
                        <div className="flex justify-between pt-2">
                          <dt className="text-text-dim">Stripe Checkout</dt>
                          <dd className={`font-mono font-semibold ${backendData.integrations.stripeMode !== "unconfigured" ? "text-emerald-400" : "text-amber-400"}`}>
                            {backendData.integrations.stripeMode === "live"
                              ? "Live Key Configured"
                              : backendData.integrations.stripeMode === "test"
                                ? "Test Key Configured"
                                : "Simulated Checkout Mode"}
                          </dd>
                        </div>
                      </dl>

                      <dl className="space-y-2.5 divide-y divide-border-main">
                        <div className="flex justify-between pt-2 first:pt-0">
                          <dt className="text-text-dim">Server Runtime</dt>
                          <dd className="font-mono text-text-main">
                            Node {backendData.runtime.nodeVersion} · {backendData.runtime.environment}
                          </dd>
                        </div>
                        <div className="flex justify-between pt-2">
                          <dt className="text-text-dim">Process Uptime &amp; Memory</dt>
                          <dd className="font-mono tabular-nums text-text-main">
                            {formatUptime(backendData.runtime.uptimeSeconds)} · {backendData.runtime.memoryRssMb} MB RSS
                          </dd>
                        </div>
                        <div className="flex justify-between pt-2">
                          <dt className="text-text-dim">Content Inventory</dt>
                          <dd className="font-mono tabular-nums text-text-main">
                            {backendData.contentInventory.blogPostsCount} articles · {backendData.contentInventory.destinationGuidesCount} guides
                          </dd>
                        </div>
                        <div className="flex justify-between pt-2">
                          <dt className="text-text-dim">API Request Counters</dt>
                          <dd className="font-mono tabular-nums text-text-main">
                            Sub {backendData.counters.subscribeCalls} · Pay {backendData.counters.checkoutCalls} · AI {backendData.counters.advisorCalls}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ) : null}
                </div>

                {/* Recent Chronological Activity Feed */}
                <div className="border border-border-main bg-card-bg rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-border-main flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-serif font-bold text-text-main">
                        Recent Platform Activity
                      </h2>
                      <p className="text-xs text-text-dim font-sans">
                        Latest events across inquiries, orders, subscribers, and reader comments
                      </p>
                    </div>
                    <Database size={16} className="text-accent shrink-0" />
                  </div>

                  {isDbLoading && metrics.activity.length === 0 ? (
                    <div className="p-6 space-y-2 animate-pulse">
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} className="h-10 bg-bg/60 rounded" />
                      ))}
                    </div>
                  ) : metrics.activity.length === 0 ? (
                    <div className="p-8 text-center text-xs text-text-dim font-sans">
                      No database activity recorded yet across platform collections.
                    </div>
                  ) : (
                    <div className="divide-y divide-border-main">
                      {metrics.activity.map((ev) => (
                        <div
                          key={ev.id}
                          className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-bg/50 transition-colors text-xs"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2 text-text-dim font-mono text-[11px]">
                              <span className="text-accent font-semibold">{ev.kind}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{formatDateTime(ev.ts)}</span>
                            </div>
                            <p className="font-medium text-text-main truncate">{ev.title}</p>
                            <p className="text-text-dim truncate">{ev.detail}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSection(ev.targetSection)}
                            className="px-3 py-1.5 rounded-lg border border-border-main hover:border-accent text-[11px] font-ui font-semibold text-text-main transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            Manage
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* NEWSLETTER GROWTH & SUBSCRIBERS SECTION */}
            {section === "newsletter" && (
              <AdminNewsletterDashboard embedded externalSubscribers={subscribers} />
            )}

            {/* TRAVEL INQUIRIES CRM SECTION */}
            {section === "inquiries" && (
              <div className="border border-border-main bg-card-bg rounded-xl overflow-hidden">
                <div className="p-5 border-b border-border-main flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-text-main">
                      Travel Inquiries CRM ({filteredInquiries.length})
                    </h2>
                    <p className="text-xs text-text-dim font-sans">
                      Review bespoke itinerary requests and update workflow status
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-dim" />
                      <input
                        type="search"
                        value={inquirySearch}
                        onChange={(e) => setInquirySearch(e.target.value)}
                        placeholder="Search traveler or route..."
                        aria-label="Search travel inquiries"
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main placeholder:text-text-dim focus:outline-none focus:border-accent w-48"
                      />
                    </div>
                    <select
                      value={inquiryFilter}
                      onChange={(e) => setInquiryFilter(e.target.value as any)}
                      aria-label="Filter inquiries by status"
                      className="px-2.5 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main focus:outline-none focus:border-accent cursor-pointer"
                    >
                      <option value="all">All Statuses</option>
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                {filteredInquiries.length === 0 ? (
                  <div className="p-10 text-center text-xs text-text-dim font-sans">
                    {inquiries.length === 0
                      ? "No custom expedition inquiries submitted yet."
                      : "No inquiries match your search or status filter."}
                  </div>
                ) : (
                  <div className="divide-y divide-border-main">
                    {filteredInquiries.map((inq) => (
                      <div key={inq.id} className="p-5 space-y-2.5 hover:bg-bg/40 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-serif font-bold text-base text-text-main">
                              {inq.destination} — {inq.inquiryType}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-text-dim font-mono tabular-nums">
                              <span>{inq.name}</span>
                              <span aria-hidden="true">·</span>
                              <span>{inq.email}</span>
                              <span aria-hidden="true">·</span>
                              <span>{inq.travelers}</span>
                              <span aria-hidden="true">·</span>
                              <span>{inq.travelWindow}</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatDateTime(inq.createdAtMs)}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {(["new", "reviewed", "archived"] as const).map((st) => (
                              <button
                                key={st}
                                type="button"
                                disabled={busyId === inq.id}
                                onClick={() =>
                                  void runAdminAction(inq.id, () =>
                                    updateInquiryStatusInDb(inq.id, st)
                                  )
                                }
                                className={`px-2.5 py-1 rounded text-[11px] font-ui uppercase tracking-wider font-bold border transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap ${
                                  inq.status === st
                                    ? "bg-accent text-black border-accent"
                                    : "border-border-main text-text-dim hover:text-text-main"
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-text-dim font-sans leading-relaxed">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ORDERS & AUTHORITATIVE CATALOG SECTION */}
            {section === "orders" && (
              <div className="space-y-6">
                <div className="border border-border-main bg-card-bg rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-border-main flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-serif font-bold text-text-main">
                        Shop Orders ({filteredOrders.length})
                      </h2>
                      <p className="text-xs text-text-dim font-sans tabular-nums">
                        Settled revenue: ₹{metrics.completedRevenue.toLocaleString("en-IN")} · Pending orders:{" "}
                        {metrics.pendingOrders}
                      </p>
                    </div>
                    <select
                      value={orderFilter}
                      onChange={(e) => setOrderFilter(e.target.value as any)}
                      aria-label="Filter orders by status"
                      className="px-2.5 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main focus:outline-none focus:border-accent cursor-pointer self-start sm:self-auto"
                    >
                      <option value="all">All Order Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  {filteredOrders.length === 0 ? (
                    <div className="p-10 text-center text-xs text-text-dim font-sans">
                      {orders.length === 0
                        ? "No checkout orders have been placed yet."
                        : "No orders match the selected status filter."}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="bg-bg border-b border-border-main text-[11px] font-ui uppercase tracking-wider text-text-dim">
                          <tr>
                            <th className="py-2.5 px-4 font-bold">Date</th>
                            <th className="py-2.5 px-4 font-bold">Customer</th>
                            <th className="py-2.5 px-4 font-bold">Items</th>
                            <th className="py-2.5 px-4 font-bold text-right">Amount</th>
                            <th className="py-2.5 px-4 font-bold text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-main">
                          {filteredOrders.map((ord) => (
                            <tr key={ord.id} className="hover:bg-bg/50 transition-colors">
                              <td className="py-3 px-4 font-mono text-text-dim tabular-nums whitespace-nowrap">
                                {formatDateTime(ord.createdAtMs)}
                              </td>
                              <td className="py-3 px-4 font-mono text-text-main whitespace-nowrap">
                                {ord.customerEmail || "Guest"}
                              </td>
                              <td className="py-3 px-4 text-text-dim max-w-xs truncate">
                                {ord.itemSummary} ({ord.itemCount})
                              </td>
                              <td className="py-3 px-4 font-mono font-bold text-text-main text-right tabular-nums whitespace-nowrap">
                                ₹{ord.totalInr.toLocaleString("en-IN")}
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1">
                                  {(["pending", "completed", "cancelled"] as const).map((st) => (
                                    <button
                                      key={st}
                                      type="button"
                                      disabled={busyId === ord.id}
                                      onClick={() =>
                                        void runAdminAction(ord.id, () =>
                                          updateOrderStatusInDb(ord.id, st)
                                        )
                                      }
                                      className={`px-2 py-1 rounded text-[10px] font-ui uppercase font-bold border transition-colors cursor-pointer disabled:opacity-40 ${
                                        ord.status === st
                                          ? "bg-accent text-black border-accent"
                                          : "border-border-main text-text-dim hover:text-text-main"
                                      }`}
                                    >
                                      {st}
                                    </button>
                                  ))}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Server Authoritative Catalog & Price Verifier */}
                {backendData && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 border border-border-main bg-card-bg rounded-xl overflow-hidden">
                      <div className="p-5 border-b border-border-main flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-serif font-bold text-text-main">
                            Server-Authoritative SKU Pricing ({backendData.catalogItems.length})
                          </h3>
                          <p className="text-xs text-text-dim font-sans">
                            Enforced by /api/checkout on Stripe sessions
                          </p>
                        </div>
                        <Tag size={15} className="text-accent" />
                      </div>
                      <div className="overflow-x-auto max-h-72">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead className="sticky top-0 bg-bg border-b border-border-main text-[10px] font-ui uppercase tracking-wider text-text-dim">
                            <tr>
                              <th className="py-2 px-4 font-bold">Product</th>
                              <th className="py-2 px-4 font-bold">Type</th>
                              <th className="py-2 px-4 font-bold text-right">Unit Price</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border-main">
                            {backendData.catalogItems.map((sku) => (
                              <tr key={sku.name} className="hover:bg-bg/40">
                                <td className="py-2 px-4 text-text-main font-medium">{sku.name}</td>
                                <td className="py-2 px-4 font-mono text-text-dim">{sku.deliveryType}</td>
                                <td className="py-2 px-4 font-mono font-bold text-text-main text-right tabular-nums">
                                  ₹{sku.priceInr.toLocaleString("en-IN")}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="border border-border-main bg-card-bg rounded-xl p-5 space-y-4">
                      <div>
                        <h3 className="text-base font-serif font-bold text-text-main">
                          Server Price Simulator
                        </h3>
                        <p className="text-xs text-text-dim font-sans">
                          Test /api/admin/price-preview calculation
                        </p>
                      </div>
                      <form onSubmit={handleSimulatePrice} className="space-y-3 text-xs">
                        <div className="space-y-1">
                          <label className="text-text-dim block font-ui">Catalog Product</label>
                          <select
                            value={simProduct}
                            onChange={(e) => setSimProduct(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-border-main bg-bg text-text-main focus:outline-none focus:border-accent"
                          >
                            {backendData.catalogItems.map((sku) => (
                              <option key={sku.name} value={sku.name}>
                                {sku.name} (₹{sku.priceInr})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-text-dim block font-ui">Qty</label>
                            <input
                              type="number"
                              min={1}
                              max={20}
                              value={simQty}
                              onChange={(e) => setSimQty(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                              className="w-full px-3 py-2 rounded-lg border border-border-main bg-bg text-text-main font-mono tabular-nums focus:outline-none focus:border-accent"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-text-dim block font-ui">Coupon</label>
                            <input
                              type="text"
                              value={simCoupon}
                              onChange={(e) => setSimCoupon(e.target.value)}
                              placeholder="EXPEDITION"
                              className="w-full px-3 py-2 rounded-lg border border-border-main bg-bg text-text-main font-mono uppercase focus:outline-none focus:border-accent"
                            />
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-lg bg-accent hover:bg-amber-300 text-black font-ui font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Calculate Server Quote
                        </button>
                        {simError && (
                          <p role="alert" className="text-xs text-red-400 font-sans">
                            {simError}
                          </p>
                        )}
                      </form>

                      {simResult && (
                        <div className="pt-3 border-t border-border-main space-y-1.5 text-xs font-mono tabular-nums">
                          <div className="flex justify-between text-text-dim">
                            <span>Subtotal</span>
                            <span>₹{simResult.subtotalInr.toLocaleString("en-IN")}</span>
                          </div>
                          <div className="flex justify-between text-emerald-400">
                            <span>Discount</span>
                            <span>-₹{simResult.discountAmountInr.toLocaleString("en-IN")}</span>
                          </div>
                          <div className="flex justify-between text-text-dim">
                            <span>Courier Fee</span>
                            <span>{simResult.shippingInr === 0 ? "FREE" : `₹${simResult.shippingInr}`}</span>
                          </div>
                          <div className="flex justify-between pt-1 border-t border-border-main text-text-main font-bold">
                            <span>Final Total</span>
                            <span>₹{simResult.totalInr.toLocaleString("en-IN")}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* BLOG COMMENTS MODERATION SECTION */}
            {section === "comments" && (
              <div className="border border-border-main bg-card-bg rounded-xl overflow-hidden">
                <div className="p-5 border-b border-border-main flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-text-main">
                      Blog Comments Moderation ({filteredComments.length})
                    </h2>
                    <p className="text-xs text-text-dim font-sans">
                      Toggle visibility (published/hidden) or remove spam comments
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-dim" />
                      <input
                        type="search"
                        value={commentSearch}
                        onChange={(e) => setCommentSearch(e.target.value)}
                        placeholder="Search comment or slug..."
                        aria-label="Search blog comments"
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main placeholder:text-text-dim focus:outline-none focus:border-accent w-48"
                      />
                    </div>
                    <select
                      value={commentFilter}
                      onChange={(e) => setCommentFilter(e.target.value as any)}
                      aria-label="Filter comments by visibility"
                      className="px-2.5 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main focus:outline-none focus:border-accent cursor-pointer"
                    >
                      <option value="all">All Statuses</option>
                      <option value="published">Published</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>
                </div>

                {filteredComments.length === 0 ? (
                  <div className="p-10 text-center text-xs text-text-dim font-sans">
                    {comments.length === 0
                      ? "No reader comments posted on blog articles yet."
                      : "No comments match your filter criteria."}
                  </div>
                ) : (
                  <div className="divide-y divide-border-main">
                    {filteredComments.map((c) => (
                      <div
                        key={c.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-bg/40 transition-colors"
                      >
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                            <span className="font-bold text-text-main">{c.authorName}</span>
                            <span aria-hidden="true" className="text-text-dim">·</span>
                            <button
                              type="button"
                              onClick={() => onSelectPost(c.postId)}
                              className="inline-flex items-center gap-1 text-accent hover:underline cursor-pointer"
                            >
                              /{c.postId} <ExternalLink size={11} />
                            </button>
                            <span aria-hidden="true" className="text-text-dim">·</span>
                            <span className="text-text-dim tabular-nums">{c.dateLabel}</span>
                            <span aria-hidden="true" className="text-text-dim">·</span>
                            <span className={c.status === "published" ? "text-emerald-400" : "text-amber-400"}>
                              {c.status}
                            </span>
                          </div>
                          <p className="text-xs text-text-dim font-sans leading-relaxed">
                            {c.comment}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            disabled={busyId === c.id}
                            onClick={() =>
                              void runAdminAction(c.id, () =>
                                updateBlogCommentStatusInDb(
                                  c.id,
                                  c.status === "published" ? "hidden" : "published"
                                )
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-main hover:border-accent text-[11px] font-ui font-semibold text-text-main transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
                          >
                            {c.status === "published" ? (
                              <>
                                <EyeOff size={12} /> Hide
                              </>
                            ) : (
                              <>
                                <Eye size={12} /> Publish
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            disabled={busyId === c.id}
                            onClick={() =>
                              void runAdminAction(c.id, () => deleteBlogCommentInDb(c.id))
                            }
                            aria-label={`Delete comment by ${c.authorName}`}
                            className="p-2 rounded-lg border border-border-main text-text-dim hover:text-red-400 hover:border-red-400/40 transition-colors cursor-pointer disabled:opacity-40"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* BACKEND API & SEO AUDIT SECTION */}
            {section === "server" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Discovery Files Status */}
                  <div className="border border-border-main bg-card-bg rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-base font-serif font-bold text-text-main">
                          Crawler &amp; AI Discovery Manifests
                        </h2>
                        <p className="text-xs text-text-dim font-sans">
                          Verified directly on the Express server filesystem
                        </p>
                      </div>
                      <Globe size={16} className="text-accent" />
                    </div>
                    {backendData ? (
                      <div className="divide-y divide-border-main text-xs">
                        {backendData.discoveryFiles.map((df) => (
                          <div key={df.path} className="py-2.5 flex items-center justify-between gap-3">
                            <div className="font-mono text-text-main">
                              {df.name} <span className="text-text-dim">({df.path})</span>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 font-mono font-semibold ${
                                df.present ? "text-emerald-400" : "text-amber-400"
                              }`}
                            >
                              <CheckCircle2 size={12} />
                              {df.present ? "Served" : "Fallback"}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-36 rounded-lg bg-bg/60 border border-border-main animate-pulse" />
                    )}
                  </div>

                  {/* Gemini Expedition Advisor Backend Test */}
                  <div className="border border-border-main bg-card-bg rounded-xl p-5 space-y-4">
                    <div>
                      <h2 className="text-base font-serif font-bold text-text-main">
                        Gemini Expedition Advisor Diagnostic
                      </h2>
                      <p className="text-xs text-text-dim font-sans">
                        Execute a verified prompt against /api/admin/advisor-test
                      </p>
                    </div>
                    <form onSubmit={handleRunAdvisorTest} className="space-y-3 text-xs">
                      <textarea
                        rows={3}
                        maxLength={400}
                        value={advisorPrompt}
                        onChange={(e) => setAdvisorPrompt(e.target.value)}
                        aria-label="Test prompt for Expedition Advisor"
                        className="w-full rounded-lg border border-border-main bg-bg p-3 text-text-main font-sans focus:outline-none focus:border-accent resize-none"
                      />
                      <button
                        type="submit"
                        disabled={isTestingAdvisor || !advisorPrompt.trim()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-amber-300 text-black font-ui font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Send size={13} />
                        <span>{isTestingAdvisor ? "Running Prompt..." : "Run Backend Test"}</span>
                      </button>
                    </form>
                    {advisorResult && (
                      <div className="p-3.5 rounded-lg border border-border-main bg-bg space-y-1.5 text-xs">
                        <div className="flex items-center justify-between font-mono text-[11px] text-text-dim">
                          <span>Engine: {advisorResult.engine}</span>
                          <span className="tabular-nums">{advisorResult.latencyMs} ms</span>
                        </div>
                        <p className={advisorResult.error ? "text-red-400 font-sans" : "text-text-main font-sans leading-relaxed"}>
                          {advisorResult.error || advisorResult.reply}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Live Server Route SEO Audit */}
                <div className="border border-border-main bg-card-bg rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-border-main flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-serif font-bold text-text-main flex items-center gap-2">
                        <FileSearch size={16} className="text-accent" />
                        <span>SSR Route &amp; Canonical SEO Audit</span>
                      </h2>
                      <p className="text-xs text-text-dim font-mono tabular-nums">
                        {seoAudit
                          ? `${seoAudit.passing} passing · ${seoAudit.warnings} warnings across ${seoAudit.totalAudited} routes`
                          : "Auditing server SEO injection rules..."}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={seoFilter}
                        onChange={(e) => setSeoFilter(e.target.value as "all" | "warn")}
                        aria-label="Filter SEO audit routes"
                        className="px-2.5 py-1.5 rounded-lg border border-border-main bg-bg text-xs text-text-main focus:outline-none focus:border-accent cursor-pointer"
                      >
                        <option value="all">All Audited Routes</option>
                        <option value="warn">Warnings Only</option>
                      </select>
                      <button
                        type="button"
                        disabled={isSeoLoading}
                        onClick={() => void fetchSeoAudit()}
                        className="px-3 py-1.5 rounded-lg border border-border-main hover:border-accent text-xs font-ui font-semibold text-text-main cursor-pointer disabled:opacity-50 whitespace-nowrap"
                      >
                        Re-run Audit
                      </button>
                    </div>
                  </div>

                  {seoError ? (
                    <div role="alert" className="p-5 text-xs text-red-400 font-sans">
                      {seoError}
                    </div>
                  ) : isSeoLoading && !seoAudit ? (
                    <div className="p-6 space-y-2 animate-pulse">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-9 bg-bg/60 rounded" />
                      ))}
                    </div>
                  ) : seoAudit ? (
                    <div className="overflow-x-auto max-h-[380px]">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="sticky top-0 bg-bg border-b border-border-main text-[10px] font-ui uppercase tracking-wider text-text-dim">
                          <tr>
                            <th className="py-2.5 px-4 font-bold">Route</th>
                            <th className="py-2.5 px-4 font-bold">Type</th>
                            <th className="py-2.5 px-4 font-bold text-right">Title Chars</th>
                            <th className="py-2.5 px-4 font-bold text-right">Desc Chars</th>
                            <th className="py-2.5 px-4 font-bold text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-main">
                          {seoAudit.routes
                            .filter((r) => seoFilter === "all" || r.status === "warn")
                            .map((r) => (
                              <tr key={r.path} className="hover:bg-bg/40">
                                <td className="py-2.5 px-4 font-mono text-text-main max-w-[260px] truncate">
                                  {r.path}
                                </td>
                                <td className="py-2.5 px-4 text-text-dim">{r.category}</td>
                                <td className="py-2.5 px-4 font-mono text-right tabular-nums text-text-main">
                                  {r.titleLength}
                                </td>
                                <td className="py-2.5 px-4 font-mono text-right tabular-nums text-text-main">
                                  {r.descriptionLength}
                                </td>
                                <td className="py-2.5 px-4 font-mono font-semibold text-right">
                                  <span className={r.status === "pass" ? "text-emerald-400" : "text-amber-400"}>
                                    {r.status === "pass" ? "Pass" : "Review"}
                                  </span>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
