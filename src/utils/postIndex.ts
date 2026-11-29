import { DETAILED_BLOG_POSTS, BlogPost } from "../blogData";
import { isTravelItinerary } from "./readingTime";
import { isFocusedUtilityPost } from "../data/travelResourcesData";

/**
 * Precomputed O(1) lookup maps and search indexes derived once at module load
 * from DETAILED_BLOG_POSTS. Eliminates repeated linear scans, sorting index lookups,
 * and per-keystroke string allocations across Header, BlogSection, BlogArchive, and SSR routing.
 */

const postById = new Map<string, BlogPost>();
const postIndexById = new Map<string, number>();
const rootSlugPostByLower = new Map<string, BlogPost>();
const searchHaystackById = new Map<string, string>();
const postsByTagLower = new Map<string, BlogPost[]>();
const uniqueTags: string[] = ["All"];
const seenTags = new Set<string>(["All"]);

const blogArticlePosts: BlogPost[] = [];
const itineraryGuidePosts: BlogPost[] = [];

for (let idx = 0; idx < DETAILED_BLOG_POSTS.length; idx += 1) {
  const post = DETAILED_BLOG_POSTS[idx];
  postById.set(post.id, post);
  postIndexById.set(post.id, idx);

  if (post.rootSlug) {
    rootSlugPostByLower.set(post.id.toLowerCase(), post);
  }

  // Partition into blog posts vs travel itineraries once at startup.
  if (isTravelItinerary(post)) {
    itineraryGuidePosts.push(post);
  } else {
    blogArticlePosts.push(post);
  }

  // Group posts by lowercased tag for O(1) category filtering and recommendations.
  const lowerTag = post.tag.toLowerCase();
  const tagBucket = postsByTagLower.get(lowerTag);
  if (tagBucket) {
    tagBucket.push(post);
  } else {
    postsByTagLower.set(lowerTag, [post]);
  }

  if (!seenTags.has(post.tag)) {
    seenTags.add(post.tag);
    uniqueTags.push(post.tag);
  }

  // Pre-build a normalized search string once so live search never allocates strings per keystroke.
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

  searchHaystackById.set(post.id, haystack);
}

export const BLOG_POST_BY_ID: ReadonlyMap<string, BlogPost> = postById;
export const BLOG_POST_INDEX_BY_ID: ReadonlyMap<string, number> = postIndexById;
export const ROOT_SLUG_POST_BY_LOWER: ReadonlyMap<string, BlogPost> = rootSlugPostByLower;
export const ALL_BLOG_TAGS: readonly string[] = uniqueTags;
export const JOURNAL_BLOG_POSTS: readonly BlogPost[] = blogArticlePosts;
export const JOURNAL_ITINERARY_POSTS: readonly BlogPost[] = itineraryGuidePosts;

/**
 * O(1) lookup for a blog post by its canonical ID.
 */
export function getBlogPostById(postId: string | null | undefined): BlogPost | null {
  if (!postId) return null;
  return postById.get(postId) ?? null;
}

/**
 * O(1) lookup for a root-level article slug (case-insensitive).
 */
export function getRootSlugPost(slug: string): BlogPost | null {
  if (!slug) return null;
  return rootSlugPostByLower.get(slug.toLowerCase()) ?? null;
}

export interface BlogFilterOptions {
  searchQuery: string;
  selectedTag: string;
  contentType: "all" | "posts" | "itineraries";
}

/**
 * Filters blog archive posts using pre-indexed tag buckets, pre-classified format lists,
 * and pre-normalized lowercase search haystacks.
 */
