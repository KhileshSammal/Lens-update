/**
 * Explorer Account & Firestore Console Modal
 *
 * Lets signed-in readers view their bookmarked routes, inquiries, and shop
 * orders in real time, while giving administrators quick inline moderation
 * tools and direct access to the full Backend Admin Portal.
 */
import React, { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bookmark,
  CheckCircle2,
  Database,
  ExternalLink,
  LogIn,
  LogOut,
  Mail,
  MessageSquare,
  Package,
  ShieldCheck,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { useAuth } from "../context/AuthContext";
import {
  DbBlogComment,
  DbNewsletterSubscriber,
  DbShopOrder,
  DbTravelInquiry,
  deleteBlogCommentInDb,
  deleteNewsletterSubscriberInDb,
  toMillis,
  updateInquiryStatusInDb,
  updateOrderStatusInDb,
} from "../services/database";
import { AppView } from "../utils/routerSeo";

const AdminNewsletterDashboard = lazy(() =>
  import("./AdminNewsletterDashboard").then((m) => ({
    default: m.AdminNewsletterDashboard,
  }))
);

interface DatabaseConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: AppView, targetHash?: string) => void;
  onSelectPost: (postId: string | null) => void;
}

type ConsoleTab = "saved" | "inquiries" | "orders" | "admin" | "analytics";

