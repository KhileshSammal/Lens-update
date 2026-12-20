import {
  getSupabaseClient,
  handleDatabaseError,
  isSupabaseConfigured,
  OperationType,
} from "../supabase";

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function requireSupabaseClient() {
  const supabase = await getSupabaseClient();
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment."
    );
  }
  return supabase;
}

/**
 * Generates a collision-resistant document ID with a readable prefix
 * (for example: "sub_m1abc_x9k2p" or "ord_m1abc_z4q8w").
 */
function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}_${rand}`.slice(0, 128);
}

/**
 * Sanitizes article slugs so queries stay safe and within PostgreSQL field limits.
 */
function sanitizePostId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
  return cleaned || "dispatch";
}

export interface DbBlogComment {
  id: string;
  postId: string;
  authorName: string;
  authorUid: string | null;
  comment: string;
  status: "published" | "hidden";
  createdAtMs: number;
  dateLabel: string;
}

export interface DbNewsletterSubscriber {
  id: string;
  email: string;
  source: "footer" | "modal" | "webmcp";
  status: "active" | "unsubscribed";
  subscribedAtMs: number;
}

export interface DbTravelInquiry {
  id: string;
  name: string;
  email: string;
  destination: string;
  travelers: string;
  travelWindow: string;
  inquiryType: string;
  message: string;
  userId: string | null;
  status: "new" | "reviewed" | "archived";
  createdAtMs: number;
}

export interface DbShopOrder {
  id: string;
  userId: string | null;
  customerEmail: string | null;
  itemCount: number;
  totalInr: number;
  itemSummary: string;
  status: "pending" | "completed" | "cancelled";
  createdAtMs: number;
}

/**
 * Safely converts an ISO timestamp string, epoch number, or Timestamp-like object into epoch milliseconds.
 */
export function toMillis(val: unknown): number {
  if (typeof val === "number" && Number.isFinite(val)) {
    return val;
  }
  if (typeof val === "string") {
    const parsed = Date.parse(val);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (val && typeof (val as { toMillis?: () => number }).toMillis === "function") {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

function mapCommentRow(row: Record<string, unknown>, fallbackPostId = ""): DbBlogComment {
  const ms = toMillis(row.created_at);
  return {
    id: String(row.id || ""),
    postId: String(row.post_id || fallbackPostId),
    authorName: String(row.author_name || "Fellow Explorer"),
    authorUid: row.author_uid ? String(row.author_uid) : null,
    comment: String(row.comment || ""),
    status: row.status === "hidden" ? "hidden" : "published",
    createdAtMs: ms,
    dateLabel: new Date(ms).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
}

function mapSubscriberRow(row: Record<string, unknown>): DbNewsletterSubscriber {
  return {
    id: String(row.id || ""),
    email: String(row.email || ""),
    source: row.source === "modal" || row.source === "webmcp" ? row.source : "footer",
    status: row.status === "unsubscribed" ? "unsubscribed" : "active",
    subscribedAtMs: toMillis(row.subscribed_at),
  };
}

function mapInquiryRow(row: Record<string, unknown>): DbTravelInquiry {
  return {
    id: String(row.id || ""),
    name: String(row.name || ""),
    email: String(row.email || ""),
    destination: String(row.destination || ""),
    travelers: String(row.travelers || ""),
    travelWindow: String(row.travel_window || ""),
    inquiryType: String(row.inquiry_type || ""),
    message: String(row.message || ""),
    userId: row.user_id ? String(row.user_id) : null,
    status: row.status === "reviewed" || row.status === "archived" ? row.status : "new",
    createdAtMs: toMillis(row.created_at),
  };
}

function mapOrderRow(row: Record<string, unknown>): DbShopOrder {
  return {
    id: String(row.id || ""),
    userId: row.user_id ? String(row.user_id) : null,
    customerEmail: row.customer_email ? String(row.customer_email) : null,
    itemCount: Number(row.item_count || 0),
    totalInr: Number(row.total_inr || 0),
    itemSummary: String(row.item_summary || ""),
    status: row.status === "completed" || row.status === "cancelled" ? row.status : "pending",
    createdAtMs: toMillis(row.created_at),
  };
}

// ==========================================================================
// NEWSLETTER SUBSCRIBERS
// ==========================================================================

export async function subscribeNewsletterInDb(
  rawEmail: string,
  source: "footer" | "modal" | "webmcp"
): Promise<string> {
  const email = rawEmail.trim().toLowerCase().slice(0, 160);
  if (!EMAIL_REGEX.test(email) || email.length < 5) {
    throw new Error("Please enter a valid email address.");
  }

  const subscriberId = makeSafeId("sub");
  const path = `newsletter_subscribers/${subscriberId}`;

  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase.from("newsletter_subscribers").insert({
      id: subscriberId,
      email,
      source,
      status: "active",
      subscribed_at: new Date().toISOString(),
    });
    if (error) throw error;
    return email;
  } catch (error) {
    handleDatabaseError(error, OperationType.CREATE, path);
  }
}

export async function updateNewsletterSubscriberStatusInDb(
  subscriberId: string,
  status: "active" | "unsubscribed"
): Promise<void> {
  if (!VALID_ID_REGEX.test(subscriberId)) return;
  const path = `newsletter_subscribers/${subscriberId}`;
  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .update({ status })
      .eq("id", subscriberId);
    if (error) throw error;
  } catch (error) {
    handleDatabaseError(error, OperationType.UPDATE, path);
  }
}

export async function deleteNewsletterSubscriberInDb(subscriberId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(subscriberId)) return;
  const path = `newsletter_subscribers/${subscriberId}`;
  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .delete()
      .eq("id", subscriberId);
    if (error) throw error;
  } catch (error) {
    handleDatabaseError(error, OperationType.DELETE, path);
  }
}

// ==========================================================================
// BLOG COMMENTS
// ==========================================================================

export async function postBlogCommentInDb(params: {
  postId: string;
  authorName: string;
  authorUid: string | null;
  comment: string;
}): Promise<string> {
  const postId = sanitizePostId(params.postId);
  const authorName = (params.authorName.trim() || "Fellow Explorer").slice(0, 80);
  const comment = params.comment.trim().slice(0, 2000);
  if (comment.length < 2) {
    throw new Error("Please enter at least 2 characters in your comment.");
  }

  const commentId = makeSafeId("cmt");
  const path = `blog_comments/${commentId}`;

  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase.from("blog_comments").insert({
      id: commentId,
      post_id: postId,
      author_name: authorName,
      author_uid: params.authorUid ? params.authorUid.slice(0, 128) : null,
      comment,
      status: "published",
      created_at: new Date().toISOString(),
    });
    if (error) throw error;
    return commentId;
  } catch (error) {
    handleDatabaseError(error, OperationType.CREATE, path);
  }
}

export async function updateBlogCommentStatusInDb(
  commentId: string,
  status: "published" | "hidden"
): Promise<void> {
  if (!VALID_ID_REGEX.test(commentId)) return;
  const path = `blog_comments/${commentId}`;
  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase
      .from("blog_comments")
      .update({ status })
      .eq("id", commentId);
    if (error) throw error;
  } catch (error) {
    handleDatabaseError(error, OperationType.UPDATE, path);
  }
}

export async function deleteBlogCommentInDb(commentId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(commentId)) return;
  const path = `blog_comments/${commentId}`;
  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase.from("blog_comments").delete().eq("id", commentId);
    if (error) throw error;
  } catch (error) {
    handleDatabaseError(error, OperationType.DELETE, path);
  }
}

/**
 * Opens a real-time Supabase Postgres subscription for published comments belonging to `postId`.
 * Returns an unsubscribe function to clean up the listener when leaving the article.
 */
export function subscribePostComments(
  postId: string,
  onData: (comments: DbBlogComment[]) => void,
  onErr?: (err: unknown) => void
): () => void {
  if (!isSupabaseConfigured()) {
    onData([]);
    return () => {};
  }

  const safePostId = sanitizePostId(postId);
  const path = "blog_comments";
  let active = true;
  let cleanup = () => {};

  const fetchComments = async () => {
    const supabase = await getSupabaseClient();
    if (!supabase || !active) return null;

    const { data, error } = await supabase
      .from(path)
      .select("id,post_id,author_name,author_uid,comment,status,created_at")
      .eq("post_id", safePostId)
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(100);

    if (!active) return supabase;
    if (error) {
      if (onErr) onErr(error);
      else handleDatabaseError(error, OperationType.LIST, path);
      return supabase;
    }

    onData((data || []).map((row) => mapCommentRow(row as Record<string, unknown>, safePostId)));
    return supabase;
  };

  void fetchComments()
    .then((supabase) => {
      if (!active || !supabase) return;
      const channel = supabase
        .channel(`blog-comments-${safePostId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: path,
            filter: `post_id=eq.${safePostId}`,
          },
          () => {
            if (active) {
              void fetchComments().catch((err) => {
                if (active && onErr) onErr(err);
              });
            }
          }
        )
        .subscribe();

      cleanup = () => {
        void supabase.removeChannel(channel);
      };
    })
    .catch((err) => {
      if (active && onErr) onErr(err);
    });

  return () => {
    active = false;
    cleanup();
  };
}

