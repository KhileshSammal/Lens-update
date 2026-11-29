export const WORDS_PER_MINUTE = 200;

export interface ReadingTimeStats {
  minutes: number;
  wordCount: number;
  label: string;
  shortLabel: string;
  isoDuration: string;
}

export interface ReadingTimeSectionInput {
  title?: string;
  subtitle?: string;
  badge?: string;
  body?: string;
  items?: string[];
  imageCaption?: string;
}

export interface ReadingTimePostInput {
  id?: string;
  title?: string;
  tag?: string;
  excerpt?: string;
  introSectionTitle?: string;
  introHook?: string;
  highlights?: string[];
  tableOfContents?: Array<{ title?: string }>;
  sections?: ReadingTimeSectionInput[];
  quickStats?: object;
  closingQuestion?: string;
  readingMinutes?: number;
  wordCount?: number;
}

// Single-pass token pattern matching words containing at least one alphanumeric/Latin-Extended character.
const ALPHANUMERIC_WORD_REGEX = /\S*[a-zA-Z0-9\u00C0-\u024F]\S*/g;
const MARKDOWN_LINK_REGEX = /\[([^\]]+)\]\([^)]+\)/g;
const URL_STRIP_REGEX = /https?:\/\/\S+/g;
const MARKDOWN_SYNTAX_REGEX = /[*_`#>|~]/g;

// WeakMap caches keyed by post object reference to avoid recomputing word counts or classifications on re-renders.
const postReadingStatsCache = new WeakMap<ReadingTimePostInput, ReadingTimeStats>();
const itineraryClassificationCache = new WeakMap<object, boolean>();

/**
 * Counts readable words while normalizing Markdown links (`[label](url)` -> `label`)
 * and stripping stray URLs and Markdown formatting symbols without allocating split arrays.
 */
export function countWords(text: string): number {
  if (!text) return 0;

  const normalized = text
    .replace(MARKDOWN_LINK_REGEX, "$1")
    .replace(URL_STRIP_REGEX, " ")
    .replace(MARKDOWN_SYNTAX_REGEX, " ");

  ALPHANUMERIC_WORD_REGEX.lastIndex = 0;
  let totalWords = 0;
  while (ALPHANUMERIC_WORD_REGEX.exec(normalized) !== null) {
    totalWords += 1;
  }
  return totalWords;
}

/**
 * Calculates estimated reading time (in minutes) from arbitrary text chunks.
 */
export function calculateReadingTimeFromTexts(
  parts: Array<string | undefined | null>,
  wordsPerMinute: number = WORDS_PER_MINUTE
): ReadingTimeStats {
  let wordCount = 0;

  // Accumulate word counts per chunk directly instead of allocating a large joined string.
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (part && part.trim().length > 0) {
      wordCount += countWords(part);
    }
  }

  const clampedWpm = Math.max(100, wordsPerMinute);
  const minutes = Math.max(1, Math.ceil(wordCount / clampedWpm));

  return {
    minutes,
    wordCount,
    label: `${minutes} Min Read`,
    shortLabel: `${minutes} min`,
    isoDuration: `PT${minutes}M`,
  };
}

/**
 * Calculates and caches estimated reading time for a Journal blog post or travel itinerary
 * using all textual fields (title, summary, highlights, sections, quick stats, closing prompt).
 */
export function calculatePostReadingTime(post: ReadingTimePostInput): ReadingTimeStats {
  const cached = postReadingStatsCache.get(post);
  if (cached) {
    return cached;
  }

  // Reuse precalculated values stored on enriched post objects when available.
  if (typeof post.readingMinutes === "number" && typeof post.wordCount === "number") {
    const precomputedStats: ReadingTimeStats = {
      minutes: post.readingMinutes,
      wordCount: post.wordCount,
      label: `${post.readingMinutes} Min Read`,
      shortLabel: `${post.readingMinutes} min`,
      isoDuration: `PT${post.readingMinutes}M`,
    };
    postReadingStatsCache.set(post, precomputedStats);
    return precomputedStats;
  }

  const textChunks: Array<string | undefined> = [
    post.title,
    post.excerpt,
    post.introSectionTitle,
    post.introHook,
    post.closingQuestion,
  ];

  if (post.highlights?.length) {
    textChunks.push(...post.highlights);
  }

  if (post.tableOfContents?.length) {
    for (const tocItem of post.tableOfContents) {
      textChunks.push(tocItem.title);
    }
  }

  if (post.sections?.length) {
    for (const section of post.sections) {
      textChunks.push(section.title, section.subtitle, section.badge, section.body, section.imageCaption);
      if (section.items?.length) {
        textChunks.push(...section.items);
      }
    }
  }

  if (post.quickStats) {
    for (const value of Object.values(post.quickStats)) {
      if (typeof value === "string") {
        textChunks.push(value);
      }
    }
  }

  const computedStats = calculateReadingTimeFromTexts(textChunks);
  postReadingStatsCache.set(post, computedStats);
  return computedStats;
}

/**
 * Identifies whether a Journal entry is a structured travel itinerary vs a general blog post.
 * Results are cached per post reference to avoid repeated regex/string work in tight render loops.
 */
export function isTravelItinerary(post: { id?: string; tag?: string; title?: string }): boolean {
  const cached = itineraryClassificationCache.get(post);
  if (cached !== undefined) {
    return cached;
  }

  const normalizedTag = (post.tag || "").toLowerCase();
  const normalizedTitle = (post.title || "").toLowerCase();
  const normalizedId = (post.id || "").toLowerCase();

  const isItinerary =
    normalizedTag === "itineraries" ||
    normalizedTag === "expeditions" ||
    normalizedTitle.includes("itinerary") ||
    normalizedId.includes("itinerary") ||
    /\b\d+-day\b/.test(normalizedTitle);

  itineraryClassificationCache.set(post, isItinerary);
  return isItinerary;
}