export function filterBlogArchivePosts({
  searchQuery,
  selectedTag,
  contentType,
}: BlogFilterOptions): BlogPost[] {
  // Choose the smallest candidate pool up front before inspecting text.
  let candidates: readonly BlogPost[];
  if (selectedTag !== "All") {
    candidates = postsByTagLower.get(selectedTag.toLowerCase()) ?? [];
  } else if (contentType === "itineraries") {
    candidates = itineraryGuidePosts;
  } else if (contentType === "posts") {
    candidates = blogArticlePosts;
  } else {
    candidates = DETAILED_BLOG_POSTS;
  }

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const queryTokens = trimmedQuery ? trimmedQuery.split(/\s+/).filter(Boolean) : [];
  const needsContentTypeCheck = selectedTag !== "All" && contentType !== "all";

  if (!needsContentTypeCheck && queryTokens.length === 0) {
    return candidates as BlogPost[];
  }

  const results: BlogPost[] = [];
  for (let i = 0; i < candidates.length; i += 1) {
    const post = candidates[i];

    if (needsContentTypeCheck) {
      const isItinerary = isTravelItinerary(post);
      if (contentType === "itineraries" ? !isItinerary : isItinerary) {
        continue;
      }
    }

    if (queryTokens.length > 0) {
      const haystack = searchHaystackById.get(post.id) ?? "";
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

/**
 * Computes forward-chained recommended posts in O(K log K + limit) time using precomputed
 * tag buckets and O(1) index lookups instead of O(N^2 log N) linear scans inside sort comparators.
 */
export function getRecommendedPostsForArticle(activePost: BlogPost, limit: number = 3): BlogPost[] {
  const totalPosts = DETAILED_BLOG_POSTS.length;
  const currentIndex = postIndexById.get(activePost.id) ?? -1;

  const sameTagCandidates = (postsByTagLower.get(activePost.tag.toLowerCase()) ?? []).filter(
    (candidate) => candidate.id !== activePost.id
  );

  // When reading a focused utility guide (insurance, money exchange, required forms, entry, SIM, ATM),
  // prioritize other essential utility planning guides over general destination food/sightseeing posts.
  const rankedPool = isFocusedUtilityPost(activePost.id)
    ? [
        ...DETAILED_BLOG_POSTS.filter(
          (candidate) => candidate.id !== activePost.id && isFocusedUtilityPost(candidate.id)
        ),
        ...sameTagCandidates.filter((candidate) => !isFocusedUtilityPost(candidate.id)),
      ]
    : sameTagCandidates;

  // Order candidates circularly ahead of the active post using O(1) index arithmetic.
  const forwardRankedSameTag =
    rankedPool.length > 1 && currentIndex !== -1
      ? [...rankedPool].sort((a, b) => {
          const aIsUtility = isFocusedUtilityPost(a.id) ? 0 : 1;
          const bIsUtility = isFocusedUtilityPost(b.id) ? 0 : 1;
          if (isFocusedUtilityPost(activePost.id) && aIsUtility !== bIsUtility) {
            return aIsUtility - bIsUtility;
          }
          const indexA = postIndexById.get(a.id) ?? 0;
          const indexB = postIndexById.get(b.id) ?? 0;
          const forwardDistA = (indexA - currentIndex + totalPosts) % totalPosts;
          const forwardDistB = (indexB - currentIndex + totalPosts) % totalPosts;
          return forwardDistA - forwardDistB;
        })
      : rankedPool;

  const recommendations: BlogPost[] = [];
  const selectedIds = new Set<string>([activePost.id]);

  for (let i = 0; i < forwardRankedSameTag.length && recommendations.length < limit; i += 1) {
    const candidate = forwardRankedSameTag[i];
    if (!selectedIds.has(candidate.id)) {
      recommendations.push(candidate);
      selectedIds.add(candidate.id);
    }
  }

  // Top up with cyclically adjacent dispatches when fewer than `limit` same-tag posts exist.
  if (recommendations.length < limit && currentIndex !== -1) {
    for (let offset = 1; offset < totalPosts && recommendations.length < limit; offset += 1) {
      const nextIndex = (currentIndex + offset) % totalPosts;
      const candidate = DETAILED_BLOG_POSTS[nextIndex];
      if (candidate && !selectedIds.has(candidate.id)) {
        recommendations.push(candidate);
        selectedIds.add(candidate.id);
      }
    }
  }

  return recommendations;
}