// ==========================================================================
// TRAVEL INQUIRIES
// ==========================================================================

export async function submitTravelInquiryInDb(params: {
  name: string;
  email: string;
  destination: string;
  travelers: string;
  travelWindow: string;
  inquiryType: string;
  message: string;
  userId: string | null;
}): Promise<string> {
  const name = params.name.trim().slice(0, 120);
  const email = params.email.trim().toLowerCase().slice(0, 160);
  const destination = (params.destination.trim() || "Custom Global Expedition").slice(0, 160);
  const travelers = (params.travelers.trim() || "2 Persons").slice(0, 60);
  const travelWindow = (params.travelWindow.trim() || "Upcoming 2026").slice(0, 80);
  const inquiryType = (params.inquiryType.trim() || "Custom Itinerary Blueprint").slice(0, 120);
  const message = params.message.trim().slice(0, 4000);

  if (!name) throw new Error("Please enter your full name.");
  if (!EMAIL_REGEX.test(email) || email.length < 5) {
    throw new Error("Please enter a valid email address.");
  }
  if (message.length < 3) {
    throw new Error("Please share a few trip details in your message.");
  }

  const inquiryId = makeSafeId("inq");
  const path = `travel_inquiries/${inquiryId}`;
  const nowIso = new Date().toISOString();

  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase.from("travel_inquiries").insert({
      id: inquiryId,
      name,
      email,
      destination,
      travelers,
      travel_window: travelWindow,
      inquiry_type: inquiryType,
      message,
      user_id: params.userId ? params.userId.slice(0, 128) : null,
      status: "new",
      created_at: nowIso,
      updated_at: nowIso,
    });
    if (error) throw error;
    return inquiryId;
  } catch (error) {
    handleDatabaseError(error, OperationType.CREATE, path);
  }
}

