const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STORAGE_KEYS = {
  subscribers: "ll_local_subscribers",
  comments: "ll_local_comments",
  inquiries: "ll_local_inquiries",
  orders: "ll_local_orders",
} as const;

type StoreKey = keyof typeof STORAGE_KEYS;
const MAX_LOCAL_RECORDS = 500;

const listeners: Record<StoreKey, Set<() => void>> = {
  subscribers: new Set(),
  comments: new Set(),
  inquiries: new Set(),
  orders: new Set(),
};

function notifyStore(key: StoreKey): void {
  for (const cb of listeners[key]) {
    try {
      cb();
    } catch {
      // Ignore listener errors so remaining subscribers still update
    }
  }
}

function subscribeStore(key: StoreKey, cb: () => void): () => void {
  listeners[key].add(cb);
  return () => {
    listeners[key].delete(cb);
  };
}

function readLocalList<T>(key: StoreKey): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS[key]);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeLocalList<T>(key: StoreKey, rows: T[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEYS[key],
      JSON.stringify(rows.slice(0, MAX_LOCAL_RECORDS))
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
  notifyStore(key);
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
 * Sanitizes article slugs so local records stay safe and bounded.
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

// ==========================================================================
// NEWSLETTER SUBSCRIBERS (localStorage)
// ==========================================================================

export async function subscribeNewsletterInDb(
  rawEmail: string,
  source: "footer" | "modal" | "webmcp"
): Promise<string> {
  const email = rawEmail.trim().toLowerCase().slice(0, 160);
  if (!EMAIL_REGEX.test(email) || email.length < 5) {
    throw new Error("Please enter a valid email address.");
  }

  const current = readLocalList<DbNewsletterSubscriber>("subscribers");
  const exists = current.some((row) => row.email === email && row.status === "active");
  if (!exists) {
    const entry: DbNewsletterSubscriber = {
      id: makeSafeId("sub"),
      email,
      source,
      status: "active",
      subscribedAtMs: Date.now(),
    };
    writeLocalList("subscribers", [entry, ...current]);
  }
  return email;
}

export async function updateNewsletterSubscriberStatusInDb(
  subscriberId: string,
  status: "active" | "unsubscribed"
): Promise<void> {
  if (!VALID_ID_REGEX.test(subscriberId)) return;
  const current = readLocalList<DbNewsletterSubscriber>("subscribers");
  const next = current.map((row) => (row.id === subscriberId ? { ...row, status } : row));
  writeLocalList("subscribers", next);
}

export async function deleteNewsletterSubscriberInDb(subscriberId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(subscriberId)) return;
  const current = readLocalList<DbNewsletterSubscriber>("subscribers");
  writeLocalList(
    "subscribers",
    current.filter((row) => row.id !== subscriberId)
  );
}

// ==========================================================================
// BLOG COMMENTS (localStorage)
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

  const nowMs = Date.now();
  const commentId = makeSafeId("cmt");
  const entry: DbBlogComment = {
    id: commentId,
    postId,
    authorName,
    authorUid: params.authorUid ? params.authorUid.slice(0, 128) : null,
    comment,
    status: "published",
    createdAtMs: nowMs,
    dateLabel: new Date(nowMs).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };

  const current = readLocalList<DbBlogComment>("comments");
  writeLocalList("comments", [entry, ...current]);
  return commentId;
}

export async function updateBlogCommentStatusInDb(
  commentId: string,
  status: "published" | "hidden"
): Promise<void> {
  if (!VALID_ID_REGEX.test(commentId)) return;
  const current = readLocalList<DbBlogComment>("comments");
  const next = current.map((row) => (row.id === commentId ? { ...row, status } : row));
  writeLocalList("comments", next);
}

export async function deleteBlogCommentInDb(commentId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(commentId)) return;
  const current = readLocalList<DbBlogComment>("comments");
  writeLocalList(
    "comments",
    current.filter((row) => row.id !== commentId)
  );
}

/**
 * Subscribes to published local comments belonging to `postId`.
 * Returns an unsubscribe function to clean up the listener when leaving the article.
 */
export function subscribePostComments(
  postId: string,
  onData: (comments: DbBlogComment[]) => void,
  _onErr?: (err: unknown) => void
): () => void {
  const safePostId = sanitizePostId(postId);

  const emit = () => {
    const rows = readLocalList<DbBlogComment>("comments")
      .filter((row) => row.postId === safePostId && row.status === "published")
      .sort((a, b) => b.createdAtMs - a.createdAtMs)
      .slice(0, 100);
    onData(rows);
  };

  emit();
  return subscribeStore("comments", emit);
}

