import { memo, useState } from "react";
import { motion } from "motion/react";
import { Tag, Clock, ChevronRight, Map, BookOpen } from "lucide-react";
import { routeToPath } from "../utils/routerSeo";
import { calculatePostReadingTime, isTravelItinerary } from "../utils/readingTime";
import { JOURNAL_BLOG_SUMMARIES, JOURNAL_ITINERARY_SUMMARIES } from "../utils/postSummaryIndex";
import type { BlogPostSummary } from "../data/blogSummaries";

interface BlogSectionProps {
  onSelectPost: (id: string) => void;
}

type JournalFilter = "all" | "posts" | "itineraries";

// Precompute homepage preview slices once at module load to eliminate per-render array filtering.
const PREVIEW_BLOG_POSTS: readonly BlogPostSummary[] = JOURNAL_BLOG_SUMMARIES.slice(0, 4);
const PREVIEW_ITINERARIES: readonly BlogPostSummary[] = JOURNAL_ITINERARY_SUMMARIES.slice(0, 4);
const PREVIEW_FEATURED_MIX: readonly BlogPostSummary[] = [
  ...JOURNAL_BLOG_SUMMARIES.slice(0, 2),
  ...JOURNAL_ITINERARY_SUMMARIES.slice(0, 2),
];

const PREVIEW_BY_FILTER: Record<JournalFilter, readonly BlogPostSummary[]> = {
  all: PREVIEW_FEATURED_MIX,
  posts: PREVIEW_BLOG_POSTS,
  itineraries: PREVIEW_ITINERARIES,
};

const toIsoDateString = (dateStr?: string): string => {
  if (!dateStr) return "2026-11-13";
  const parsed = new Date(`${dateStr} UTC`);
  return Number.isNaN(parsed.getTime()) ? "2026-11-13" : parsed.toISOString().slice(0, 10);
};

/**
 * BlogSection Component:
 * Homepage showcase of The Travel Journal featuring precomputed blog/itinerary previews,
 * accessible tab filters, and balanced 2-column desktop card cadence.
 */
export const BlogSection = memo(({ onSelectPost }: BlogSectionProps) => {
  const [filter, setFilter] = useState<JournalFilter>("all");
  const visiblePosts = PREVIEW_BY_FILTER[filter];

  return (
    <section id="blog" className="py-12 md:py-32 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 md:mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 md:gap-6"
      >
        <div className="min-w-0">
          <h2 id="journal-heading" className="text-3xl md:text-4xl font-serif mb-2">
            The Travel Journal
          </h2>
          <p className="text-accent text-xs md:text-sm italic font-ui font-medium">
            Clear travel guides, packing notes, and day-by-day trip plans with reading times.
          </p>
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 mt-4 md:mt-5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Filter journal entries">
            {[
              { id: "all" as const, label: "Featured Mix" },
              { id: "posts" as const, label: "Blog Posts" },
              { id: "itineraries" as const, label: "Travel Itineraries" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] px-4 py-2 text-[11px] uppercase tracking-widest font-ui font-bold border transition-all cursor-pointer rounded-sm whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-accent text-black border-accent"
                      : "bg-card-bg text-text-dim border-border-main hover:border-accent/40 hover:text-text-main"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onSelectPost("archive-list");
          }}
          aria-label="Explore all travel guides and itineraries in the Journal Archive"
          title="Explore All Travel Guides & Itineraries in the Journal Archive"
          className="min-h-[44px] inline-flex items-center justify-center text-text-dim hover:text-accent font-ui font-bold text-xs uppercase tracking-widest border border-border-main hover:border-accent/40 px-5 py-2.5 transition-all w-full sm:w-fit cursor-pointer"
        >
          Explore All Travel Guides
        </a>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-14 xl:gap-16">
        {visiblePosts.map((post, idx) => {
          const postHref = routeToPath("blog-archive", post.id);
          const isoDate = toIsoDateString(post.date);
          const isItinerary = isTravelItinerary(post);
          const readingStats = calculatePostReadingTime(post);
          const readingMinutes = post.readingMinutes ?? readingStats.minutes;
          const wordCount = post.wordCount ?? readingStats.wordCount;
          const readLabel = post.read || readingStats.label;

          return (
            <motion.article
              key={`${filter}-${post.id}`}
              onClick={() => onSelectPost(post.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer focus:outline-none"
            >
              <div className="aspect-video overflow-hidden mb-5 rounded-sm bg-card-bg border border-border-main relative">
                <img
                  src={post.img}
                  width={1600}
                  height={900}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt={`Cover photograph for ${isItinerary ? "travel itinerary" : "journal article"}: ${post.title}`}
                  title={`${post.title} — ${readLabel} (${wordCount.toLocaleString()} words)`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-white/15 text-white font-ui font-bold text-[10px] uppercase tracking-wider rounded-sm always-dark">
                  {isItinerary ? <Map size={11} className="text-amber-400" /> : <BookOpen size={11} className="text-amber-400" />}
                  {isItinerary ? "Travel Itinerary" : "Blog Post"}
                </span>
                <span
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-amber-400/35 text-amber-400 font-ui font-bold text-[10px] uppercase tracking-wider rounded-sm always-dark"
                  title={`Estimated reading time: ${readingMinutes} ${readingMinutes === 1 ? "minute" : "minutes"} (${wordCount.toLocaleString()} words)`}
                >
                  <Clock size={11} />
                  {readingMinutes} min read
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-[10px] uppercase tracking-widest text-accent font-bold font-ui">
                <span className="flex items-center gap-1">
                  <Tag size={12} /> {post.tag}
                </span>
                <span className="w-1.5 h-1.5 bg-border-main rounded-full"></span>
                <span
                  className="text-text-dim font-medium flex items-center gap-1"
                  aria-label={`Estimated reading time: ${readingMinutes} minutes`}
                  title={`${readingMinutes} min read • ~${wordCount.toLocaleString()} words`}
                >
                  <Clock size={12} className="text-accent" /> {readLabel}
                </span>
                <span className="w-1.5 h-1.5 bg-border-main rounded-full"></span>
                <time dateTime={isoDate} className="text-text-dim font-normal">
                  {post.date}
                </time>
              </div>
              <h3
                id={`journal-post-${post.id}`}
                className="text-xl md:text-2xl font-serif mb-3 leading-tight transition-all group-hover:text-accent"
              >
                <a
                  href={postHref}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onSelectPost(post.id);
                  }}
                  title={post.title}
                  className="hover:underline focus:outline-none"
                >
                  {post.title}
                </a>
              </h3>
              <p className="text-text-dim text-sm leading-relaxed mb-4 line-clamp-3 font-sans">
                {post.excerpt}
              </p>
              <a
                href={postHref}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onSelectPost(post.id);
                }}
                aria-label={`Read ${isItinerary ? "travel itinerary" : post.tag + " guide"} (${readLabel}): ${post.title}`}
                title={`Read ${post.title} (${readLabel})`}
                className="min-h-[40px] text-[11px] sm:text-[10px] uppercase tracking-widest font-bold border-b-2 border-border-main pb-1 group-hover:text-accent group-hover:border-accent inline-flex items-center gap-2 font-ui transition-all"
              >
                Read {isItinerary ? "Itinerary" : `${post.tag} Guide`}
                <span className="sr-only">: {post.title}</span>
                <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
});

BlogSection.displayName = "BlogSection";
