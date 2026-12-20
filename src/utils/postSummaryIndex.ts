import { BLOG_POST_SUMMARIES, type BlogPostSummary } from "../data/blogSummaries";
import { isTravelItinerary } from "./readingTime";

const summaryById = new Map<string, BlogPostSummary>();
const rootSlugSummaryByLower = new Map<string, BlogPostSummary>();
const summaryHaystackById = new Map<string, string>();
const summariesByTagLower = new Map<string, BlogPostSummary[]>();

const blogArticleSummaries: BlogPostSummary[] = [];
const itineraryGuideSummaries: BlogPostSummary[] = [];

for (let idx = 0; idx < BLOG_POST_SUMMARIES.length; idx += 1) {
  const post = BLOG_POST_SUMMARIES[idx];
  summaryById.set(post.id, post);

  if (post.rootSlug) {
    rootSlugSummaryByLower.set(post.id.toLowerCase(), post);
  }

  if (isTravelItinerary(post)) {
    itineraryGuideSummaries.push(post);
  } else {
    blogArticleSummaries.push(post);
  }

  const lowerTag = post.tag.toLowerCase();
  const tagBucket = summariesByTagLower.get(lowerTag);
  if (tagBucket) {
    tagBucket.push(post);
  } else {
    summariesByTagLower.set(lowerTag, [post]);
  }

  const haystack = [
    post.title,
    post.excerpt,
    post.tag,
    post.introHook,
    post.quickStats?.routeAccess || "",
    ...(post.keywords || []),
  ]
    .join(" ")
    .toLowerCase();

  summaryHaystackById.set(post.id, haystack);
}

export const BLOG_SUMMARY_BY_ID: ReadonlyMap<string, BlogPostSummary> = summaryById;
export const ROOT_SLUG_SUMMARY_BY_LOWER: ReadonlyMap<string, BlogPostSummary> = rootSlugSummaryByLower;
export const JOURNAL_BLOG_SUMMARIES: readonly BlogPostSummary[] = blogArticleSummaries;
export const JOURNAL_ITINERARY_SUMMARIES: readonly BlogPostSummary[] = itineraryGuideSummaries;

export function getBlogSummaryById(postId: string | null | undefined): BlogPostSummary | null {
  if (!postId) return null;
  return summaryById.get(postId) ?? null;
}

export function getRootSlugSummary(slug: string): BlogPostSummary | null {
  if (!slug) return null;
  return rootSlugSummaryByLower.get(slug.toLowerCase()) ?? null;
}

export function filterBlogSummaryPosts({
  searchQuery,
  selectedTag,
  contentType,
}: {
  searchQuery: string;
  selectedTag: string;
  contentType: "all" | "posts" | "itineraries";
}): BlogPostSummary[] {
  let candidates: readonly BlogPostSummary[];
  if (selectedTag !== "All") {
    candidates = summariesByTagLower.get(selectedTag.toLowerCase()) ?? [];
  } else if (contentType === "itineraries") {
    candidates = itineraryGuideSummaries;
  } else if (contentType === "posts") {
    candidates = blogArticleSummaries;
  } else {
    candidates = BLOG_POST_SUMMARIES;
  }

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const queryTokens = trimmedQuery ? trimmedQuery.split(/\s+/).filter(Boolean) : [];
  const needsContentTypeCheck = selectedTag !== "All" && contentType !== "all";

  if (!needsContentTypeCheck && queryTokens.length === 0) {
    return candidates as BlogPostSummary[];
  }

  const results: BlogPostSummary[] = [];
  for (let i = 0; i < candidates.length; i += 1) {
    const post = candidates[i];

    if (needsContentTypeCheck) {
      const isItinerary = isTravelItinerary(post);
      if (contentType === "itineraries" ? !isItinerary : isItinerary) {
        continue;
      }
    }

    if (queryTokens.length > 0) {
      const haystack = summaryHaystackById.get(post.id) ?? "";
      let allTokensMatched = true;
      for (let t = 0; t < queryTokens.length; t += 1) {
        if (!haystack.includes(queryTokens[t])) {
          allTokensMatched = false;
          break;
        }
      }
      if (!allTokensMatched) continue;
    }

    results.push(post);
  }

  return results;
}
