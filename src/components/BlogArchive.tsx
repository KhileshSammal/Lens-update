import React, { useState, useMemo, useEffect, useDeferredValue, useRef, memo } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUp,
  Search,
  Tag,
  Clock,
  ChevronRight,
  Calendar,
  CheckCircle2,
  ListOrdered,
  Lightbulb,
  AlertTriangle,
  Compass,
  Quote,
  DollarSign,
  MapPin,
  Sparkles,
  Send,
  MessageSquare,
  Bookmark,
  Trash2,
} from "lucide-react";
import { DETAILED_BLOG_POSTS, BlogPost, BlogSection as BlogArticleSection } from "../blogData";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { PremiumTravelResourcesSection } from "./PremiumTravelResourcesSection";
import { getTravelResourcesForPost, shouldShowTripResources } from "../data/travelResourcesData";
import { formatInlineText, renderFormattedPointers, splitInlinePointers } from "../utils/formatText";
import { routeToPath } from "../utils/routerSeo";
import { calculatePostReadingTime, isTravelItinerary } from "../utils/readingTime";
import {
  ALL_BLOG_TAGS,
  JOURNAL_BLOG_POSTS,
  JOURNAL_ITINERARY_POSTS,
  filterBlogArchivePosts,
  getBlogPostById,
  getRecommendedPostsForArticle,
} from "../utils/postIndex";
import { useAuth } from "../context/AuthContext";
import {
  DbBlogComment,
  deleteBlogCommentInDb,
  postBlogCommentInDb,
  subscribePostComments,
} from "../services/database";

interface BlogArchiveProps {
  onBackToHome: () => void;
  openBlogPostId?: string | null;
  onSelectBlogPost: (id: string | null) => void;
  onNavigate?: (view: any, targetHash?: string) => void;
}

interface UserComment {
  id: string;
  name: string;
  comment: string;
  date: string;
  postId: string;
}

// Precomputed format totals used by archive filter pills without scanning arrays per render
const TOTAL_ARCHIVE_COUNT = DETAILED_BLOG_POSTS.length;
const BLOG_POST_COUNT = JOURNAL_BLOG_POSTS.length;
const ITINERARY_COUNT = JOURNAL_ITINERARY_POSTS.length;

const SITE_BASE_URL = "https://lensandlattitude.in";

/**
 * Formats a human-readable post date (e.g. "Nov 13, 2026") to ISO-8601 (YYYY-MM-DD)
 * for Schema.org BlogPosting metadata.
 */
function formatPostIsoDate(dateStr?: string): string {
  if (!dateStr) return "2026-11-24";
  const parsed = new Date(`${dateStr} UTC`);
  if (Number.isNaN(parsed.getTime())) return "2026-11-24";
  return parsed.toISOString().slice(0, 10);
}

/**
 * Programmatically builds Schema.org JSON-LD markup (BlogPosting, BreadcrumbList, and optional FAQPage)
 * for an individual travel blog post to boost search engine rich results and visibility.
 */
export function buildTravelBlogPostJsonLd(
  post: BlogPost,
  wordCount: number,
  readingMinutes: number
): string {
  const canonicalPath = routeToPath("blog-archive", post.id);
  const canonicalUrl = `${SITE_BASE_URL}${canonicalPath}`;
  const publishedIso = formatPostIsoDate(post.date);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#blogposting`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#article-breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_BASE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Travel Journal", item: `${SITE_BASE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
        ],
      },
    },
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_BASE_URL}/blog#blog`,
      name: "Lens & Latitude Travel Journal",
    },
    headline: post.seoTitle || post.title,
    description: post.excerpt,
    image: [post.img],
    articleSection: post.tag,
    keywords: post.keywords && post.keywords.length > 0 ? post.keywords.join(", ") : post.tag,
    wordCount,
    timeRequired: `PT${Math.max(1, readingMinutes)}M`,
    datePublished: publishedIso,
    dateModified: publishedIso,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    author: {
      "@type": "Person",
      "@id": `${SITE_BASE_URL}/#author`,
      name: post.author || "Khilesh Sammal",
      url: `${SITE_BASE_URL}/bio`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_BASE_URL}/#organization`,
      name: "Lens & Latitude",
      url: `${SITE_BASE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_BASE_URL}/logo.png`,
        width: 1200,
        height: 386,
      },
    },
  };

  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

/**
 * BlogArchive Component:
 * Implements the Universal Blog Post Layout Blueprint & Archive Index:
 * 1. Hero & Meta (16:9 featured image, H1 title, author, date, read time)
 * 2. Introduction & Quick Summary (2-sentence hook, key highlights summary box)
 * 3. Table of Contents (Inline on mobile/tablet; Sticky Sidebar with Quick Facts on lg+ desktop)
 * 4. Core Body Modules (Short paragraphs, H2/H3s, Callout boxes, Visual anchors, Lists)
 * 5. Logistics & Stats Table (Budget, Duration, Best Months, Route, Gear)
 * 6. Author Bio & Reader Engagement (Closing question + Interactive Supabase comments)
 * 7. Recommended Reads (3 forward-chained posts computed via O(1) index lookup)
 */
