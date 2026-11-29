import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Generates a collision-resistant Firestore document ID with a readable prefix
 * (for example: "sub_m1abc_x9k2p" or "ord_m1abc_z4q8w").
 */
function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}_${rand}`.slice(0, 128);
}

/**
 * Sanitizes article slugs so document queries stay safe and within Firestore field limits.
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
 * Safely converts a Firestore Timestamp (or fallback value) into epoch milliseconds.
 * Used across real-time listeners so optimistic local writes have a valid timestamp.
 */
export function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (val && typeof (val as { toMillis?: () => number }).toMillis === "function") {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

// ==========================================================================
// NEWSLETTER SUBSCRIBERS
// ==========================================================================

/**
 * Validates and saves a new newsletter subscriber record into Firestore.
 */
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
    await setDoc(doc(db, "newsletter_subscribers", subscriberId), {
      email,
      source,
      status: "active",
      subscribedAt: serverTimestamp(),
    });
    return email;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Toggles a subscriber's status between "active" and "unsubscribed" (admin action).
 */
export async function updateNewsletterSubscriberStatusInDb(
  subscriberId: string,
  status: "active" | "unsubscribed"
): Promise<void> {
  if (!VALID_ID_REGEX.test(subscriberId)) return;
  const path = `newsletter_subscribers/${subscriberId}`;
  try {
    await updateDoc(doc(db, "newsletter_subscribers", subscriberId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Permanently removes a subscriber document from Firestore (admin action).
 */
export async function deleteNewsletterSubscriberInDb(subscriberId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(subscriberId)) return;
  const path = `newsletter_subscribers/${subscriberId}`;
  try {
    await deleteDoc(doc(db, "newsletter_subscribers", subscriberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ==========================================================================
// BLOG COMMENTS
// ==========================================================================

/**
 * Saves a validated reader comment on a blog article in Firestore.
 */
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
    await setDoc(doc(db, "blog_comments", commentId), {
      postId,
      authorName,
      authorUid: params.authorUid ? params.authorUid.slice(0, 128) : null,
      comment,
      status: "published",
      createdAt: serverTimestamp(),
    });
    return commentId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Updates comment visibility ("published" or "hidden") for moderation.
 */
export async function updateBlogCommentStatusInDb(
  commentId: string,
  status: "published" | "hidden"
): Promise<void> {
  if (!VALID_ID_REGEX.test(commentId)) return;
  const path = `blog_comments/${commentId}`;
  try {
    await updateDoc(doc(db, "blog_comments", commentId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Deletes a blog comment document from Firestore (admin action).
 */
export async function deleteBlogCommentInDb(commentId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(commentId)) return;
  const path = `blog_comments/${commentId}`;
  try {
    await deleteDoc(doc(db, "blog_comments", commentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Opens a real-time Firestore subscription for published comments belonging to `postId`.
 * Returns an unsubscribe function to clean up the listener when leaving the article.
 */
export function subscribePostComments(
  postId: string,
  onData: (comments: DbBlogComment[]) => void,
  onErr?: (err: unknown) => void
): () => void {
  const safePostId = sanitizePostId(postId);
  const path = "blog_comments";
  const q = query(
    collection(db, path),
    where("postId", "==", safePostId),
    where("status", "==", "published")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const rows: DbBlogComment[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ms = toMillis(data.createdAt);
        return {
          id: d.id,
          postId: String(data.postId || safePostId),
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
      // Sort newest comments first in memory so no composite Firestore index is required
      rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(rows);
    },
    (error) => {
      if (onErr) {
        onErr(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

// ==========================================================================
// TRAVEL INQUIRIES
// ==========================================================================

/**
 * Validates and submits a custom travel planning or collaboration inquiry to Firestore.
 */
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

  try {
    await setDoc(doc(db, "travel_inquiries", inquiryId), {
      name,
      email,
      destination,
      travelers,
      travelWindow,
      inquiryType,
      message,
      userId: params.userId ? params.userId.slice(0, 128) : null,
      status: "new",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Updates a travel inquiry status ("new", "reviewed", or "archived") in the Admin Portal.
 */
export async function updateInquiryStatusInDb(
  inquiryId: string,
  status: "new" | "reviewed" | "archived"
): Promise<void> {
  if (!VALID_ID_REGEX.test(inquiryId)) return;
  const path = `travel_inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, "travel_inquiries", inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ==========================================================================
// SHOP ORDERS
// ==========================================================================

/**
 * Records a validated shop order summary in Firestore when checkout begins.
 */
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

  try {
    await setDoc(doc(db, "shop_orders", orderId), {
      userId: params.userId ? params.userId.slice(0, 128) : null,
      customerEmail: safeEmail,
      itemCount,
      totalInr,
      itemSummary,
      status: "pending",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Updates an order's fulfillment status ("pending", "completed", or "cancelled").
 */
export async function updateOrderStatusInDb(
  orderId: string,
  status: "pending" | "completed" | "cancelled"
): Promise<void> {
  if (!VALID_ID_REGEX.test(orderId)) return;
  const path = `shop_orders/${orderId}`;
  try {
    await updateDoc(doc(db, "shop_orders", orderId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