export async function updateInquiryStatusInDb(
  inquiryId: string,
  status: "new" | "reviewed" | "archived"
): Promise<void> {
  if (!VALID_ID_REGEX.test(inquiryId)) return;
  const path = `travel_inquiries/${inquiryId}`;
  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase
      .from("travel_inquiries")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", inquiryId);
    if (error) throw error;
  } catch (error) {
    handleDatabaseError(error, OperationType.UPDATE, path);
  }
}

// ==========================================================================
// SHOP ORDERS
// ==========================================================================

export async function createShopOrderInDb(params: {
  userId: string | null;
  customerEmail: string | null;
  itemCount: number;
  totalInr: number;
  itemSummary: string;
}): Promise<string> {
  const safeEmail =
    params.customerEmail && EMAIL_REGEX.test(params.customerEmail.trim())
      ? params.customerEmail.trim().toLowerCase().slice(0, 160)
      : null;

  const itemCount = Math.max(1, Math.min(100, Math.round(params.itemCount)));
  const totalInr = Math.max(1, Math.min(10000000, Number(params.totalInr) || 1));
  const itemSummary = (params.itemSummary.trim() || "Field Kit Selection").slice(0, 1000);

  const orderId = makeSafeId("ord");
  const path = `shop_orders/${orderId}`;
  const nowIso = new Date().toISOString();

  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase.from("shop_orders").insert({
      id: orderId,
      user_id: params.userId ? params.userId.slice(0, 128) : null,
      customer_email: safeEmail,
      item_count: itemCount,
      total_inr: totalInr,
      item_summary: itemSummary,
      status: "pending",
      created_at: nowIso,
      updated_at: nowIso,
    });
    if (error) throw error;
    return orderId;
  } catch (error) {
    handleDatabaseError(error, OperationType.CREATE, path);
  }
}