export const BlogArchive = memo(
  ({ onBackToHome, openBlogPostId, onSelectBlogPost }: BlogArchiveProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const deferredSearchQuery = useDeferredValue(searchQuery);
    const [selectedTag, setSelectedTag] = useState("All");
    const [contentType, setContentType] = useState<"all" | "posts" | "itineraries">("all");

    const { user, isAdmin, isRouteSaved, toggleSaveRoute } = useAuth();

    // Reader comments state (synced live with Supabase + validated localStorage fallback)
    const [commentName, setCommentName] = useState("");
    const [commentText, setCommentText] = useState("");
    const [commentSubmitting, setCommentSubmitting] = useState(false);
    const [commentError, setCommentError] = useState<string | null>(null);
    const [commentSubmitted, setCommentSubmitted] = useState(false);
    const [dbComments, setDbComments] = useState<DbBlogComment[]>([]);
    const [commentsList, setCommentsList] = useState<UserComment[]>([]);

    useEffect(() => {
      try {
        const stored = localStorage.getItem("lens_latitude_blog_comments");
        if (!stored) return;
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) return;
        setCommentsList(
          parsed
            .filter(
              (c): c is UserComment =>
                Boolean(c) &&
                typeof c === "object" &&
                typeof c.id === "string" &&
                typeof c.name === "string" &&
                typeof c.comment === "string" &&
                typeof c.date === "string" &&
                typeof c.postId === "string"
            )
            .slice(0, 50)
        );
      } catch {
        // Ignore storage read errors
      }
    }, []);

    // O(1) lookup via precomputed post map
    const activePost = useMemo(() => getBlogPostById(openBlogPostId), [openBlogPostId]);

    // Prefill the author name field once when signed-in profile loads (without overriding manual edits)
    const hasPrefilledNameRef = useRef(false);
    useEffect(() => {
      if (user?.displayName && !hasPrefilledNameRef.current) {
        hasPrefilledNameRef.current = true;
        setCommentName((prev) => prev || user.displayName || "");
      }
    }, [user]);

    // Real-time Supabase subscription to published comments for activePost
    useEffect(() => {
      if (!activePost) {
        setDbComments([]);
        return;
      }
      const unsubscribe = subscribePostComments(
        activePost.id,
        (rows) => setDbComments(rows),
        (err) => console.warn("Supabase comments stream fallback active:", err)
      );
      return () => unsubscribe();
    }, [activePost]);

    // Scroll to top whenever the open article changes to ensure smooth reading flow
    useEffect(() => {
      if (openBlogPostId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setCommentSubmitted(false);
        setCommentError(null);
        setCommentText("");
      }
    }, [openBlogPostId]);

    // O(K log K) recommendation engine using precomputed tag buckets and post index map
    const recommendedPosts = useMemo(
      () => (activePost ? getRecommendedPostsForArticle(activePost, 3) : []),
      [activePost]
    );

    // Pre-indexed filtering with deferred search input for smooth desktop/mobile typing
    const filteredPosts = useMemo(
      () =>
        filterBlogArchivePosts({
          searchQuery: deferredSearchQuery,
          selectedTag,
          contentType,
        }),
      [deferredSearchQuery, selectedTag, contentType]
    );

    // Handle comment submit (writes to Supabase blog_comments with offline local fallback)
    const handleCommentSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!commentText.trim() || !activePost || commentSubmitting) return;

      setCommentSubmitting(true);
      setCommentError(null);

      try {
        await postBlogCommentInDb({
          postId: activePost.id,
          authorName: commentName.trim() || user?.displayName || "Fellow Explorer",
          authorUid: user?.emailVerified ? user.uid : null,
          comment: commentText.trim(),
        });
        setCommentSubmitted(true);
        setCommentText("");
      } catch (err: unknown) {
        console.error("Failed to post comment to Supabase:", err);
        const newComment: UserComment = {
          id: Date.now().toString(),
          name: commentName.trim() || "Fellow Explorer",
          comment: commentText.trim(),
          date: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          postId: activePost.id,
        };
        setCommentsList((prev) => {
          const updated = [newComment, ...prev].slice(0, 50);
          try {
            localStorage.setItem("lens_latitude_blog_comments", JSON.stringify(updated));
          } catch {
            // Ignore storage quota errors cleanly
          }
          return updated;
        });
        setCommentError("Saved locally; cloud sync will retry when online.");
        setCommentText("");
      } finally {
        setCommentSubmitting(false);
      }
    };

    const postComments = useMemo(() => {
      if (!activePost) return [];
      if (dbComments.length > 0) {
        return dbComments.map((c) => ({
          id: c.id,
          name: c.authorName,
          comment: c.comment,
          date: c.dateLabel,
          postId: c.postId,
          authorUid: c.authorUid,
          isFromDb: true,
        }));
      }
      return commentsList
        .filter((c) => c.postId === activePost.id)
        .map((c) => ({ ...c, authorUid: null as string | null, isFromDb: false }));
    }, [activePost, dbComments, commentsList]);

    const travelResources = useMemo(() => {
      if (!activePost) return null;
      return getTravelResourcesForPost(activePost.id, activePost.title, activePost.tag);
    }, [activePost]);

    const tableOfContentsItems = useMemo(() => {
      if (!activePost) return [];
      const items = [...(activePost.tableOfContents || [])];
      if (travelResources && !items.some((i) => i.id === "premium-resources")) {
        const logIdx = items.findIndex((i) => i.id === "logistics-stats");
        if (logIdx !== -1) {
          items.splice(logIdx + 1, 0, { id: "premium-resources", title: "Premium Travel Resources" });
        } else {
          items.push({ id: "premium-resources", title: "Premium Travel Resources" });
        }
      }
      return items;
    }, [activePost, travelResources]);

    const scrollToAnchor = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // ==========================================================================
    // ARTICLE DETAIL MODE (UNIVERSAL BLUEPRINT + STICKY DESKTOP READER SIDEBAR)
    // ==========================================================================
    if (activePost) {
      const activeReadingStats = calculatePostReadingTime(activePost);
      const activeMinutes = activePost.readingMinutes ?? activeReadingStats.minutes;
      const activeWordCount = activePost.wordCount ?? activeReadingStats.wordCount;
      const activeIsItinerary = isTravelItinerary(activePost);
      const routeSaved = isRouteSaved(`blog_${activePost.id}`);
      const postStructuredDataJson = buildTravelBlogPostJsonLd(
        activePost,
        activeWordCount,
        activeMinutes
      );

      return (
        <div className="min-h-screen bg-bg text-text-main pt-20 sm:pt-24 pb-32">
          <script
            id="blog-post-jsonld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: postStructuredDataJson }}
          />
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
            {/* Back Navigation Bar & Social Sharing */}
            <motion.div
              initial={{ y: -8 }}
              animate={{ y: 0 }}
              className="flex flex-wrap justify-between items-center gap-3 sm:gap-4 mb-6 sm:mb-8 pb-5 sm:pb-6 border-b border-white/10"
            >
              <button
                type="button"
                onClick={() => onSelectBlogPost(null)}
                className="min-h-[44px] inline-flex items-center gap-2 group text-zinc-400 hover:text-amber-400 font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to Journal
              </button>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    void toggleSaveRoute({
                      routeId: `blog_${activePost.id}`,
                      itemType: "blog",
                      title: activePost.title,
                      slug: activePost.id,
                      tag: activePost.tag,
                    })
                  }
                  aria-label={routeSaved ? "Remove dispatch from saved routes" : "Save dispatch"}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[10px] font-ui font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    routeSaved
                      ? "bg-amber-400 text-black border-amber-400"
                      : "border-zinc-700 hover:border-amber-400 text-zinc-300 hover:text-amber-400"
                  }`}
                >
                  <Bookmark size={12} className={routeSaved ? "fill-black" : ""} />
                  <span>{routeSaved ? "Saved" : "Save Dispatch"}</span>
                </button>
                <SocialShareButtons title={activePost.title} variant="minimal" />
              </div>
            </motion.div>

            {/* 1. HERO & META SECTION */}
            <header className="mb-8 sm:mb-10 text-left">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 border border-amber-400/20 text-amber-400 font-bold font-ui text-[10px] uppercase tracking-wider rounded-sm">
                  <Tag size={12} /> {activePost.tag}
                </span>
                <span className="text-zinc-500 font-ui text-xs">•</span>
                <span className="text-zinc-400 font-ui text-xs uppercase tracking-wider">
                  {activeIsItinerary ? "Travel Itinerary" : "Blog Post"}
                </span>
              </div>

              {/* Outcome-focused H1 Title */}
              <h1 className="text-[1.7rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-serif font-bold leading-[1.24] sm:leading-[1.16] tracking-[-0.018em] sm:tracking-[-0.02em] mb-5 sm:mb-6 text-text-main max-w-5xl">
                {activePost.title}
              </h1>

              {/* Author Name | Publication Date | Estimated Read Time */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-zinc-400 font-ui text-[11px] sm:text-xs font-semibold uppercase tracking-widest pb-4 border-b border-white/10">
                <span className="flex items-center gap-2 text-zinc-200">
                  <div className="w-6 h-6 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400 font-bold text-[10px]">
                    KS
                  </div>
                  <span>{activePost.author}</span>
                </span>
                <span className="hidden sm:inline text-zinc-700">|</span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-zinc-500" /> {activePost.date}
                </span>
                <span className="hidden sm:inline text-zinc-700">|</span>
                <span
                  className="flex items-center gap-1.5 text-amber-400"
                  aria-label={`Estimated reading time: ${activeMinutes} minutes (${activeWordCount.toLocaleString()} words)`}
                >
                  <Clock size={14} /> {activeMinutes} Min Read · {activeWordCount.toLocaleString()} words
                </span>
              </div>
            </header>

            {/* 16:9 Featured Cover Image */}
            <motion.div
              initial={{ scale: 0.99 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-zinc-950 border border-white/10 mb-12 shadow-2xl relative"
            >
              <img
                src={activePost.img}
                width={1600}
                height={900}
                alt={`Featured editorial cover photograph: ${activePost.title}`}
                title={`${activePost.title} — Lens & Latitude Travel Dispatch`}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Desktop Two-Column Editorial Layout: Optimal reading line width (8 cols) + Sticky Sidebar (4 cols) */}
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-14 items-start">
              {/* MAIN READING COLUMN */}
              <div className="lg:col-span-8 min-w-0">
                {/* 2. INTRODUCTION & QUICK SUMMARY */}
                <section className="mb-12 space-y-6">
                  <h2 className="text-[1.45rem] sm:text-3xl font-serif font-bold text-white leading-[1.28] sm:leading-[1.22] tracking-[-0.012em] flex items-center gap-3">
                    <span className="w-2.5 h-2.5 bg-amber-400 rounded-full inline-block shrink-0"></span>
                    {activePost.introSectionTitle}
                  </h2>

                  <p className="text-[1.03rem] sm:text-xl text-zinc-200 font-sans leading-[1.72] sm:leading-relaxed tracking-[0.003em] sm:tracking-[-0.005em]">
                    {formatInlineText(activePost.introHook)}
                  </p>

                  {/* Key Takeaways Summary Box */}
                  <div className="bg-gradient-to-br from-amber-400/[0.07] to-amber-500/[0.02] border border-amber-400/30 rounded-xl p-6 sm:p-8 relative overflow-hidden">
                    <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-amber-400/20">
                      <div className="flex items-center gap-2.5">
                        <Sparkles size={18} className="text-amber-400" />
                        <span className="font-ui font-bold text-xs uppercase tracking-widest text-amber-400">
                          Key Highlights &amp; Field Takeaways
                        </span>
                      </div>
                      <span className="text-[10px] font-ui uppercase font-semibold text-zinc-400 tracking-wider hidden sm:inline-block">
                        Quick Skim
                      </span>
                    </div>

                    <ul className="space-y-3.5">
                      {activePost.highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-zinc-200 text-[15.5px] sm:text-lg leading-[1.68] sm:leading-relaxed tracking-[0.003em] sm:tracking-normal">
                          <span className="mt-1 text-amber-400 flex-shrink-0">
                            <CheckCircle2 size={18} />
                          </span>
                          <span className="font-normal min-w-0 break-words">{formatInlineText(point)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* 3. INLINE TABLE OF CONTENTS (Mobile & Tablet only; lg+ uses Sticky Desktop Sidebar) */}
                {tableOfContentsItems.length > 0 && (
                  <nav
                    aria-label="Table of Contents"
                    className="lg:hidden mb-14 bg-zinc-950/80 border border-zinc-800 rounded-xl p-6 sm:p-7 shadow-lg"
                  >
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-zinc-800">
                      <ListOrdered size={18} className="text-amber-400" />
                      <h3 className="font-ui font-bold text-xs uppercase tracking-widest text-zinc-200">
                        Table of Contents &amp; Quick Navigation
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {tableOfContentsItems.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToAnchor(item.id)}
                          className="flex items-center gap-2.5 text-left text-sm text-zinc-400 hover:text-amber-400 hover:bg-zinc-900/60 p-2 rounded-md transition-all group cursor-pointer"
                        >
                          <span className="font-mono text-xs text-amber-400/70 font-semibold group-hover:text-amber-400">
                            {(idx + 1).toString().padStart(2, "0")}.
                          </span>
                          <span className="truncate">{item.title}</span>
                        </button>
                      ))}
                    </div>
                  </nav>
                )}

                {/* 4. CORE BODY MODULES */}
                <div className="blog-article-content text-zinc-300 leading-relaxed font-sans space-y-10">
                  {activePost.sections.map((section: BlogArticleSection, index: number) => {
                    switch (section.type) {
                      case "text":
                        return (
                          <div key={index} id={section.id} className="scroll-mt-24 space-y-3">
                            {section.title && (
                              <h2 className="text-[1.45rem] sm:text-3xl lg:text-4xl font-serif text-white font-bold leading-[1.28] sm:leading-[1.2] tracking-[-0.012em] sm:tracking-[-0.018em] mt-9 sm:mt-10 mb-2">
                                {section.title}
                              </h2>
                            )}
                            {section.subtitle && (
                              <h3 className="text-[1.02rem] sm:text-lg font-serif text-amber-300/90 font-medium italic leading-[1.4] tracking-[0.002em] mb-3">
                                {section.subtitle}
                              </h3>
                            )}
                            <p className="font-normal text-zinc-300 text-base sm:text-xl leading-[1.74] sm:leading-relaxed tracking-[0.004em] sm:tracking-[-0.006em]">
                              {formatInlineText(section.body)}
                            </p>
                          </div>
                        );

                      case "callout": {
                        const isWarning = section.calloutType === "warning";
                        const isGear = section.calloutType === "gear";
                        const isTip = section.calloutType === "tip";

                        return (
                          <div
                            key={index}
                            className={`my-8 p-6 rounded-xl border relative overflow-hidden ${
                              isWarning
                                ? "bg-rose-950/20 border-rose-500/40 text-rose-100"
                                : isGear
                                  ? "bg-cyan-950/20 border-cyan-500/40 text-cyan-100"
                                  : isTip
                                    ? "bg-amber-950/20 border-amber-500/40 text-amber-100"
                                    : "bg-zinc-900/60 border-zinc-700 text-zinc-100"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 mb-2.5">
                              {isWarning && <AlertTriangle size={18} className="text-rose-400" />}
                              {isGear && <Compass size={18} className="text-cyan-400" />}
                              {isTip && <Lightbulb size={18} className="text-amber-400" />}
                              {!isWarning && !isGear && !isTip && <Quote size={18} className="text-amber-400" />}

                              <span
                                className={`font-ui font-bold text-xs uppercase tracking-widest ${
                                  isWarning ? "text-rose-400" : isGear ? "text-cyan-400" : "text-amber-400"
                                }`}
                              >
                                {section.title || (isWarning ? "Local Warning" : isGear ? "Gear Specification" : "Pro Tip")}
                              </span>
                            </div>
                            <p className="font-sans text-[15.5px] sm:text-lg leading-[1.68] sm:leading-relaxed tracking-[0.003em] sm:tracking-normal text-zinc-200">
                              {formatInlineText(section.body)}
                            </p>
                          </div>
                        );
                      }

                      case "quote":
                        return (
                          <div key={index} className="border border-amber-400/25 px-5 sm:px-6 py-4 sm:py-5 my-8 bg-zinc-900/40 rounded-xl">
                            <p className="font-serif italic text-[1.125rem] sm:text-2xl text-amber-100 leading-[1.62] sm:leading-relaxed tracking-[0em] sm:tracking-[-0.008em]">
                              "{formatInlineText(section.body)}"
                            </p>
                          </div>
                        );

                      case "bullet-list":
                        return (
                          <div
                            key={index}
                            id={section.id}
                            className="scroll-mt-24 space-y-4 bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 sm:p-8"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                              {section.title && (
                                <h3 className="text-lg sm:text-xl font-bold font-serif text-white min-w-0">
                                  {section.title}
                                </h3>
                              )}
                              {section.badge && (
                                <span className="px-2.5 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-bold font-ui uppercase tracking-wider rounded whitespace-nowrap shrink-0">
                                  {section.badge}
                                </span>
                              )}
                            </div>
                            <ul className="space-y-3.5">
                              {section.items?.map((item, key) => (
                                <li key={key} className="flex items-start gap-3 text-zinc-300 text-[15px] sm:text-lg leading-relaxed min-w-0">
                                  <span className="mt-1 text-amber-400 flex-shrink-0">
                                    <CheckCircle2 size={16} />
                                  </span>
                                  <span className="font-normal min-w-0 break-words">{formatInlineText(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );

                      case "image":
                        return (
                          <figure key={index} className="my-10 space-y-3">
                            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 shadow-xl bg-zinc-950">
                              <img
                                src={section.imageUrl}
                                width={1600}
                                height={900}
                                alt={section.imageCaption || `Documentary photograph from ${activePost.title}`}
                                title={section.imageCaption || `${activePost.title} — Documentary Field Photograph`}
                                className="w-full h-full object-cover"
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            {section.imageCaption && (
                              <figcaption className="text-center font-serif italic text-xs sm:text-sm text-zinc-400">
                                {section.imageCaption}
                              </figcaption>
                            )}
                          </figure>
                        );

                      default:
                        return null;
                    }
                  })}
                </div>

                {/* 5. LOGISTICS & STATS TABLE */}
                {activePost.quickStats && (
                  <section id="logistics-stats" className="mt-16 scroll-mt-24">
                    <div className="flex items-center gap-2.5 mb-6">
                      <span className="w-2.5 h-2.5 bg-amber-400 rounded-full inline-block"></span>
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                        Logistics &amp; Critical Travel Stats
                      </h2>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
                      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-800/80">
                        <div className="divide-y divide-zinc-800/60">
                          <div className="p-5 sm:p-6 flex items-start gap-4 min-w-0">
                            <div className="p-2.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 rounded-lg shrink-0">
                              <DollarSign size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-bold font-ui uppercase tracking-widest text-zinc-400 block mb-1.5">
                                Estimated Budget
                              </span>
                              <div className="text-base sm:text-lg font-serif font-semibold text-white leading-relaxed break-words">
                                {renderFormattedPointers(activePost.quickStats.estimatedBudget, {
                                  listClassName: "space-y-1.5 text-sm sm:text-base",
                                  bulletClassName: "text-amber-400 shrink-0 select-none leading-relaxed",
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="p-5 sm:p-6 flex items-start gap-4 min-w-0">
                            <div className="p-2.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 rounded-lg shrink-0">
                              <Clock size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-bold font-ui uppercase tracking-widest text-zinc-400 block mb-1.5">
                                Ideal Duration
                              </span>
                              <div className="text-base sm:text-lg font-serif font-semibold text-white leading-relaxed break-words">
                                {renderFormattedPointers(activePost.quickStats.idealDuration, {
                                  listClassName: "space-y-1.5 text-sm sm:text-base",
                                  bulletClassName: "text-amber-400 shrink-0 select-none leading-relaxed",
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="p-5 sm:p-6 flex items-start gap-4 min-w-0">
                            <div className="p-2.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 rounded-lg shrink-0">
                              <Calendar size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-bold font-ui uppercase tracking-widest text-zinc-400 block mb-1.5">
                                Best Months to Visit
                              </span>
                              <div className="text-base sm:text-lg font-serif font-semibold text-white leading-relaxed break-words">
                                {renderFormattedPointers(activePost.quickStats.bestMonths, {
                                  listClassName: "space-y-1.5 text-sm sm:text-base",
                                  bulletClassName: "text-amber-400 shrink-0 select-none leading-relaxed",
                                })}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="divide-y divide-zinc-800/60">
                          <div className="p-5 sm:p-6 flex items-start gap-4 min-w-0">
                            <div className="p-2.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 rounded-lg shrink-0">
                              <MapPin size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-bold font-ui uppercase tracking-widest text-zinc-400 block mb-1.5">
                                Route &amp; Access
                              </span>
                              <div className="text-base sm:text-lg font-serif font-semibold text-white leading-relaxed break-words">
                                {renderFormattedPointers(activePost.quickStats.routeAccess, {
                                  listClassName: "space-y-1.5 text-sm sm:text-base",
                                  bulletClassName: "text-amber-400 shrink-0 select-none leading-relaxed",
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="p-5 sm:p-6 flex items-start gap-4 min-w-0">
                            <div className="p-2.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 rounded-lg shrink-0">
                              <Compass size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] font-bold font-ui uppercase tracking-widest text-zinc-400 block mb-1.5">
                                Key Gear Essentials
                              </span>
                              <div className="text-base sm:text-lg font-serif font-semibold text-white leading-relaxed break-words">
                                {renderFormattedPointers(activePost.quickStats.keyGear, {
                                  listClassName: "space-y-1.5 text-sm sm:text-base",
                                  bulletClassName: "text-amber-400 shrink-0 select-none leading-relaxed",
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* PREMIUM TRAVEL RESOURCES SECTION */}
                {travelResources && (
                  <PremiumTravelResourcesSection
                    resources={travelResources}
                    locationName={activePost.title}
                  />
                )}

                {/* CUSTOM ITINERARY PLANNER PROMO (Omitted on single-topic non-itinerary blogs) */}
                {shouldShowTripResources(activePost.id) && (
                  <TripCopyBanner destination={activePost.tag || activePost.title} />
                )}

                {/* RELATED SEARCH TOPICS & DISCOVERY KEYWORDS */}
                {activePost.keywords && activePost.keywords.length > 0 && (
                  <section aria-label="Related Search Topics" className="mt-10 pt-8 border-t border-white/10">
                    <span className="text-[10px] uppercase font-ui font-bold tracking-widest text-zinc-400 block mb-3">
                      Related Travel Searches &amp; Topics
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activePost.keywords.slice(0, 6).map((keyword) => (
                        <button
                          key={keyword}
                          type="button"
                          onClick={() => {
                            setSearchQuery(keyword);
                            setSelectedTag("All");
                            setContentType("all");
                            onSelectBlogPost(null);
                          }}
                          className="px-3 py-1.5 text-xs font-ui bg-zinc-900/70 hover:bg-amber-400/15 border border-zinc-800 hover:border-amber-400/40 text-zinc-300 hover:text-amber-300 rounded-sm transition-colors cursor-pointer"
                        >
                          {keyword}
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* 6. AUTHOR BIO & READER ENGAGEMENT */}
                <section className="mt-12 pt-10 border-t border-white/10">
                  <div className="p-6 sm:p-8 rounded-xl bg-zinc-950 border border-zinc-800/90 flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12 shadow-xl">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shrink-0 shadow-lg">
                      <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center text-amber-400 font-serif font-bold text-xl sm:text-2xl">
                        KS
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-serif font-bold text-white">{activePost.author}</h3>
                        <span className="px-2 py-0.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 font-ui text-[9px] uppercase tracking-wider font-bold rounded">
                          {activePost.authorRole || "Travel Photographer & Full-Stack Marketer"}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                        {activePost.authorBio ||
                          "Khilesh Sammal is a travel photographer and full-stack marketer who documents authentic travel guides, cultural heritage, and practical itineraries across Asia and beyond."}
                      </p>
                    </div>
                  </div>

                  {/* Reader Engagement Question & Comments */}
                  <div className="p-6 sm:p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-6">
                    <div className="flex items-start gap-3">
                      <MessageSquare size={22} className="text-amber-400 shrink-0 mt-1" />
                      <div>
                        <span className="text-[10px] uppercase font-bold font-ui tracking-widest text-amber-400 block mb-1">
                          Reader Engagement &amp; Discussion
                        </span>
                        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
                          {activePost.closingQuestion}
                        </h3>
                      </div>
                    </div>

                    <form onSubmit={handleCommentSubmit} className="space-y-4 pt-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          maxLength={80}
                          placeholder="Your Name (Optional)"
                          value={commentName}
                          onChange={(e) => setCommentName(e.target.value)}
                          className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <textarea
                        required
                        rows={3}
                        minLength={2}
                        maxLength={2000}
                        placeholder="Share your thoughts, experiences, or questions about this dispatch..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="submit"
                          disabled={commentSubmitting}
                          className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-black font-ui font-bold text-xs uppercase tracking-widest rounded-md transition-all cursor-pointer inline-flex items-center gap-2 disabled:opacity-50"
                        >
                          <Send size={14} /> {commentSubmitting ? "Posting..." : "Post Comment"}
                        </button>
                        {commentSubmitted && (
                          <span className="text-xs text-emerald-400 font-ui font-semibold flex items-center gap-1.5 animate-fade-in">
                            <CheckCircle2 size={14} /> Thank you! Your reflection is saved on this device.
                          </span>
                        )}
                        {commentError && (
                          <span className="text-xs text-amber-400 font-sans">{commentError}</span>
                        )}
                      </div>
                    </form>

                    {postComments.length > 0 && (
                      <div className="pt-6 border-t border-zinc-800/80 space-y-4">
                        <h4 className="text-xs uppercase tracking-widest font-ui font-bold text-zinc-400">
                          Reader Reflections ({postComments.length})
                        </h4>
                        <div className="space-y-3">
                          {postComments.map((c) => {
                            const canDelete =
                              c.isFromDb &&
                              (isAdmin || (user?.emailVerified && c.authorUid === user.uid));
                            return (
                              <div key={c.id} className="p-4 rounded-lg bg-zinc-950 border border-zinc-850 space-y-1">
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <span className="font-bold text-amber-400 font-ui">{c.name}</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-zinc-500 text-[11px]">{c.date}</span>
                                    {canDelete && (
                                      <button
                                        type="button"
                                        onClick={() => void deleteBlogCommentInDb(c.id)}
                                        aria-label="Delete comment"
                                        className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                                      >
                                        <Trash2 size={12} />
                                      </button>
                                    )}
                                  </div>
                                </div>
                                <p className="text-sm text-zinc-300 leading-relaxed font-sans">{c.comment}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </div>

              {/* STICKY DESKTOP SIDEBAR (Quick Trip Snapshot + Interactive Table of Contents) */}
              <aside
                aria-label="Article Navigation Sidebar"
                className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 space-y-6"
              >
                {activePost.quickStats && (
                  <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-6 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <span className="font-ui font-bold text-xs uppercase tracking-widest text-amber-400">
                        Trip At-a-Glance
                      </span>
                      <Compass size={15} className="text-amber-400" />
                    </div>
                    <dl className="space-y-3.5 text-sm">
                      {[
                        { label: "Budget", value: activePost.quickStats.estimatedBudget },
                        { label: "Duration", value: activePost.quickStats.idealDuration },
                        { label: "Best Time", value: activePost.quickStats.bestMonths },
                      ].map((row) => {
                        const isMulti = Boolean(splitInlinePointers(row.value));
                        return (
                          <div
                            key={row.label}
                            className={isMulti ? "space-y-1.5" : "flex justify-between gap-3"}
                          >
                            <dt className="text-zinc-400 font-ui text-xs uppercase tracking-wider shrink-0">
                              {row.label}
                            </dt>
                            <dd
                              className={
                                isMulti
                                  ? "text-white font-semibold leading-relaxed"
                                  : "text-white font-semibold text-right break-words"
                              }
                            >
                              {renderFormattedPointers(row.value, {
                                listClassName: "space-y-1 text-xs leading-relaxed",
                                bulletClassName: "text-amber-400 shrink-0 select-none leading-relaxed",
                              })}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                )}

                {tableOfContentsItems.length > 0 && (
                  <nav
                    aria-label="Desktop Table of Contents"
                    className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-6 shadow-xl"
                  >
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-zinc-800">
                      <ListOrdered size={16} className="text-amber-400" />
                      <h3 className="font-ui font-bold text-xs uppercase tracking-widest text-zinc-200">
                        In This Dispatch
                      </h3>
                    </div>
                    <ul className="space-y-1.5 max-h-[50vh] overflow-y-auto custom-scrollbar pr-1">
                      {tableOfContentsItems.map((item, idx) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => scrollToAnchor(item.id)}
                            className="w-full flex items-center gap-2.5 text-left text-xs text-zinc-400 hover:text-amber-400 hover:bg-zinc-900/70 px-2.5 py-2 rounded-md transition-all group cursor-pointer"
                          >
                            <span className="font-mono text-[11px] text-amber-400/70 font-semibold group-hover:text-amber-400 shrink-0">
                              {(idx + 1).toString().padStart(2, "0")}.
                            </span>
                            <span className="truncate">{item.title}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 mt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="inline-flex items-center gap-1.5 text-[11px] font-ui font-semibold uppercase tracking-wider text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <ArrowUp size={13} /> Back to Top
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectBlogPost(null)}
                        className="text-[11px] font-ui font-semibold uppercase tracking-wider text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        All Guides
                      </button>
                    </div>
                  </nav>
                )}
              </aside>
            </div>

            {/* ARTICLE FOOTER & SOCIAL SHARE */}
            <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
              <button
                type="button"
                onClick={() => onSelectBlogPost(null)}
                className="inline-flex items-center gap-2 border border-white/15 hover:border-amber-400 hover:text-amber-400 px-6 py-3 rounded-md text-xs font-bold font-ui uppercase tracking-widest transition-all cursor-pointer"
              >
                <ArrowLeft size={14} /> Back to Journal Grid
              </button>
              <SocialShareButtons title={activePost.title} />
            </div>

            {/* 7. RECOMMENDED READS SECTION (3 DYNAMICALLY CHAINED POSTS) */}
            {recommendedPosts.length > 0 && (
              <section id="recommended-reads-section" className="mt-16 pt-12 border-t border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 font-ui block mb-1">
                      Continue Exploring
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                      Recommended Reads
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-400 font-ui">
                    Curated stories in <span className="text-amber-400 font-semibold">{activePost.tag}</span> &amp; related dispatches
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {recommendedPosts.map((post) => {
                    const postHref = routeToPath("blog-archive", post.id);
                    const recStats = calculatePostReadingTime(post);
                    const recMinutes = post.readingMinutes ?? recStats.minutes;
                    const recWords = post.wordCount ?? recStats.wordCount;
                    return (
                      <motion.article
                        key={post.id}
                        id={`recommended-post-${post.id}`}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        onClick={() => onSelectBlogPost(post.id)}
                        className="group cursor-pointer bg-zinc-950/70 border border-zinc-800/90 rounded-lg p-5 hover:border-amber-400/50 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[16/10] overflow-hidden mb-4 rounded-md bg-zinc-900 border border-white/5 relative">
                            <img
                              src={post.img}
                              width={800}
                              height={500}
                              alt={`Cover photograph for article: ${post.title}`}
                              title={`${post.title} — ${recMinutes} Min Read (${recWords.toLocaleString()} words)`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-3 left-3">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-black/80 backdrop-blur-md border border-amber-400/30 text-amber-400 font-bold font-ui text-[9px] uppercase tracking-wider rounded">
                                <Tag size={10} /> {post.tag}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-ui uppercase tracking-wider mb-2">
                            <span
                              className="flex items-center gap-1"
                              title={`Estimated reading time: ${recMinutes} minutes (~${recWords.toLocaleString()} words)`}
                            >
                              <Clock size={11} className="text-amber-400" /> {recMinutes} Min Read
                            </span>
                            <span>•</span>
                            <span>{post.date}</span>
                          </div>

                          <h4 className="text-lg font-serif font-bold text-white group-hover:text-amber-400 transition-colors leading-snug line-clamp-2 mb-2">
                            <a
                              href={postHref}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onSelectBlogPost(post.id);
                              }}
                              className="focus:outline-none"
                            >
                              {post.title}
                            </a>
                          </h4>

                          <p className="text-xs text-zinc-400 font-sans leading-relaxed line-clamp-2 mb-4">
                            {post.excerpt}
                          </p>
                        </div>

                        <a
                          href={postHref}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onSelectBlogPost(post.id);
                          }}
                          title={`Read ${post.title}`}
                          className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-amber-400 font-ui font-semibold uppercase tracking-wider group-hover:text-amber-300"
                        >
                          <span>
                            Read {post.tag} Guide<span className="sr-only">: {post.title}</span>
                          </span>
                          <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                      </motion.article>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </div>
      );
    }

    // ==========================================================================
    // JOURNAL ARCHIVE GRID VIEW
    // ==========================================================================
    return (
      <div className="min-h-screen bg-bg text-text-main pt-24 pb-32">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          {/* Header Navigation & Title */}
          <div className="mb-12">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 group text-zinc-400 hover:text-amber-400 font-ui font-semibold text-xs uppercase tracking-widest mb-6 transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </button>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 font-ui block mb-2">
                  Field Notes &amp; Publications
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-text-main">
                  The Journal Archive
                </h1>
              </div>
              <p className="text-text-dim text-sm max-w-md font-sans leading-relaxed">
                In-depth travel strategies, visual essays, and technical packing logs from expeditions across the globe.
              </p>
            </div>
          </div>

          {/* Filter Controls: Search, Content Type & Topic Chips */}
          <div className="space-y-4 mb-12">
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations, visas, budgets, ferries, or keywords..."
                  className="w-full bg-card-bg border border-border-main rounded-md pl-10 pr-4 py-2.5 text-xs text-text-main placeholder-text-dim focus:outline-none focus:border-accent transition-colors font-sans"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by journal format">
                {[
                  { id: "all" as const, label: `All (${TOTAL_ARCHIVE_COUNT})` },
                  { id: "posts" as const, label: `Blog Posts (${BLOG_POST_COUNT})` },
                  { id: "itineraries" as const, label: `Travel Itineraries (${ITINERARY_COUNT})` },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContentType(item.id)}
                    className={`min-h-[44px] px-3.5 py-2 text-xs uppercase font-ui font-bold tracking-wider rounded-sm border transition-all cursor-pointer ${
                      contentType === item.id
                        ? "bg-accent text-black border-accent"
                        : "bg-card-bg border-border-main text-text-dim hover:text-text-main hover:border-accent/40"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {ALL_BLOG_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 text-xs uppercase font-ui font-semibold tracking-wider rounded-sm transition-all cursor-pointer ${
                    selectedTag === tag
                      ? "bg-amber-400 text-black font-bold shadow-sm"
                      : "bg-card-bg border border-border-main text-text-dim hover:text-text-main hover:border-accent/40"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Article Cards Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, idx) => {
                const postHref = routeToPath("blog-archive", post.id);
                const postStats = calculatePostReadingTime(post);
                const postMinutes = post.readingMinutes ?? postStats.minutes;
                const postWords = post.wordCount ?? postStats.wordCount;
                const isItinerary = isTravelItinerary(post);

                return (
                  <motion.article
                    key={post.id}
                    initial={{ y: 16 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.3) }}
                    onClick={() => onSelectBlogPost(post.id)}
                    className="group bg-card-bg border border-border-main rounded-sm overflow-hidden flex flex-col justify-between hover:border-accent transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-bg relative">
                        <img
                          src={post.img}
                          width={800}
                          height={500}
                          alt={`Journal ${isItinerary ? "itinerary" : "article"} cover for ${post.title}`}
                          title={`${post.title} — ${postMinutes} Min Read (${postWords.toLocaleString()} words)`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-border-main text-accent font-bold font-ui text-[9px] uppercase tracking-wider rounded-sm always-dark">
                            <Tag size={10} /> {post.tag}
                          </span>
                          <span className="inline-flex items-center px-2 py-1 bg-black/80 backdrop-blur-sm border border-white/15 text-zinc-200 font-bold font-ui text-[9px] uppercase tracking-wider rounded-sm always-dark">
                            {isItinerary ? "Itinerary" : "Article"}
                          </span>
                        </div>
                        <span
                          className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-amber-400/35 text-amber-400 font-bold font-ui text-[9px] uppercase tracking-wider rounded-sm always-dark"
                          title={`Estimated reading time: ${postMinutes} min (~${postWords.toLocaleString()} words)`}
                        >
                          <Clock size={10} /> {postMinutes} min
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-text-dim font-ui uppercase tracking-wider mb-3">
                          <span
                            className="flex items-center gap-1 font-semibold text-text-main"
                            aria-label={`Estimated reading time: ${postMinutes} minutes`}
                            title={`Estimated reading time: ${postMinutes} minutes (~${postWords.toLocaleString()} words)`}
                          >
                            <Clock size={12} className="text-accent" /> {postMinutes} Min Read
                          </span>
                          <span>•</span>
                          <span>{postWords.toLocaleString()} words</span>
                          <span>•</span>
                          <span>{post.date}</span>
                        </div>

                        <h2 className="text-xl font-serif font-bold text-text-main group-hover:text-accent transition-colors leading-snug mb-3">
                          <a
                            href={postHref}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onSelectBlogPost(post.id);
                            }}
                            className="focus:outline-none"
                          >
                            {post.title}
                          </a>
                        </h2>

                        <p className="text-text-dim text-xs font-sans leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <a
                      href={postHref}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSelectBlogPost(post.id);
                      }}
                      title={`Read ${post.title} (${postMinutes} Min Read)`}
                      className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-border-main text-xs text-accent font-ui font-semibold uppercase tracking-wider group-hover:underline"
                    >
                      <span>
                        Read {isItinerary ? "Itinerary" : `${post.tag} Guide`}
                        <span className="sr-only">: {post.title}</span>
                      </span>
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24 border border-dashed border-border-main rounded-lg">
              <p className="text-text-dim text-sm font-sans mb-4">
                No journal entries found matching "{searchQuery}" in {selectedTag}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTag("All");
                  setContentType("all");
                }}
                className="px-4 py-2 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs uppercase font-ui font-bold tracking-wider rounded-sm hover:bg-amber-400 hover:text-black transition-all cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
);

BlogArchive.displayName = "BlogArchive";