// ==========================================================================
// TRAVEL INQUIRIES (localStorage)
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
  const entry: DbTravelInquiry = {
    id: inquiryId,
    name,
    email,
    destination,
    travelers,
    travelWindow,
    inquiryType,
    message,
    userId: params.userId ? params.userId.slice(0, 128) : null,
    status: "new",
    createdAtMs: Date.now(),
  };

  const current = readLocalList<DbTravelInquiry>("inquiries");
  writeLocalList("inquiries", [entry, ...current]);
  return inquiryId;
}

export async function updateInquiryStatusInDb(
  inquiryId: string,
  status: "new" | "reviewed" | "archived"
): Promise<void> {
  if (!VALID_ID_REGEX.test(inquiryId)) return;
  const current = readLocalList<DbTravelInquiry>("inquiries");
  const next = current.map((row) => (row.id === inquiryId ? { ...row, status } : row));
  writeLocalList("inquiries", next);
}

// ==========================================================================
// SHOP ORDERS (localStorage)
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
  const entry: DbShopOrder = {
    id: orderId,
    userId: params.userId ? params.userId.slice(0, 128) : null,
    customerEmail: safeEmail,
    itemCount,
    totalInr,
    itemSummary,
    status: "pending",
    createdAtMs: Date.now(),
  };

  const current = readLocalList<DbShopOrder>("orders");
  writeLocalList("orders", [entry, ...current]);
  return orderId;
}

export async function updateOrderStatusInDb(
  orderId: string,
  status: "pending" | "completed" | "cancelled"
): Promise<void> {
  if (!VALID_ID_REGEX.test(orderId)) return;
  const current = readLocalList<DbShopOrder>("orders");
  const next = current.map((row) => (row.id === orderId ? { ...row, status } : row));
  writeLocalList("orders", next);
}

// ==========================================================================
// CONSOLE & ADMIN SUBSCRIPTIONS (localStorage)
// ==========================================================================

export function subscribeConsoleCollections(params: {
  userId: string;
  isAdmin: boolean;
  onInquiries: (rows: DbTravelInquiry[]) => void;
  onOrders: (rows: DbShopOrder[]) => void;
  onSubscribers: (rows: DbNewsletterSubscriber[]) => void;
  onComments: (rows: DbBlogComment[]) => void;
}): () => void {
  const emitInquiries = () => {
    const rows = readLocalList<DbTravelInquiry>("inquiries");
    params.onInquiries(params.isAdmin ? rows : rows.filter((r) => r.userId === params.userId));
  };
  const emitOrders = () => {
    const rows = readLocalList<DbShopOrder>("orders");
    params.onOrders(params.isAdmin ? rows : rows.filter((r) => r.userId === params.userId));
  };
  const emitSubscribers = () => {
    if (params.isAdmin) params.onSubscribers(readLocalList<DbNewsletterSubscriber>("subscribers"));
  };
  const emitComments = () => {
    if (params.isAdmin) params.onComments(readLocalList<DbBlogComment>("comments"));
  };

  emitInquiries();
  emitOrders();
  emitSubscribers();
  emitComments();

  const unsubs = [
    subscribeStore("inquiries", emitInquiries),
    subscribeStore("orders", emitOrders),
    ...(params.isAdmin
      ? [
          subscribeStore("subscribers", emitSubscribers),
          subscribeStore("comments", emitComments),
        ]
      : []),
  ];

  return () => {
    for (const unsub of unsubs) unsub();
  };
}

export function subscribeAdminPortalCollections(params: {
  onSubscribers: (rows: DbNewsletterSubscriber[]) => void;
  onInquiries: (rows: DbTravelInquiry[]) => void;
  onOrders: (rows: DbShopOrder[]) => void;
  onComments: (rows: DbBlogComment[]) => void;
  onSettled: () => void;
}): () => void {
  const emitSubscribers = () =>
    params.onSubscribers(readLocalList<DbNewsletterSubscriber>("subscribers"));
  const emitInquiries = () =>
    params.onInquiries(readLocalList<DbTravelInquiry>("inquiries"));
  const emitOrders = () => params.onOrders(readLocalList<DbShopOrder>("orders"));
  const emitComments = () => params.onComments(readLocalList<DbBlogComment>("comments"));

  emitSubscribers();
  emitInquiries();
  emitOrders();
  emitComments();
  params.onSettled();

  const unsubs = [
    subscribeStore("subscribers", emitSubscribers),
    subscribeStore("inquiries", emitInquiries),
    subscribeStore("orders", emitOrders),
    subscribeStore("comments", emitComments),
  ];

  return () => {
    for (const unsub of unsubs) unsub();
  };
}

export function subscribeAdminNewsletterSubscribers(params: {
  onData: (rows: DbNewsletterSubscriber[]) => void;
  onSettled: () => void;
}): () => void {
  const emit = () => params.onData(readLocalList<DbNewsletterSubscriber>("subscribers"));
  emit();
  params.onSettled();
  return subscribeStore("subscribers", emit);
}