export async function updateOrderStatusInDb(
  orderId: string,
  status: "pending" | "completed" | "cancelled"
): Promise<void> {
  if (!VALID_ID_REGEX.test(orderId)) return;
  const path = `shop_orders/${orderId}`;
  try {
    const supabase = await requireSupabaseClient();
    const { error } = await supabase
      .from("shop_orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", orderId);
    if (error) throw error;
  } catch (error) {
    handleDatabaseError(error, OperationType.UPDATE, path);
  }
}

// ==========================================================================
// CONSOLE & ADMIN REALTIME SUBSCRIPTIONS
// ==========================================================================

export function subscribeConsoleCollections(params: {
  userId: string;
  isAdmin: boolean;
  onInquiries: (rows: DbTravelInquiry[]) => void;
  onOrders: (rows: DbShopOrder[]) => void;
  onSubscribers: (rows: DbNewsletterSubscriber[]) => void;
  onComments: (rows: DbBlogComment[]) => void;
}): () => void {
  if (!isSupabaseConfigured()) {
    return () => {};
  }

  let active = true;
  let cleanup = () => {};

  const loadAll = async () => {
    const supabase = await getSupabaseClient();
    if (!supabase || !active) return null;

    const inqQuery = params.isAdmin
      ? supabase.from("travel_inquiries").select("*").order("created_at", { ascending: false }).limit(250)
      : supabase
          .from("travel_inquiries")
          .select("*")
          .eq("user_id", params.userId)
          .order("created_at", { ascending: false })
          .limit(250);

    const ordQuery = params.isAdmin
      ? supabase.from("shop_orders").select("*").order("created_at", { ascending: false }).limit(250)
      : supabase
          .from("shop_orders")
          .select("*")
          .eq("user_id", params.userId)
          .order("created_at", { ascending: false })
          .limit(250);

    const [inqRes, ordRes] = await Promise.all([inqQuery, ordQuery]);
    if (!active) return supabase;
    if (inqRes.error) handleDatabaseError(inqRes.error, OperationType.LIST, "travel_inquiries");
    if (ordRes.error) handleDatabaseError(ordRes.error, OperationType.LIST, "shop_orders");

    params.onInquiries((inqRes.data || []).map((r) => mapInquiryRow(r as Record<string, unknown>)));
    params.onOrders((ordRes.data || []).map((r) => mapOrderRow(r as Record<string, unknown>)));

    if (params.isAdmin) {
      const [subRes, cmtRes] = await Promise.all([
        supabase
          .from("newsletter_subscribers")
          .select("*")
          .order("subscribed_at", { ascending: false })
          .limit(250),
        supabase
          .from("blog_comments")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(250),
      ]);
      if (!active) return supabase;
      if (subRes.error) {
        handleDatabaseError(subRes.error, OperationType.LIST, "newsletter_subscribers");
      }
      if (cmtRes.error) handleDatabaseError(cmtRes.error, OperationType.LIST, "blog_comments");

      params.onSubscribers(
        (subRes.data || []).map((r) => mapSubscriberRow(r as Record<string, unknown>))
      );
      params.onComments((cmtRes.data || []).map((r) => mapCommentRow(r as Record<string, unknown>)));
    }

    return supabase;
  };

  void loadAll()
    .then((supabase) => {
      if (!active || !supabase) return;
      const channel = supabase.channel(`db-console-${params.userId}-${params.isAdmin ? "adm" : "usr"}`);
      const tables = params.isAdmin
        ? ["travel_inquiries", "shop_orders", "newsletter_subscribers", "blog_comments"]
        : ["travel_inquiries", "shop_orders"];

      for (const table of tables) {
        channel.on("postgres_changes", { event: "*", schema: "public", table }, () => {
          if (active) void loadAll().catch((e) => console.warn("Console refresh failed:", e));
        });
      }
      channel.subscribe();

      cleanup = () => {
        void supabase.removeChannel(channel);
      };
    })
    .catch((err) => {
      console.error("Database console subscription error:", err);
    });

  return () => {
    active = false;
    cleanup();
  };
}