export const DatabaseConsoleModal: React.FC<DatabaseConsoleModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectPost,
}) => {
  const {
    user,
    isAuthReady,
    isAdmin,
    isSigningIn,
    authError,
    savedRoutes,
    signInWithGoogle,
    logout,
    toggleSaveRoute,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<ConsoleTab>("saved");
  const [subscribers, setSubscribers] = useState<DbNewsletterSubscriber[]>([]);
  const [inquiries, setInquiries] = useState<DbTravelInquiry[]>([]);
  const [orders, setOrders] = useState<DbShopOrder[]>([]);
  const [comments, setComments] = useState<DbBlogComment[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const runDbAction = useCallback(async (id: string, task: () => Promise<void>) => {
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

  useEffect(() => {
    if (isAdmin) {
      setActiveTab("admin");
    } else {
      setActiveTab("saved");
    }
  }, [isAdmin]);

  // Listen to user's own inquiries & orders OR full admin collections
  useEffect(() => {
    if (!isOpen || !isAuthReady || !user || !user.emailVerified) {
      setSubscribers([]);
      setInquiries([]);
      setOrders([]);
      setComments([]);
      return;
    }

    const unsubscribers: Array<() => void> = [];

    // 1. Travel Inquiries (admin sees all, explorer sees own)
    const inqPath = "travel_inquiries";
    const inqQuery = isAdmin
      ? collection(db, inqPath)
      : query(collection(db, inqPath), where("userId", "==", user.uid));

    unsubscribers.push(
      onSnapshot(
        inqQuery,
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
              status: (data.status as any) || "new",
              createdAtMs: toMillis(data.createdAt),
            };
          });
          rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
          setInquiries(rows);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, inqPath)
      )
    );

    // 2. Shop Orders (admin sees all, explorer sees own)
    const ordPath = "shop_orders";
    const ordQuery = isAdmin
      ? collection(db, ordPath)
      : query(collection(db, ordPath), where("userId", "==", user.uid));

    unsubscribers.push(
      onSnapshot(
        ordQuery,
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
              status: (data.status as any) || "pending",
              createdAtMs: toMillis(data.createdAt),
            };
          });
          rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
          setOrders(rows);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, ordPath)
      )
    );

    // 3. Admin-only collections
    if (isAdmin) {
      unsubscribers.push(
        onSnapshot(
          collection(db, "newsletter_subscribers"),
          (snap) => {
            const rows: DbNewsletterSubscriber[] = snap.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                email: String(data.email || ""),
                source: (data.source as any) || "footer",
                status: (data.status as any) || "active",
                subscribedAtMs: toMillis(data.subscribedAt),
              };
            });
            rows.sort((a, b) => b.subscribedAtMs - a.subscribedAtMs);
            setSubscribers(rows);
          },
          (err) =>
            handleFirestoreError(err, OperationType.LIST, "newsletter_subscribers")
        )
      );

      unsubscribers.push(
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
                dateLabel: new Date(ms).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }),
              };
            });
            rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
            setComments(rows);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "blog_comments")
        )
      );
    }

    return () => {
      unsubscribers.forEach((u) => u());
    };
  }, [isOpen, isAuthReady, user, isAdmin]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleOpenSavedRoute = (item: {
    itemType: "blog" | "destination";
    slug: string;
  }) => {
    onClose();
    if (item.itemType === "blog") {
      onSelectPost(item.slug);
    } else {
      onNavigate(item.slug as AppView);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="db-console-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className={`w-full ${
              activeTab === "analytics" ? "max-w-5xl" : "max-w-3xl"
            } max-h-[90vh] bg-card-bg border border-border-main rounded-2xl shadow-2xl overflow-hidden flex flex-col text-text-main transition-[max-width] duration-200`}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-border-main flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                  <Database size={18} />
                </div>
                <div className="min-w-0">
                  <h2
                    id="db-console-title"
                    className="text-lg sm:text-xl font-serif font-bold text-text-main truncate"
                  >
                    {isAdmin
                      ? "Explorer Account & Firestore Console"
                      : "Explorer Account & Saved Routes"}
                  </h2>
                  <p className="text-xs text-text-dim font-sans truncate">
                    {user
                      ? `Signed in as ${user.displayName || user.email}`
                      : "Sign in with Google to sync saved dispatches, comments, and inquiries"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close database and account modal"
                className="w-10 h-10 rounded-lg border border-border-main flex items-center justify-center text-text-dim hover:text-text-main hover:border-accent transition-colors cursor-pointer shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {!user ? (
                <div className="bg-bg/70 border border-border-main rounded-xl p-6 sm:p-8 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                    <ShieldCheck size={26} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-text-main">
                    Sync Your Field Dispatches
                  </h3>
                  <p className="text-sm text-text-dim font-sans max-w-md mx-auto leading-relaxed">
                    Bookmark slow-travel itineraries across India and Southeast Asia, track custom blueprint inquiries, and manage your reader comments in real time.
                  </p>
                  {authError && (
                    <p className="text-xs text-red-400 font-sans">{authError}</p>
                  )}
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void signInWithGoogle()}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-accent hover:bg-amber-300 text-black font-ui font-bold text-xs uppercase tracking-widest rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <LogIn size={15} />
                    <span>{isSigningIn ? "Connecting..." : "Sign in with Google"}</span>
                  </button>
                </div>
              ) : (
                <>
                  {/* Profile strip + Tabs */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-main">
                    <div className="flex items-center gap-3 min-w-0">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          width={44}
                          height={44}
                          alt={user.displayName || "Explorer avatar"}
                          className="w-11 h-11 rounded-full object-cover border border-accent/40 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent font-serif font-bold shrink-0">
                          {(user.displayName || "E").slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-base text-text-main truncate">
                            {user.displayName || "Explorer"}
                          </span>
                          {isAdmin && (
                            <span className="px-2 py-0.5 rounded bg-accent/15 border border-accent/40 text-accent text-[9px] font-ui font-bold uppercase tracking-wider">
                              Admin
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-text-dim font-mono truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => void logout()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-main hover:border-red-400/50 text-xs font-ui font-bold uppercase tracking-wider text-text-dim hover:text-red-400 transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      <LogOut size={13} /> Sign Out
                    </button>
                  </div>

                  {/* Tabs */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "saved" as const, label: `Saved Routes (${savedRoutes.length})`, icon: Bookmark },
                      { id: "inquiries" as const, label: `Inquiries (${inquiries.length})`, icon: Mail },
                      { id: "orders" as const, label: `Orders (${orders.length})`, icon: Package },
                      ...(isAdmin
                        ? [
                            { id: "analytics" as const, label: "Newsletter Growth", icon: TrendingUp },
                            { id: "admin" as const, label: "Database Admin", icon: Database },
                          ]
                        : []),
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTab(t.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-ui font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                          activeTab === t.id
                            ? "bg-accent text-black border-accent"
                            : "bg-bg border-border-main text-text-dim hover:text-text-main hover:border-accent/40"
                        }`}
                      >
                        <t.icon size={13} />
                        <span>{t.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Tab: Saved Routes */}
                  {activeTab === "saved" && (
                    <div className="space-y-3">
                      {savedRoutes.length === 0 ? (
                        <p className="text-sm text-text-dim font-sans py-6 text-center">
                          No saved dispatches yet. Click "Save Dispatch" on any journal article to bookmark it to your account.
                        </p>
                      ) : (
                        savedRoutes.map((route) => (
                          <div
                            key={route.routeId}
                            className="p-4 rounded-xl bg-bg/70 border border-border-main flex items-center justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] font-ui uppercase tracking-wider text-accent font-bold">
                                {route.tag || route.itemType}
                              </span>
                              <h4 className="font-serif font-semibold text-sm text-text-main truncate">
                                {route.title}
                              </h4>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleOpenSavedRoute(route)}
                                className="px-3 py-1.5 rounded-md bg-accent/15 hover:bg-accent text-accent hover:text-black text-[10px] font-ui font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1"
                              >
                                Open <ExternalLink size={11} />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void toggleSaveRoute({
                                    routeId: route.routeId,
                                    itemType: route.itemType,
                                    title: route.title,
                                    slug: route.slug,
                                    tag: route.tag,
                                  })
                                }
                                aria-label={`Remove ${route.title} from saved routes`}
                                className="p-2 rounded-md border border-border-main text-text-dim hover:text-red-400 hover:border-red-400/40 transition-colors cursor-pointer"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Tab: Inquiries */}
                  {activeTab === "inquiries" && (
                    <div className="space-y-3">
                      {inquiries.length === 0 ? (
                        <p className="text-sm text-text-dim font-sans py-6 text-center">
                          No travel inquiries found for this account yet.
                        </p>
                      ) : (
                        inquiries.map((inq) => (
                          <div
                            key={inq.id}
                            className="p-4 rounded-xl bg-bg/70 border border-border-main space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-serif font-bold text-sm text-text-main">
                                {inq.destination} — {inq.inquiryType}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-accent/15 border border-accent/30 text-accent text-[10px] font-ui font-bold uppercase tracking-wider">
                                {inq.status}
                              </span>
                            </div>
                            <p className="text-xs text-text-dim font-sans leading-relaxed">
                              {inq.message}
                            </p>
                            <div className="text-[11px] text-text-dim font-mono flex flex-wrap gap-3">
                              <span>{inq.name}</span>
                              <span>{inq.email}</span>
                              <span>{inq.travelers} · {inq.travelWindow}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Tab: Orders */}
                  {activeTab === "orders" && (
                    <div className="space-y-3">
                      {orders.length === 0 ? (
                        <p className="text-sm text-text-dim font-sans py-6 text-center">
                          No shop orders recorded under this account yet.
                        </p>
                      ) : (
                        orders.map((ord) => (
                          <div
                            key={ord.id}
                            className="p-4 rounded-xl bg-bg/70 border border-border-main space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-serif font-bold text-sm text-text-main">
                                ₹{ord.totalInr.toLocaleString("en-IN")} ({ord.itemCount}{" "}
                                {ord.itemCount === 1 ? "item" : "items"})
                              </span>
                              <span className="px-2 py-0.5 rounded bg-accent/15 border border-accent/30 text-accent text-[10px] font-ui font-bold uppercase tracking-wider">
                                {ord.status}
                              </span>
                            </div>
                            <p className="text-xs text-text-dim font-sans">
                              {ord.itemSummary}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Tab: Admin Database Console */}
                  {activeTab === "admin" && isAdmin && (
                    <div className="space-y-6">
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

                      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-bg/70 border border-border-main">
                        <div className="text-xs font-sans">
                          <span className="font-semibold text-text-main block">Full Backend Admin Portal</span>
                          <span className="text-text-dim">Open server diagnostics, CRM, orders, 30D Recharts analytics, and SEO audits</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate("admin-portal");
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent hover:bg-amber-300 text-black font-ui font-bold text-[11px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <ExternalLink size={12} />
                          <span>Open Backend Portal</span>
                        </button>
                      </div>

                      {/* KPI Summary */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="p-3.5 rounded-xl bg-bg/70 border border-border-main">
                          <span className="text-[10px] font-ui uppercase tracking-wider text-text-dim block">
                            Subscribers
                          </span>
                          <span className="text-2xl font-serif font-bold text-accent">
                            {subscribers.length}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-bg/70 border border-border-main">
                          <span className="text-[10px] font-ui uppercase tracking-wider text-text-dim block">
                            Inquiries
                          </span>
                          <span className="text-2xl font-serif font-bold text-accent">
                            {inquiries.length}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-bg/70 border border-border-main">
                          <span className="text-[10px] font-ui uppercase tracking-wider text-text-dim block">
                            Comments
                          </span>
                          <span className="text-2xl font-serif font-bold text-accent">
                            {comments.length}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-bg/70 border border-border-main">
                          <span className="text-[10px] font-ui uppercase tracking-wider text-text-dim block">
                            Orders
                          </span>
                          <span className="text-2xl font-serif font-bold text-accent">
                            {orders.length}
                          </span>
                        </div>
                      </div>

                      {/* Newsletter Subscribers */}
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-ui font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                          <Mail size={13} /> Newsletter Subscribers ({subscribers.length})
                        </h3>
                        {subscribers.length === 0 ? (
                          <p className="text-xs text-text-dim font-sans">
                            No newsletter subscribers stored yet.
                          </p>
                        ) : (
                          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                            {subscribers.map((sub) => (
                              <div
                                key={sub.id}
                                className="p-3 rounded-lg bg-bg/70 border border-border-main flex items-center justify-between gap-3 text-xs"
                              >
                                <div className="min-w-0">
                                  <span className="font-mono text-text-main truncate block">
                                    {sub.email}
                                  </span>
                                  <span className="text-[10px] text-text-dim uppercase">
                                    via {sub.source} · {sub.status}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  disabled={busyId === sub.id}
                                  onClick={() =>
                                    void runDbAction(sub.id, () =>
                                      deleteNewsletterSubscriberInDb(sub.id)
                                    )
                                  }
                                  aria-label={`Delete subscriber ${sub.email}`}
                                  className="p-1.5 rounded border border-border-main text-text-dim hover:text-red-400 cursor-pointer shrink-0 disabled:opacity-40"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Inquiries Moderation */}
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-ui font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                          <CheckCircle2 size={13} /> Travel Inquiries ({inquiries.length})
                        </h3>
                        {inquiries.length === 0 ? (
                          <p className="text-xs text-text-dim font-sans">
                            No travel inquiries yet.
                          </p>
                        ) : (
                          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                            {inquiries.map((inq) => (
                              <div
                                key={inq.id}
                                className="p-3 rounded-lg bg-bg/70 border border-border-main space-y-2 text-xs"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-bold text-text-main">
                                    {inq.name} ({inq.email})
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    {(["new", "reviewed", "archived"] as const).map((st) => (
                                      <button
                                        key={st}
                                        type="button"
                                        disabled={busyId === inq.id}
                                        onClick={() =>
                                          void runDbAction(inq.id, () =>
                                            updateInquiryStatusInDb(inq.id, st)
                                          )
                                        }
                                        className={`px-2 py-0.5 rounded text-[10px] font-ui uppercase font-bold border cursor-pointer disabled:opacity-40 ${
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
                                <p className="text-text-dim">
                                  <strong className="text-accent">{inq.destination}:</strong> {inq.message}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Blog Comments Moderation */}
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-ui font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                          <MessageSquare size={13} /> Blog Comments ({comments.length})
                        </h3>
                        {comments.length === 0 ? (
                          <p className="text-xs text-text-dim font-sans">
                            No blog comments posted yet.
                          </p>
                        ) : (
                          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                            {comments.map((c) => (
                              <div
                                key={c.id}
                                className="p-3 rounded-lg bg-bg/70 border border-border-main flex items-start justify-between gap-3 text-xs"
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-accent">{c.authorName}</span>
                                    <span className="text-[10px] text-text-dim font-mono">
                                      /{c.postId}
                                    </span>
                                  </div>
                                  <p className="text-text-dim">{c.comment}</p>
                                </div>
                                <button
                                  type="button"
                                  disabled={busyId === c.id}
                                  onClick={() =>
                                    void runDbAction(c.id, () => deleteBlogCommentInDb(c.id))
                                  }
                                  aria-label={`Delete comment by ${c.authorName}`}
                                  className="p-1.5 rounded border border-border-main text-text-dim hover:text-red-400 cursor-pointer shrink-0 disabled:opacity-40"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Shop Orders */}
                      {orders.length > 0 && (
                        <div className="space-y-2.5">
                          <h3 className="text-xs font-ui font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                            <Package size={13} /> Shop Orders ({orders.length})
                          </h3>
                          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                            {orders.map((ord) => (
                              <div
                                key={ord.id}
                                className="p-3 rounded-lg bg-bg/70 border border-border-main space-y-1.5 text-xs"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-bold text-text-main">
                                    ₹{ord.totalInr.toLocaleString("en-IN")} — {ord.customerEmail || "Guest"}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    {(["pending", "completed", "cancelled"] as const).map((st) => (
                                      <button
                                        key={st}
                                        type="button"
                                        disabled={busyId === ord.id}
                                        onClick={() =>
                                          void runDbAction(ord.id, () =>
                                            updateOrderStatusInDb(ord.id, st)
                                          )
                                        }
                                        className={`px-2 py-0.5 rounded text-[10px] font-ui uppercase font-bold border cursor-pointer disabled:opacity-40 ${
                                          ord.status === st
                                            ? "bg-accent text-black border-accent"
                                            : "border-border-main text-text-dim hover:text-text-main"
                                        }`}
                                      >
                                        {st}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                <p className="text-text-dim">{ord.itemSummary}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tab: Admin Newsletter Analytics */}
                  {activeTab === "analytics" && isAdmin && (
                    <Suspense
                      fallback={
                        <div className="py-12 flex items-center justify-center text-xs font-ui uppercase tracking-widest text-text-dim">
                          Loading Newsletter Analytics...
                        </div>
                      }
                    >
                      <AdminNewsletterDashboard
                        embedded
                        externalSubscribers={subscribers}
                        onExpandFullView={() => {
                          onClose();
                          onNavigate("admin-newsletter");
                        }}
                      />
                    </Suspense>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