export function subscribeAdminPortalCollections(params: {
  onSubscribers: (rows: DbNewsletterSubscriber[]) => void;
  onInquiries: (rows: DbTravelInquiry[]) => void;
  onOrders: (rows: DbShopOrder[]) => void;
  onComments: (rows: DbBlogComment[]) => void;
  onSettled: () => void;
}): () => void {
  if (!isSupabaseConfigured()) {
    params.onSettled();
    return () => {};
  }

  let active = true;
  let cleanup = () => {};

  const loadAdminTables = async () => {
    const supabase = await getSupabaseClient();
    if (!supabase || !active) {
      params.onSettled();
      return null;
    }

    const [subRes, inqRes, ordRes, cmtRes] = await Promise.all([
      supabase
        .from("newsletter_subscribers")
        .select("*")
        .order("subscribed_at", { ascending: false })
        .limit(500),
      supabase
        .from("travel_inquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500),
      supabase
        .from("shop_orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500),
      supabase
        .from("blog_comments")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500),
    ]);

    if (!active) return supabase;
    if (subRes.error) {
      params.onSettled();
      handleDatabaseError(subRes.error, OperationType.LIST, "newsletter_subscribers");
    }
    if (inqRes.error) {
      params.onSettled();
      handleDatabaseError(inqRes.error, OperationType.LIST, "travel_inquiries");
    }
    if (ordRes.error) {
      params.onSettled();
      handleDatabaseError(ordRes.error, OperationType.LIST, "shop_orders");
    }
    if (cmtRes.error) {
      params.onSettled();
      handleDatabaseError(cmtRes.error, OperationType.LIST, "blog_comments");
    }

    params.onSubscribers(
      (subRes.data || []).map((r) => mapSubscriberRow(r as Record<string, unknown>))
    );
    params.onInquiries((inqRes.data || []).map((r) => mapInquiryRow(r as Record<string, unknown>)));
    params.onOrders((ordRes.data || []).map((r) => mapOrderRow(r as Record<string, unknown>)));
    params.onComments((cmtRes.data || []).map((r) => mapCommentRow(r as Record<string, unknown>)));
    params.onSettled();

    return supabase;
  };

  void loadAdminTables()
    .then((supabase) => {
      if (!active || !supabase) return;
      const channel = supabase.channel("admin-portal-collections");
      for (const table of [
        "newsletter_subscribers",
        "travel_inquiries",
        "shop_orders",
        "blog_comments",
      ]) {
        channel.on("postgres_changes", { event: "*", schema: "public", table }, () => {
          if (active) {
            void loadAdminTables().catch((e) => console.warn("Admin portal refresh failed:", e));
          }
        });
      }
      channel.subscribe();

      cleanup = () => {
        void supabase.removeChannel(channel);
      };
    })
    .catch((err) => {
      console.error("Admin portal subscription error:", err);
      params.onSettled();
    });

  return () => {
    active = false;
    cleanup();
  };
}

export function subscribeAdminNewsletterSubscribers(params: {
  onData: (rows: DbNewsletterSubscriber[]) => void;
  onSettled: () => void;
}): () => void {
  if (!isSupabaseConfigured()) {
    params.onSettled();
    return () => {};
  }

  let active = true;
  let cleanup = () => {};

  const loadSubscribers = async () => {
    const supabase = await getSupabaseClient();
    if (!supabase || !active) {
      params.onSettled();
      return null;
    }

    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("subscribed_at", { ascending: false })
      .limit(500);

    if (!active) return supabase;
    if (error) {
      params.onSettled();
      handleDatabaseError(error, OperationType.LIST, "newsletter_subscribers");
    }

    params.onData((data || []).map((r) => mapSubscriberRow(r as Record<string, unknown>)));
    params.onSettled();
    return supabase;
  };

  void loadSubscribers()
    .then((supabase) => {
      if (!active || !supabase) return;
      const channel = supabase
        .channel("admin-newsletter-subscribers")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "newsletter_subscribers" },
          () => {
            if (active) {
              void loadSubscribers().catch((e) =>
                console.warn("Admin newsletter refresh failed:", e)
              );
            }
          }
        )
        .subscribe();

      cleanup = () => {
        void supabase.removeChannel(channel);
      };
    })
    .catch((err) => {
      console.error("Admin newsletter subscription error:", err);
      params.onSettled();
    });

  return () => {
    active = false;
    cleanup();
  };
}
