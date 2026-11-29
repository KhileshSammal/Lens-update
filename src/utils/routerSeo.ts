import { DETAILED_BLOG_POSTS } from "../blogData";
import { getBlogPostById, getRootSlugPost } from "./postIndex";
import { calculatePostReadingTime } from "./readingTime";

export type AppView =
  | "home"
  | "blog-archive"
  | "shop"
  | "checkout"
  | "contact"
  | "privacy-policy"
  | "terms-of-use"
  | "disclaimer"
  | "shipping-policy"
  | "return-policy"
  | "thailand-diaries"
  | "malaysia-expedition"
  | "amritsar-expedition"
  | "kerala-expedition"
  | "patal-bhuvaneshwar-expedition"
  | "rishikesh-expedition"
  | "goa-expedition"
  | "vietnam-expedition"
  | "mulki-expedition"
  | "andaman-expedition"
  | "philippines-expedition"
  | "nepal-expedition"
  | "portfolio"
  | "destinations"
  | "bio"
  | "admin-portal"
  | "admin-newsletter";

export interface RouteState {
  view: AppView;
  activeBlogPostId: string | null;
  targetHash?: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  canonicalPath: string;
  ogImage: string;
  ogType: "website" | "article" | "profile";
  robots: string;
  schemaData: any;
  heading: string;
  summary: string;
  keywords?: string[];
  articleMeta?: {
    publishedTime: string;
    modifiedTime: string;
    section: string;
    author: string;
  };
}

const DOMAIN = "https://lensandlattitude.in";

// Pre-indexed Sets for fast O(1) destination grouping during SSR HTML generation
const INDIA_EXPEDITION_KEYS = new Set<string>([
  "amritsar-expedition",
  "kerala-expedition",
  "patal-bhuvaneshwar-expedition",
  "rishikesh-expedition",
  "goa-expedition",
  "mulki-expedition",
  "andaman-expedition",
]);
const ASIA_EXPEDITION_KEYS = new Set<string>([
  "thailand-diaries",
  "malaysia-expedition",
  "vietnam-expedition",
  "philippines-expedition",
  "nepal-expedition",
]);
const BRAND_SUFFIX = " | Lens & Latitude";
const SITE_TODAY_ISO = "2026-11-24";
const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const NOINDEX_ROBOTS = "noindex, nofollow";

const SOCIAL_PROFILES = [
  "https://www.instagram.com/mr.khilesh__",
  "https://www.youtube.com/c/KhileshSammalVlogs2125"
];

const HOME_FAQS = [
  {
    q: "What is Lens & Latitude about?",
    a: "Lens & Latitude is a travel and photo site by Khilesh Sammal. We share real trip logs, honest costs, and step-by-step route plans across India and Southeast Asia. Every story focuses on slow travel, local food, clear tips, and natural street photos from real roads."
  },
  {
    q: "Personally visited destinations?",
    a: "Yes. Khilesh Sammal has visited every city, trail, cave, and beach shown on Lens & Latitude in person. Each route map, bus fare, hotel note, and photo comes straight from first-hand road time. You get true ground notes rather than copied facts or stock trips."
  },
  {
    q: "Self-funded or sponsored?",
    a: "Yes, almost all trips on Lens & Latitude are self-paid from personal work savings. When a hotel, brand, or board hosts part of a trip, that post states it clearly at the top. Honest trip notes, real flaws, and fair prices always stay independent."
  },
  {
    q: "Photography gear?",
    a: "Khilesh Sammal shoots every trip photo and short clip on an iPhone 16 Pro and iPhone 16. No heavy DSLR body or extra lens kit goes in the pack. Using just a pocket phone proves that strong light, framing, and timing beat bulky gear on long roads."
  },
  {
    q: "Do you edit your photos?",
    a: "Yes, each travel photo gets light color and tone edits for clean contrast while staying true to life. We adjust sky warmth, shadow depth, and street skin tones using custom Lightroom presets. Skies, buildings, or crowds are never faked with heavy swaps or AI fills."
  },
  {
    q: "Suitable for beginners?",
    a: "Yes, every route plan is built in plain steps for first-time solo travellers and weekend riders. You will find train times, shared cab fares, visa steps, and daily cash totals in Indian rupees. Simple tips help new travellers skip common traps and travel on a smart budget."
  },
  {
    q: "Frequency of updates?",
    a: "New trip notes, photo sets, and gear guides go live right after each real road trip ends. Rather than rush weekly posts, Khilesh takes time to check train links, hotel stays, and rupee budgets after returning home. Expect fresh field guides each travel season."
  },
  {
    q: "Usage with credit?",
    a: "All travel photos, route texts, and film presets on Lens & Latitude are protected under full copyright. Blogs or students may share one small web photo with a clear backlink and credit to Khilesh Sammal. Print runs, ads, or paid brand campaigns require signed email rights first."
  },
  {
    q: "Affiliate commissions?",
    a: "Yes, some gear links and booking links on the site are affiliate links that pay a small fee when used. That share helps pay server costs and costs you zero extra rupees at checkout. Only gear carried on real trips and trusted bags ever make this list."
  },
  {
    q: "Collaboration requests?",
    a: "Yes, Lens & Latitude welcomes tourism boards, boutique stays, outdoor brands, and camera makers for real story work. Partners can write to khileshsammal.business@gmail.com or open the Contact page to plan a trip campaign. Every joint project keeps honest storytelling and clear reader value at its core."
  }
];

/**
 * Formats <title> to stay within Bing Webmaster Tools & Google Search Console optimal length (30–64 chars).
 */
function formatSeoTitle(rawTitle: string): string {
  const clean = rawTitle.trim();
  if (clean.length <= 64) return clean;

  if (clean.endsWith(BRAND_SUFFIX)) {
    let core = clean.slice(0, clean.length - BRAND_SUFFIX.length).trim();
    const maxCore = 64 - BRAND_SUFFIX.length; // 47 chars max -> 64 total
    if (core.length <= maxCore) return `${core}${BRAND_SUFFIX}`;

    // 1. Prefer complete concise rewrites of common long qualifiers
    core = core
      .replace(/\s+for\s+Indian\s+Travellers$/i, " for Indians")
      .replace(/\s+for\s+First-Time\s+Visitors$/i, "")
      .replace(/\s+Without\s+Missing\s+a\s+Connection$/i, "")
      .replace(/\s+for\s+a\s+Slower\s+Island\s+Trip$/i, "");
    if (core.length <= maxCore) return `${core}${BRAND_SUFFIX}`;

    // 2. If subtitle follows ": ", use the main subject cleanly when >= 18 chars
    const colonIdx = core.indexOf(":");
    if (colonIdx >= 18 && colonIdx <= maxCore) {
      const preColon = core.slice(0, colonIdx).trim();
      if (preColon.length >= 18 && preColon.length <= maxCore) {
        return `${preColon}${BRAND_SUFFIX}`;
      }
    }

    // 3. Otherwise trim cleanly on word boundaries without leaving prepositions or colons
    const trimmed = core.slice(0, maxCore - 1);
    const lastSpace = trimmed.lastIndexOf(" ");
    let safeCore = (lastSpace > 20 ? trimmed.slice(0, lastSpace) : trimmed)
      .trim()
      .replace(/[:\-–—,&]+$/, "")
      .trim();
    safeCore = safeCore
      .replace(/\b(?:to|for|of|in|the|and|a|an|with|by|on|from|your|no|how)\s*$/i, "")
      .trim()
      .replace(/[:\-–—,&]+$/, "")
      .trim();
    return `${safeCore}${BRAND_SUFFIX}`;
  }

  const trimmed = clean.slice(0, 62);
  const lastSpace = trimmed.lastIndexOf(" ");
  return (lastSpace > 25 ? trimmed.slice(0, lastSpace) : trimmed).trim();
}

/**
 * Formats <meta name="description"> to stay within Bing & Google ideal range (120–160 chars).
 */
function formatSeoDescription(rawDesc: string, minPadSuffix = " Read routes, field notes & travel logistics on Lens & Latitude."): string {
  let desc = rawDesc.replace(/\s+/g, " ").trim();
  if (desc.length < 110) {
    desc = `${desc.replace(/\.$/, "")}.${minPadSuffix}`;
  }
  if (desc.length <= 160) return desc;

  const slice = desc.slice(0, 157);
  const lastPeriod = slice.lastIndexOf(". ");
  if (lastPeriod >= 120) {
    return slice.slice(0, lastPeriod + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > 120 ? slice.slice(0, lastSpace) : slice).replace(/[,;:\-–—]+$/, "").trim()}...`;
}

/**
 * Converts human-readable blog dates (e.g. "May 23, 2026") to strict W3C ISO-8601 (YYYY-MM-DD),
 * clamping any future placeholder dates to SITE_TODAY_ISO so Google & Bing don't flag future timestamps.
 */
function toIsoSeoDates(dateStr?: string): { published: string; modified: string } {
  if (!dateStr) {
    return { published: SITE_TODAY_ISO, modified: SITE_TODAY_ISO };
  }
  const parsed = new Date(`${dateStr} UTC`);
  if (Number.isNaN(parsed.getTime())) {
    return { published: SITE_TODAY_ISO, modified: SITE_TODAY_ISO };
  }
  const iso = parsed.toISOString().slice(0, 10);
  const safePublished = iso > SITE_TODAY_ISO ? SITE_TODAY_ISO : iso;
  return {
    published: safePublished,
    modified: SITE_TODAY_ISO
  };
}

export const DESTINATION_SLUGS: Record<string, AppView> = {
  "thailand": "thailand-diaries",
  "thailand-diaries": "thailand-diaries",
  "phuket": "thailand-diaries",
  "malaysia": "malaysia-expedition",
  "malaysia-expedition": "malaysia-expedition",
  "amritsar": "amritsar-expedition",
  "amritsar-expedition": "amritsar-expedition",
  "kerala": "kerala-expedition",
  "kerala-expedition": "kerala-expedition",
  "patal-bhuvaneshwar": "patal-bhuvaneshwar-expedition",
  "patal-bhuvaneshwar-expedition": "patal-bhuvaneshwar-expedition",
  "patal-bhuvneswar": "patal-bhuvaneshwar-expedition",
  "rishikesh": "rishikesh-expedition",
  "rishikesh-expedition": "rishikesh-expedition",
  "goa": "goa-expedition",
  "goa-expedition": "goa-expedition",
  "vietnam": "vietnam-expedition",
  "vietnam-expedition": "vietnam-expedition",
  "mulki": "mulki-expedition",
  "mulki-expedition": "mulki-expedition",
  "andaman": "andaman-expedition",
  "andaman-expedition": "andaman-expedition",
  "philippines": "philippines-expedition",
  "philippines-expedition": "philippines-expedition",
  "nepal": "nepal-expedition",
  "nepal-expedition": "nepal-expedition",
};

export const REVERSE_DESTINATION_SLUGS: Record<AppView, string> = {
  "home": "",
  "blog-archive": "blog",
  "shop": "shop",
  "checkout": "checkout",
  "contact": "contact",
  "privacy-policy": "privacy-policy",
  "terms-of-use": "terms-of-use",
  "disclaimer": "disclaimer",
  "shipping-policy": "shipping-policy",
  "return-policy": "return-policy",
  "bio": "bio",
  "portfolio": "portfolio",
  "destinations": "destinations",
  "thailand-diaries": "destination/thailand",
  "malaysia-expedition": "destination/malaysia",
  "amritsar-expedition": "destination/amritsar",
  "kerala-expedition": "destination/kerala",
  "patal-bhuvaneshwar-expedition": "destination/patal-bhuvaneshwar",
  "rishikesh-expedition": "destination/rishikesh",
  "goa-expedition": "destination/goa",
  "vietnam-expedition": "destination/vietnam",
  "mulki-expedition": "destination/mulki",
  "andaman-expedition": "destination/andaman",
  "philippines-expedition": "destination/philippines",
  "nepal-expedition": "destination/nepal",
  "admin-portal": "admin",
  "admin-newsletter": "admin/newsletter",
};

export const DESTINATION_SEO_DATA: Record<string, { title: string; heading: string; description: string; image: string; keywords: string[] }> = {
  "thailand-diaries": {
    title: "Thailand Diaries — Phuket & Island Guide | Lens & Latitude",
    heading: "Thailand Diaries — Phuket & SE Asia Expeditions",
    description: "Explore Khilesh Sammal's 5-day Thailand travel guide covering Phuket coastal routes, Ramada Plaza stays, island ferries, and field photography.",
    image: "https://images.unsplash.com/photo-1681459878397-14dc6d270fe4?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["thailand itinerary from india", "phuket 5 day travel guide", "thailand island hopping", "thailand budget trip", "southeast asia slow travel"]
  },
  "malaysia-expedition": {
    title: "Malaysia Expedition — KL & Penang Guide | Lens & Latitude",
    heading: "The Malaysia Expedition — Kuala Lumpur & Penang",
    description: "Visual travel dossier across Kuala Lumpur, Petronas Twin Towers, Batu Caves, and Penang street food culture with rail and island logistics.",
    image: "https://images.unsplash.com/photo-1580496297468-1e05179cfd81?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["malaysia travel itinerary", "kuala lumpur and penang guide", "malaysia budget from india", "batu caves kuala lumpur", "malaysia slow travel"]
  },
  "amritsar-expedition": {
    title: "Amritsar Trail — Golden Temple & Heritage | Lens & Latitude",
    heading: "Amritsar Cultural Trail — Golden Temple & Heritage",
    description: "Experience the serenity of the Golden Temple, Wagah Border ceremony, Partition Museum, and authentic Punjabi culinary trails in Amritsar.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["amritsar travel itinerary", "golden temple photography guide", "wagah border ceremony timings", "punjab heritage travel", "slow travel itineraries India"]
  },
  "kerala-expedition": {
    title: "Kerala Backwaters & Munnar Tea Trails | Lens & Latitude",
    heading: "Kerala Backwaters & Munnar Tea Trails",
    description: "Alleppey houseboat cruises, Fort Kochi heritage walks, and mist-covered Munnar tea plantation photography across God's Own Country.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["kerala backwaters itinerary", "munnar tea plantations guide", "alleppey houseboat budget", "fort kochi walking trail", "slow travel itineraries India"]
  },
  "patal-bhuvaneshwar-expedition": {
    title: "Patal Bhuvaneshwar Cave Temple Guide | Lens & Latitude",
    heading: "Patal Bhuvaneshwar — Sacred Cave Temple Expedition",
    description: "Journey into the subterranean limestone cave temple in the Kumaon Himalayas, with Kathgodam transit tips, cave timings, and local folklore.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["patal bhuvaneshwar cave temple", "patal bhuvaneshwar timings and route", "kathgodam to pithoragarh", "kumaon slow travel", "slow travel itineraries India"]
  },
  "rishikesh-expedition": {
    title: "Rishikesh Yoga & River Rafting Guide | Lens & Latitude",
    heading: "Rishikesh Yoga & White Water Rafting Expedition",
    description: "Witness evening Ganga Aarti, cross Laxman Jhula, ride Ganga rapids, and explore peaceful Himalayan riverside retreats in Rishikesh.",
    image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["rishikesh travel guide", "rishikesh river rafting cost", "ganga aarti triveni ghat timings", "uttarakhand weekend trip", "slow travel itineraries India"]
  },
  "goa-expedition": {
    title: "Goa Coastal & Heritage Trail | Lens & Latitude",
    heading: "Goa Coastal & Heritage Trail",
    description: "Explore Old Goa Latin quarters, colorful Fontainhas lanes, quiet South & North Goa beaches, and golden-hour coastal photography.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["goa slow travel itinerary", "fontainhas old goa walking trail", "south goa quiet beaches", "goa documentary photography", "slow travel itineraries India"]
  },
  "vietnam-expedition": {
    title: "Vietnam Expedition — Hanoi & Ha Long Bay | Lens & Latitude",
    heading: "Vietnam Expedition — Saigon, Hanoi, Ha Long & Ninh Binh",
    description: "Complete 9-day Vietnam itinerary covering Ho Chi Minh City, Hanoi Old Quarter, Ha Long Bay overnight cruise, and Ninh Binh limestone karsts.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["vietnam 9 day itinerary", "vietnam trip from india", "ha long bay ninh binh route", "hanoi old quarter guide", "southeast asia slow travel"]
  },
  "mulki-expedition": {
    title: "Mulki Surfing & River Kayaking Guide | Lens & Latitude",
    heading: "Mulki Surfing & River Kayaking Expedition",
    description: "Catch clean morning swells on Karnataka's coast, kayak through calm Shambhavi river mangroves, and unwind in coastal surf camps at Mulki.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["mulki surfing india", "shambhavi river kayaking", "karnataka coastal travel guide", "mantra surf club mulki", "slow travel itineraries India"]
  },
  "andaman-expedition": {
    title: "Andaman Islands & Radhanagar Guide | Lens & Latitude",
    heading: "Andaman Islands — Radhanagar Beach & Coral Reefs",
    description: "Scuba diving in Havelock Island, bioluminescent night kayaking, Neil Island coral reefs, and sunset photography along Radhanagar Beach.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["andaman islands itinerary", "havelock radhanagar beach guide", "andaman ferry booking port blair", "scuba diving havelock cost", "slow travel itineraries India"]
  },
  "philippines-expedition": {
    title: "Philippines Island Hopping Guide | Lens & Latitude",
    heading: "Philippines Island Hopping Expedition",
    description: "El Nido emerald lagoons, Coron reef and wreck diving, and slow island-hopping logistics across the Palawan and Philippine archipelago.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["philippines island hopping guide", "el nido coron palawan itinerary", "philippines visa for indians", "southeast asia expedition", "documentary photography portfolio"]
  },
  "nepal-expedition": {
    title: "Nepal Himalayan Heights — Pokhara Guide | Lens & Latitude",
    heading: "Nepal Himalayan Heights — Kathmandu & Pokhara",
    description: "Annapurna sunrise vistas, Phewa Lake serenity, Kathmandu Valley heritage stupas, and Himalayan mountain road logistics across Nepal.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["nepal itinerary from india", "kathmandu pokhara budget trip", "annapurna viewpoint sarangkot", "nepal road trip guide", "slow travel itineraries India"]
  }
};

const KNOWN_STATIC_PATHS = new Set([
  "/",
  "/index.html",
  "/privacy-policy",
  "/privacy",
  "/legal/privacy",
  "/terms-of-use",
  "/terms",
  "/legal/terms",
  "/terms-and-conditions",
  "/disclaimer",
  "/legal/disclaimer",
  "/shipping-policy",
  "/shipping",
  "/shipping-and-fulfillment",
  "/return-policy",
  "/returns",
  "/7-day-return-policy",
  "/refund-policy",
  "/shop",
  "/checkout",
  "/contact",
  "/contact-us",
  "/inquire",
  "/bio",
  "/about",
  "/portfolio",
  "/gallery",
  "/blog",
  "/destinations",
  "/expeditions",
  "/trips",
  "/admin",
  "/admin/newsletter",
]);

/**
 * Permanent HTTP 301 redirect map for removed duplicate/overlapping topics,
 * consolidating equity cleanly into the canonical primary articles.
 */
export const DUPLICATE_TOPIC_REDIRECTS: Record<string, string> = {
  "/blog/se-asia-packing-blueprint-30-day": "/blog/solo-asia-packing",
  "/se-asia-packing-blueprint-30-day": "/blog/solo-asia-packing",
  "/blog/vietnam-12-day-expedition": "/blog/vietnam-secrets-2025",
  "/vietnam-12-day-expedition": "/blog/vietnam-secrets-2025",
  "/blog/penang-to-langkawi-guide": "/blog/malaysia-expedition-2025",
  "/penang-to-langkawi-guide": "/blog/malaysia-expedition-2025",
  "/blog/swap-bangkok-for-phuket-phi-phi": "/blog/phuket-expedition-guide",
  "/swap-bangkok-for-phuket-phi-phi": "/blog/phuket-expedition-guide",
  "/blog/penang-george-town-street-food-heritage": "/penang-photography-walking-route",
  "/penang-george-town-street-food-heritage": "/penang-photography-walking-route",
  "/blog/langkawi-geopark-hidden-beaches-guide": "/langkawi-island-hopping-guide",
  "/langkawi-geopark-hidden-beaches-guide": "/langkawi-island-hopping-guide",
  "/blog/borneo-sabah-wildlife-kinabatangan-guide": "/sabah-travel-planning-guide",
  "/borneo-sabah-wildlife-kinabatangan-guide": "/sabah-travel-planning-guide",
  "/malaysian-foods-worth-travelling-for": "/malaysia-street-food-for-first-time-visitors",
  "/blog/malaysian-foods-worth-travelling-for": "/malaysia-street-food-for-first-time-visitors"
};

/**
 * Determines whether a request pathname corresponds to a valid route in the application.
 * Used by server.ts to emit HTTP 404 (avoiding Soft-404 errors in Google Search Console & Bing Webmaster Tools).
 */
export function isKnownRoute(pathname: string): boolean {
  let cleanPath = (pathname || "/").split("?")[0].replace(/\/$/, "");
  if (!cleanPath) cleanPath = "/";
  const lower = cleanPath.toLowerCase();

  if (KNOWN_STATIC_PATHS.has(lower)) return true;
  if (Object.prototype.hasOwnProperty.call(DUPLICATE_TOPIC_REDIRECTS, lower)) return true;

  if (lower.startsWith("/blog/")) {
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length === 2) {
      return getBlogPostById(parts[1]) !== null;
    }
    return false;
  }

  // Root-level article slugs (e.g. /thailand-trip-cost-from-india) use O(1) index lookup.
  const rootParts = cleanPath.split("/").filter(Boolean);
  if (rootParts.length === 1 && getRootSlugPost(rootParts[0]) !== null) {
    return true;
  }

  if (
    lower.startsWith("/destination/") ||
    lower.startsWith("/expedition/") ||
    lower.startsWith("/destinations/") ||
    lower.startsWith("/expeditions/")
  ) {
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length === 2) {
      const slugKey = parts[1].toLowerCase();
      return Object.prototype.hasOwnProperty.call(DESTINATION_SLUGS, slugKey);
    }
    return false;
  }

  return false;
}

/**
 * Convert current window pathname or hash into application route state
 */
export function parseCurrentRoute(pathname: string, hash: string = ""): RouteState {
  let cleanPath = pathname || "/";
  if (hash && hash.startsWith("#/")) {
    cleanPath = hash.replace("#", "");
  }

  // Remove trailing slashes (except root "/")
  cleanPath = cleanPath.replace(/\/$/, "");
  if (!cleanPath) cleanPath = "/";

  // Consolidate removed duplicate topics cleanly to their canonical URLs
  const lowerCleanPath = cleanPath.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(DUPLICATE_TOPIC_REDIRECTS, lowerCleanPath)) {
    cleanPath = DUPLICATE_TOPIC_REDIRECTS[lowerCleanPath];
  }

  if (cleanPath === "/privacy-policy" || cleanPath === "/privacy" || cleanPath === "/legal/privacy") {
    return { view: "privacy-policy", activeBlogPostId: null };
  }

  if (cleanPath === "/terms-of-use" || cleanPath === "/terms" || cleanPath === "/legal/terms" || cleanPath === "/terms-and-conditions") {
    return { view: "terms-of-use", activeBlogPostId: null };
  }

  if (cleanPath === "/disclaimer" || cleanPath === "/legal/disclaimer") {
    return { view: "disclaimer", activeBlogPostId: null };
  }

  if (cleanPath === "/shipping-policy" || cleanPath === "/shipping" || cleanPath === "/shipping-and-fulfillment") {
    return { view: "shipping-policy", activeBlogPostId: null };
  }

  if (cleanPath === "/return-policy" || cleanPath === "/returns" || cleanPath === "/7-day-return-policy" || cleanPath === "/refund-policy") {
    return { view: "return-policy", activeBlogPostId: null };
  }

  if (cleanPath === "/shop") {
    return { view: "shop", activeBlogPostId: null };
  }

  if (cleanPath === "/checkout") {
    return { view: "checkout", activeBlogPostId: null };
  }

  if (cleanPath === "/admin") {
    return { view: "admin-portal", activeBlogPostId: null };
  }

  if (cleanPath === "/admin/newsletter") {
    return { view: "admin-newsletter", activeBlogPostId: null };
  }

  if (cleanPath === "/contact" || cleanPath === "/contact-us" || cleanPath === "/inquire") {
    return { view: "contact", activeBlogPostId: null };
  }

  if (cleanPath === "/bio" || cleanPath === "/about") {
    return { view: "bio", activeBlogPostId: null };
  }

  if (cleanPath === "/portfolio" || cleanPath === "/gallery") {
    return { view: "portfolio", activeBlogPostId: null };
  }

  if (cleanPath === "/blog" || cleanPath.startsWith("/blog/")) {
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length <= 1) {
      return { view: "blog-archive", activeBlogPostId: null };
    }
    const blogSlug = parts[1];
    const post = getBlogPostById(blogSlug);
    return {
      view: "blog-archive",
      activeBlogPostId: post ? post.id : blogSlug
    };
  }

  if (cleanPath === "/destinations" || cleanPath === "/expeditions" || cleanPath === "/trips") {
    return { view: "destinations", activeBlogPostId: null, targetHash: "#directory" };
  }

  if (
    cleanPath.startsWith("/destination/") ||
    cleanPath.startsWith("/expedition/") ||
    cleanPath.startsWith("/destinations/") ||
    cleanPath.startsWith("/expeditions/")
  ) {
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length >= 2) {
      const destSlug = parts[1].toLowerCase();
      const matchedView = DESTINATION_SLUGS[destSlug];
      if (matchedView) {
        return { view: matchedView, activeBlogPostId: null };
      }
    }
  }

  // Match root-level blog post URLs (e.g. /thailand-trip-cost-from-india) via O(1) lookup.
  const rootParts = cleanPath.split("/").filter(Boolean);
  if (rootParts.length === 1) {
    const matchedRootPost = getRootSlugPost(rootParts[0]);
    if (matchedRootPost) {
      return {
        view: "blog-archive",
        activeBlogPostId: matchedRootPost.id
      };
    }
  }

  return {
    view: "home",
    activeBlogPostId: null,
    targetHash: hash && !hash.startsWith("#/") ? hash : undefined
  };
}

/**
 * Convert route state into clean canonical path URL
 */
export function routeToPath(view: AppView, activeBlogPostId: string | null): string {
  if (view === "home") return "/";
  if (view === "shop") return "/shop";
  if (view === "checkout") return "/checkout";
  if (view === "contact") return "/contact";
  if (view === "privacy-policy") return "/privacy-policy";
  if (view === "terms-of-use") return "/terms-of-use";
  if (view === "disclaimer") return "/disclaimer";
  if (view === "shipping-policy") return "/shipping-policy";
  if (view === "return-policy") return "/return-policy";
  if (view === "bio") return "/bio";
  if (view === "portfolio") return "/portfolio";
  if (view === "destinations") return "/destinations";
  if (view === "admin-portal") return "/admin";
  if (view === "admin-newsletter") return "/admin/newsletter";
  if (view === "blog-archive") {
    if (!activeBlogPostId) return "/blog";
    const matchedPost = getBlogPostById(activeBlogPostId);
    if (matchedPost?.rootSlug) {
      return `/${matchedPost.id}`;
    }
    return `/blog/${activeBlogPostId}`;
  }

  const destPath = REVERSE_DESTINATION_SLUGS[view];
  if (destPath) {
    return `/${destPath}`;
  }

  return "/";
}

// Memoized caches keep repeated SSR renders and client route transitions O(1).
const SEO_CACHE_MAX_SIZE = 250;
const seoMetadataCache = new Map<string, SeoMetadata>();
const ssrBodyHtmlCache = new Map<string, string>();

/**
 * Generate complete SEO Metadata and JSON-LD for any route pathname or view
 */
export function getSeoMetadata(pathnameOrView: string | AppView, activeBlogPostId?: string | null): SeoMetadata {
  const isPathInput = typeof pathnameOrView === "string" && (pathnameOrView.startsWith("/") || pathnameOrView === "");
  const cacheKey = isPathInput ? `path:${pathnameOrView}` : `view:${pathnameOrView}:${activeBlogPostId || ""}`;
  const cachedMeta = seoMetadataCache.get(cacheKey);
  if (cachedMeta) {
    return cachedMeta;
  }

  const routeIsKnown = isPathInput ? isKnownRoute(pathnameOrView) : true;

  let view: AppView;
  let blogId: string | null = null;

  if (isPathInput) {
    const route = parseCurrentRoute(pathnameOrView);
    view = route.view;
    blogId = route.activeBlogPostId;
  } else {
    view = pathnameOrView as AppView;
    blogId = activeBlogPostId || null;
  }

  let title = "Lens & Latitude | Travel Photography & Expeditions";
  let description = "Explore travel photography and slow travel expeditions on Lens & Latitude. Khilesh Sammal shares real routes, clear maps, and budgets for India and Asia.";
  let canonicalPath = routeToPath(view, blogId);
  let ogImage = `${DOMAIN}/og-image.jpg`;
  let ogType: "website" | "article" | "profile" = "website";
  let robots = INDEX_ROBOTS;
  let heading = "Lens & Latitude — Travel Photography & Expeditions";
  let summary = description;
  let keywords: string[] | undefined;
  let articleMeta: SeoMetadata["articleMeta"];

  const authorRef = {
    "@type": "Person",
    "@id": `${DOMAIN}/#author`,
    "name": "Khilesh Sammal",
    "jobTitle": "Travel Writer, Photographer & Performance Marketer",
    "image": "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&q=80&fm=webp",
    "url": `${DOMAIN}/bio`,
    "sameAs": SOCIAL_PROFILES
  };

  const orgSchema = {
    "@type": "Organization",
    "@id": `${DOMAIN}/#organization`,
    "name": "Lens & Latitude",
    "description": "Lens & Latitude is an independent travel photography portfolio and slow-travel expedition archive founded by Khilesh Sammal, sharing real routes and visual guides across India and Southeast Asia.",
    "url": `${DOMAIN}/`,
    "email": "khileshsammal.business@gmail.com",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "email": "khileshsammal.business@gmail.com",
      "url": `${DOMAIN}/contact`,
      "availableLanguage": ["English", "Hindi"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Haldwani",
      "addressRegion": "Uttarakhand",
      "addressCountry": "IN"
    },
    "logo": {
      "@type": "ImageObject",
      "@id": `${DOMAIN}/#logo`,
      "url": `${DOMAIN}/logo.png`,
      "contentUrl": `${DOMAIN}/logo.png`,
      "caption": "Lens & Latitude Logo",
      "width": 1200,
      "height": 386
    },
    "image": `${DOMAIN}/logo.png`,
    "sameAs": SOCIAL_PROFILES,
    "founder": {
      "@id": `${DOMAIN}/#author`
    }
  };

  let schemaData: any = null;

  if (!routeIsKnown) {
    title = "Page Not Found | Lens & Latitude";
    description = "The requested dispatch or expedition route could not be found. Browse travel journals, destination guides, and photography on Lens & Latitude.";
    canonicalPath = "/";
    robots = NOINDEX_ROBOTS;
    heading = "Page Not Found";
    summary = description;
  } else if (view === "home") {
    heading = "Lens & Latitude — Travel Photography & Expeditions";
    keywords = [
      "Lens & Latitude",
      "travel photography",
      "expeditions",
      "slow travel itineraries India",
      "Khilesh Sammal",
      "Southeast Asia slow travel"
    ];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${DOMAIN}/#website`,
          "name": "Lens & Latitude",
          "description": description,
          "url": `${DOMAIN}/`,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "inLanguage": "en-US",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": `${DOMAIN}/?search={search_term_string}`
            },
            "query-input": "required name=search_term_string"
          }
        },
        orgSchema,
        {
          ...authorRef,
          "jobTitle": "Travel Writer, Photographer & Performance Marketer",
          "knowsAbout": [
            "Slow Travel Photography",
            "Uttarakhand Mountain Itineraries",
            "Southeast Asia Expeditions",
            "Patal Bhuvaneshwar Caves",
            "Fine Art Landscape Printing"
          ],
          "worksFor": { "@id": `${DOMAIN}/#organization` }
        },
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}/#webpage`,
          "url": `${DOMAIN}/`,
          "name": title,
          "description": description,
          "isPartOf": { "@id": `${DOMAIN}/#website` },
          "about": { "@id": `${DOMAIN}/#author` },
          "inLanguage": "en-US",
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": ["h1", "h2", "#about p", "#faq"]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": `${DOMAIN}/#faq`,
          "url": `${DOMAIN}/#faq`,
          "inLanguage": "en-US",
          "mainEntity": HOME_FAQS.map((faq) => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        }
      ]
    };
  } else if (view === "shop") {
    title = "Traveler's Outpost — Journals & Maps | Lens & Latitude";
    description = "Explore field journals, slow-travel route blueprints, Lightroom film presets, and expedition consultations crafted on trail by Khilesh Sammal.";
    ogImage = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80&fm=webp";
    heading = "The Traveler's Outpost — Expedition Provisions";
    summary = description;
    keywords = ["travel photography presets", "lightroom mobile film presets", "fine art travel prints india", "slow travel route blueprints", "nomad backpack india"];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        authorRef,
        {
          "@type": "CollectionPage",
          "@id": `${DOMAIN}/shop#webpage`,
          "name": title,
          "description": description,
          "url": `${DOMAIN}/shop`,
          "image": ogImage,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` },
          "mainEntity": {
            "@type": "Store",
            "@id": `${DOMAIN}/shop#store`,
            "name": "Lens & Latitude — The Traveler's Outpost",
            "description": description,
            "url": `${DOMAIN}/shop`,
            "image": ogImage,
            "priceRange": "₹₹",
            "currenciesAccepted": "INR, USD"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/shop#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Shop", "item": `${DOMAIN}/shop` }
          ]
        }
      ]
    };
  } else if (view === "checkout") {
    title = "Secure Checkout | Lens & Latitude";
    description = "Complete your order securely for travel journals, presets, and expedition route guides on Lens & Latitude.";
    robots = NOINDEX_ROBOTS;
    heading = "Checkout — Lens & Latitude";
    summary = description;
  } else if (view === "admin-portal") {
    title = "Backend Admin Portal | Lens & Latitude";
    description = "Private administrator backend portal for server telemetry, CRM moderation, orders, and newsletter growth analytics.";
    robots = NOINDEX_ROBOTS;
    heading = "Backend Admin Portal";
    summary = description;
  } else if (view === "admin-newsletter") {
    title = "Newsletter Analytics — Admin | Lens & Latitude";
    description = "Private administrator analytics dashboard visualizing newsletter subscriber trends and acquisition channels.";
    robots = NOINDEX_ROBOTS;
    heading = "Newsletter Engagement & Growth";
    summary = description;
  } else if (view === "contact") {
    title = "Contact & Custom Expedition Inquiries | Lens & Latitude";
    description = "Get in touch with Khilesh Sammal for custom expedition planning, photography mentorship, brand collaborations, and tailored Asia travel blueprints.";
    heading = "Contact & Expedition Inquiries";
    summary = description;
    keywords = ["custom travel itinerary planning india", "contact travel photographer khilesh sammal", "tourism board collaboration", "documentary photography licensing"];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        authorRef,
        {
          "@type": "ContactPage",
          "@id": `${DOMAIN}/contact#contactpage`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/contact`,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/contact#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": `${DOMAIN}/contact` }
          ]
        }
      ]
    };
  } else if (view === "privacy-policy") {
    title = "Privacy Policy & Data Protection | Lens & Latitude";
    description = "Learn how Lens & Latitude collects, encrypts, and handles your personal information, newsletter subscriptions, and order data under DPDPA & GDPR.";
    heading = "Privacy Policy & Data Protection";
    summary = description;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}/privacy-policy#webpage`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/privacy-policy`,
          "publisher": { "@id": `${DOMAIN}/#organization` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/privacy-policy#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": `${DOMAIN}/privacy-policy` }
          ]
        }
      ]
    };
  } else if (view === "terms-of-use") {
    title = "Terms of Use & IP Rights | Lens & Latitude";
    description = "Official terms of service governing access to Lens & Latitude, photography licensing, custom itinerary advisory services, and digital downloads.";
    heading = "Terms of Use & Intellectual Property";
    summary = description;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}/terms-of-use#webpage`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/terms-of-use`,
          "publisher": { "@id": `${DOMAIN}/#organization` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/terms-of-use#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Terms of Use", "item": `${DOMAIN}/terms-of-use` }
          ]
        }
      ]
    };
  } else if (view === "disclaimer") {
    title = "Travel & Affiliate Disclaimer | Lens & Latitude";
    description = "Important disclaimers regarding authentic expedition conditions, adventure travel safety, and affiliate partnership disclosures on Lens & Latitude.";
    heading = "Travel & Affiliate Disclaimer";
    summary = description;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}/disclaimer#webpage`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/disclaimer`,
          "publisher": { "@id": `${DOMAIN}/#organization` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/disclaimer#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Disclaimer", "item": `${DOMAIN}/disclaimer` }
          ]
        }
      ]
    };
  } else if (view === "shipping-policy") {
    title = "Shipping & Fulfillment Policy | Lens & Latitude";
    description = "Fulfillment details for instant digital expedition downloads and delivery timelines for physical travel provisions across India and worldwide.";
    heading = "Shipping & Fulfillment Policy";
    summary = description;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}/shipping-policy#webpage`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/shipping-policy`,
          "publisher": { "@id": `${DOMAIN}/#organization` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/shipping-policy#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Shipping Policy", "item": `${DOMAIN}/shipping-policy` }
          ]
        }
      ]
    };
  } else if (view === "return-policy") {
    title = "7-Day Return & Refund Guarantee | Lens & Latitude";
    description = "Clear 7-day return, exchange, and refund terms for physical travel gear and satisfaction technical resolution for digital expedition guides.";
    heading = "7-Day Return & Refund Guarantee";
    summary = description;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}/return-policy#webpage`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/return-policy`,
          "publisher": { "@id": `${DOMAIN}/#organization` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/return-policy#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Return Policy", "item": `${DOMAIN}/return-policy` }
          ]
        }
      ]
    };
  } else if (view === "bio") {
    ogType = "profile";
    title = "About Khilesh Sammal — Bio | Lens & Latitude";
    description = "Khilesh Sammal is a full-stack marketer and travel photographer documenting slow-travel blueprints, mountain routes, and expeditions on Lens & Latitude.";
    ogImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80&fm=webp";
    heading = "About Khilesh Sammal";
    summary = description;
    keywords = ["khilesh sammal", "travel photographer uttarakhand", "documentary photography portfolio", "slow travel writer india", "haldwani photographer"];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "ProfilePage",
          "@id": `${DOMAIN}/bio#profile`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/bio`,
          "image": ogImage,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "mainEntity": {
            "@type": "Person",
            "@id": `${DOMAIN}/#author`,
            "name": "Khilesh Sammal",
            "jobTitle": "Full-Stack Marketer & Travel Photographer",
            "image": "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&q=80&fm=webp",
            "url": `${DOMAIN}/bio`,
            "sameAs": SOCIAL_PROFILES
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/bio#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "About Khilesh Sammal", "item": `${DOMAIN}/bio` }
          ]
        }
      ]
    };
  } else if (view === "portfolio") {
    title = "Visual Portfolio & Photo Gallery | Lens & Latitude";
    description = "A curated collection of documentary travel photographs and coastal and Himalayan visuals captured across Southeast Asia and India by Khilesh Sammal.";
    heading = "Visual Photography Portfolio";
    summary = description;
    keywords = ["documentary photography portfolio", "himalayan travel photography", "mobile photography iphone 16 pro", "street photography india southeast asia", "khilesh sammal gallery"];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        authorRef,
        {
          "@type": "ImageGallery",
          "@id": `${DOMAIN}/portfolio#gallery`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/portfolio`,
          "image": ogImage,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/portfolio#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": `${DOMAIN}/portfolio` }
          ]
        }
      ]
    };
  } else if (view === "destinations") {
    title = "Expeditions & Destination Guides | Lens & Latitude";
    description = "Explore complete curated expedition dossiers, travel itineraries, and photo chronicles across India and Southeast Asia by Khilesh Sammal.";
    heading = "Global Expeditions & Travel Destinations";
    summary = description;
    keywords = ["slow travel itineraries India", "uttarakhand kerala goa amritsar guides", "thailand malaysia vietnam itineraries", "solo travel asia blueprints"];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        authorRef,
        {
          "@type": "CollectionPage",
          "@id": `${DOMAIN}/destinations#collection`,
          "name": heading,
          "description": description,
          "url": `${DOMAIN}/destinations`,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` },
          "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": Object.keys(DESTINATION_SEO_DATA).length,
            "itemListElement": Object.entries(DESTINATION_SEO_DATA).map(([destKey, info], index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": info.heading,
              "url": `${DOMAIN}/${REVERSE_DESTINATION_SLUGS[destKey as AppView]}`
            }))
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/destinations#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Expeditions", "item": `${DOMAIN}/destinations` }
          ]
        }
      ]
    };
  } else if (view === "blog-archive") {
    if (blogId) {
      const post = getBlogPostById(blogId);
      if (post) {
        const postPath = routeToPath("blog-archive", post.id);
        const postCanonicalUrl = `${DOMAIN}${postPath}`;
        canonicalPath = postPath;
        const { published, modified } = toIsoSeoDates(post.date);
        const readingStats = calculatePostReadingTime(post);
        const computedWordCount = post.wordCount ?? readingStats.wordCount;
        const computedIsoDuration = readingStats.isoDuration;
        ogType = "article";
        title = formatSeoTitle(post.seoTitle || `${post.title}${BRAND_SUFFIX}`);
        description = formatSeoDescription(post.excerpt);
        ogImage = post.img;
        heading = post.title;
        summary = post.excerpt;
        const postKeywords = post.keywords && post.keywords.length > 0 ? post.keywords : [post.tag];
        keywords = postKeywords;
        const stripMdLinks = (val: string) => val.replace(/\[([^\]]+)\]\((?:https?:\/\/|\/)[^\s)]+\)/g, "$1");
        const cleanTitleCore = post.title.split(":")[0].trim();
        const postFaqs = [
          {
            q: `What is the estimated budget and duration for ${cleanTitleCore}?`,
            a: stripMdLinks(`${post.quickStats.estimatedBudget}. Ideal duration: ${post.quickStats.idealDuration}.`)
          },
          {
            q: `When is the best time for ${cleanTitleCore}?`,
            a: stripMdLinks(`Best season: ${post.quickStats.bestMonths}. ${post.introHook}`)
          },
          {
            q: `How do I plan route access and essentials for ${cleanTitleCore}?`,
            a: stripMdLinks(`Route access: ${post.quickStats.routeAccess}. Recommended essentials: ${post.quickStats.keyGear}.`)
          }
        ];
        articleMeta = {
          publishedTime: published,
          modifiedTime: modified,
          section: post.tag || "Travel Dispatch",
          author: post.author || "Khilesh Sammal"
        };
        schemaData = {
          "@context": "https://schema.org",
          "@graph": [
            orgSchema,
            authorRef,
            {
              "@type": "BlogPosting",
              "@id": `${postCanonicalUrl}#article`,
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": postCanonicalUrl
              },
              "headline": post.title,
              "name": post.title,
              "description": description,
              "image": {
                "@type": "ImageObject",
                "url": post.img,
                "width": 1600,
                "height": 900
              },
              "url": postCanonicalUrl,
              "author": { "@id": `${DOMAIN}/#author` },
              "publisher": { "@id": `${DOMAIN}/#organization` },
              "datePublished": published,
              "dateModified": modified,
              "isAccessibleForFree": true,
              "wordCount": computedWordCount,
              "timeRequired": computedIsoDuration,
              "inLanguage": "en-US",
              "keywords": postKeywords,
              "about": postKeywords.slice(0, 6).map((kw) => ({
                "@type": "Thing",
                "name": kw
              })),
              "articleSection": post.tag,
              "isPartOf": { "@id": `${DOMAIN}/blog#blog` },
              "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", "h2", ".blog-article-content"]
              }
            },
            {
              "@type": "FAQPage",
              "@id": `${postCanonicalUrl}#faq`,
              "mainEntity": postFaqs.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": item.a
                }
              }))
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${postCanonicalUrl}#breadcrumb`,
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
                { "@type": "ListItem", "position": 2, "name": "The Journal", "item": `${DOMAIN}/blog` },
                { "@type": "ListItem", "position": 3, "name": post.title, "item": postCanonicalUrl }
              ]
            }
          ]
        };
      } else {
        title = "Article Not Found — The Journal | Lens & Latitude";
        description = "The requested travel journal dispatch was not found. Browse slow-travel guides and itineraries on Lens & Latitude.";
        canonicalPath = "/blog";
        robots = NOINDEX_ROBOTS;
        heading = "The Lens & Latitude Journal";
        summary = description;
      }
    } else {
      title = "The Journal — Travel Guides & Blogs | Lens & Latitude";
      description = "Explore field dispatches, packing frameworks, smartphone photography tips, and comprehensive itinerary breakdowns by Khilesh Sammal.";
      heading = "The Lens & Latitude Journal";
      summary = description;
      keywords = ["slow travel itineraries India", "thailand vietnam malaysia budget guides", "thailand digital arrival card tdac", "vietnam e visa for indians", "travel photography blogs"];
      schemaData = {
        "@context": "https://schema.org",
        "@graph": [
          orgSchema,
          authorRef,
          {
            "@type": "Blog",
            "@id": `${DOMAIN}/blog#blog`,
            "name": heading,
            "description": description,
            "url": `${DOMAIN}/blog`,
            "image": ogImage,
            "publisher": { "@id": `${DOMAIN}/#organization` },
            "author": { "@id": `${DOMAIN}/#author` },
            "inLanguage": "en-US"
          },
          {
            "@type": "ItemList",
            "@id": `${DOMAIN}/blog#postlist`,
            "numberOfItems": DETAILED_BLOG_POSTS.length,
            "itemListElement": DETAILED_BLOG_POSTS.slice(0, 12).map((post, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "name": post.title,
              "url": `${DOMAIN}${routeToPath("blog-archive", post.id)}`
            }))
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${DOMAIN}/blog#breadcrumb`,
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
              { "@type": "ListItem", "position": 2, "name": "The Journal", "item": `${DOMAIN}/blog` }
            ]
          }
        ]
      };
    }
  } else if (DESTINATION_SEO_DATA[view]) {
    const destInfo = DESTINATION_SEO_DATA[view];
    title = formatSeoTitle(destInfo.title);
    description = formatSeoDescription(destInfo.description);
    ogImage = destInfo.image;
    heading = destInfo.heading;
    summary = destInfo.description;
    keywords = destInfo.keywords;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        authorRef,
        {
          "@type": "WebPage",
          "@id": `${DOMAIN}${canonicalPath}#webpage`,
          "name": heading,
          "description": description,
          "keywords": destInfo.keywords,
          "url": `${DOMAIN}${canonicalPath}`,
          "image": destInfo.image,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` },
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": ["h1", "h2", "p"]
          },
          "mainEntity": {
            "@type": "TouristDestination",
            "@id": `${DOMAIN}${canonicalPath}#destination`,
            "name": heading,
            "description": description,
            "image": destInfo.image,
            "url": `${DOMAIN}${canonicalPath}`,
            "touristType": ["Slow Travel", "Solo Traveler", "Photography Expedition", "Backpacking Guide"]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}${canonicalPath}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Expeditions", "item": `${DOMAIN}/destinations` },
            { "@type": "ListItem", "position": 3, "name": heading, "item": `${DOMAIN}${canonicalPath}` }
          ]
        }
      ]
    };
  }

  const result: SeoMetadata = {
    title: formatSeoTitle(title),
    description: formatSeoDescription(description),
    canonicalUrl: `${DOMAIN}${canonicalPath}`,
    canonicalPath,
    ogImage,
    ogType,
    robots,
    schemaData,
    heading,
    summary,
    keywords,
    articleMeta
  };

  // Bound cache size cleanly to prevent unbounded growth from 404/random URL probes.
  if (routeIsKnown || seoMetadataCache.size < SEO_CACHE_MAX_SIZE) {
    if (seoMetadataCache.size >= SEO_CACHE_MAX_SIZE) {
      const oldestKey = seoMetadataCache.keys().next().value;
      if (oldestKey) seoMetadataCache.delete(oldestKey);
    }
    seoMetadataCache.set(cacheKey, result);
  }

  return result;
}

/**
 * Dynamic SEO Meta Tag & Structured Data Synchronizer for Client-side DOM
 */
export function updatePageSeo(view: AppView, activeBlogPostId: string | null) {
  const meta = getSeoMetadata(view, activeBlogPostId);

  // 1. Update Document Title
  document.title = meta.title;

  // 2. Helper to set or create meta tag
  const setMetaTag = (selector: string, attrName: string, attrValue: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  const removeMetaTag = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.remove();
  };

  // Robots directives (Google Search Console & Bing Webmaster Tools parity)
  setMetaTag('meta[name="robots"]', "name", "robots", meta.robots);
  setMetaTag('meta[name="googlebot"]', "name", "googlebot", meta.robots);
  setMetaTag('meta[name="bingbot"]', "name", "bingbot", meta.robots);
  setMetaTag('meta[name="description"]', "name", "description", meta.description);
  if (meta.keywords && meta.keywords.length > 0) {
    setMetaTag('meta[name="keywords"]', "name", "keywords", meta.keywords.join(", "));
  } else {
    removeMetaTag('meta[name="keywords"]');
  }

  // OpenGraph
  setMetaTag('meta[property="og:type"]', "property", "og:type", meta.ogType);
  setMetaTag('meta[property="og:title"]', "property", "og:title", meta.title);
  setMetaTag('meta[property="og:description"]', "property", "og:description", meta.description);
  setMetaTag('meta[property="og:url"]', "property", "og:url", meta.canonicalUrl);
  setMetaTag('meta[property="og:image"]', "property", "og:image", meta.ogImage);
  setMetaTag('meta[property="og:image:alt"]', "property", "og:image:alt", meta.heading);
  setMetaTag('meta[property="og:logo"]', "property", "og:logo", `${DOMAIN}/logo.png`);
  setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "Lens & Latitude");
  setMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_US");

  if (meta.ogType === "article" && meta.articleMeta) {
    setMetaTag('meta[property="article:published_time"]', "property", "article:published_time", meta.articleMeta.publishedTime);
    setMetaTag('meta[property="article:modified_time"]', "property", "article:modified_time", meta.articleMeta.modifiedTime);
    setMetaTag('meta[property="article:section"]', "property", "article:section", meta.articleMeta.section);
    setMetaTag('meta[property="article:author"]', "property", "article:author", meta.articleMeta.author);
  } else {
    removeMetaTag('meta[property="article:published_time"]');
    removeMetaTag('meta[property="article:modified_time"]');
    removeMetaTag('meta[property="article:section"]');
    removeMetaTag('meta[property="article:author"]');
  }

  // Twitter Cards
  setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  setMetaTag('meta[name="twitter:site"]', "name", "twitter:site", "@mr_khilesh");
  setMetaTag('meta[name="twitter:creator"]', "name", "twitter:creator", "@mr_khilesh");
  setMetaTag('meta[name="twitter:url"]', "name", "twitter:url", meta.canonicalUrl);
  setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
  setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
  setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", meta.ogImage);
  setMetaTag('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", meta.heading);

  // 3. Update Canonical & Hreflang Links
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.setAttribute("rel", "canonical");
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute("href", meta.canonicalUrl);

  const syncHreflang = (langCode: string) => {
    let altLink = document.querySelector(`link[rel="alternate"][hreflang="${langCode}"]`) as HTMLLinkElement | null;
    if (!altLink) {
      altLink = document.createElement("link");
      altLink.setAttribute("rel", "alternate");
      altLink.setAttribute("hreflang", langCode);
      document.head.appendChild(altLink);
    }
    altLink.setAttribute("href", meta.canonicalUrl);
  };
  syncHreflang("en");
  syncHreflang("x-default");

  // 4. Update JSON-LD Script (Single clean script element)
  let jsonLdScript = document.querySelector('script[id="dynamic-jsonld"]') as HTMLScriptElement | null;
  if (meta.schemaData) {
    if (!jsonLdScript) {
      jsonLdScript = document.createElement("script");
      jsonLdScript.id = "dynamic-jsonld";
      jsonLdScript.type = "application/ld+json";
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(meta.schemaData);
  } else if (jsonLdScript) {
    jsonLdScript.remove();
  }
}

/**
 * Server-side HTML Head Meta Tag, Structured Data & Semantic Crawler Context Injector
 */
export function injectSeoTagsIntoHtml(
  htmlTemplate: string,
  pathname: string,
  renderedAppHtml?: string
): string {
  const meta = getSeoMetadata(pathname);
  const route = parseCurrentRoute(pathname);
  const matchedPost =
    route.view === "blog-archive" && route.activeBlogPostId
      ? getBlogPostById(route.activeBlogPostId)
      : null;

  const imgW = meta.ogType === "article" ? "1600" : "1200";
  const imgH = meta.ogType === "article" ? "900" : "630";

  let modified = htmlTemplate;

  // Replace Title tag
  modified = modified.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  // Replace Robots, Googlebot, Bingbot & Description meta
  modified = modified.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${escapeAttr(meta.robots)}" />`);
  modified = modified.replace(/<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i, `<meta name="googlebot" content="${escapeAttr(meta.robots)}" />`);
  modified = modified.replace(/<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i, `<meta name="bingbot" content="${escapeAttr(meta.robots)}" />`);
  modified = modified.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeAttr(meta.description)}" />`);

  // Replace canonical & hreflang links
  modified = modified.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />`);
  modified = modified.replace(/<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i, `<link rel="alternate" hreflang="en" href="${escapeAttr(meta.canonicalUrl)}" />`);
  modified = modified.replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i, `<link rel="alternate" hreflang="x-default" href="${escapeAttr(meta.canonicalUrl)}" />`);

  // Replace OG tags & dimensions
  modified = modified.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeAttr(meta.title)}" />`);
  modified = modified.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeAttr(meta.description)}" />`);
  modified = modified.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeAttr(meta.canonicalUrl)}" />`);
  modified = modified.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`);
  modified = modified.replace(/<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:width" content="${imgW}" />`);
  modified = modified.replace(/<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:height" content="${imgH}" />`);
  modified = modified.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${escapeAttr(meta.heading)}" />`);
  modified = modified.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`);

  // Replace Twitter tags
  modified = modified.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${escapeAttr(meta.canonicalUrl)}" />`);
  modified = modified.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`);
  modified = modified.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`);
  modified = modified.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`);
  modified = modified.replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image:alt" content="${escapeAttr(meta.heading)}" />`);

  // Optional Bing Webmaster verification tag from runtime env
  const bingVerification = typeof process !== "undefined" ? process.env?.BING_SITE_VERIFICATION : "";
  if (bingVerification && !modified.includes('name="msvalidate.01"')) {
    modified = modified.replace(
      '<meta name="google-site-verification"',
      `<meta name="msvalidate.01" content="${escapeAttr(bingVerification)}" />\n    <meta name="google-site-verification"`
    );
  }

  // Strip any stale dynamic keywords/article:* OG tags and inject cleanly when serving an article
  modified = modified.replace(/\s*<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/gi, "");
  modified = modified.replace(/\s*<meta\s+property="article:(?:published_time|modified_time|section|author)"\s+content="[^"]*"\s*\/?>/gi, "");
  if (meta.keywords && meta.keywords.length > 0) {
    modified = modified.replace("</head>", `    <meta name="keywords" content="${escapeAttr(meta.keywords.join(", "))}" />\n  </head>`);
  }
  if (meta.ogType === "article" && meta.articleMeta) {
    const articleTags = [
      `<meta property="article:published_time" content="${escapeAttr(meta.articleMeta.publishedTime)}" />`,
      `<meta property="article:modified_time" content="${escapeAttr(meta.articleMeta.modifiedTime)}" />`,
      `<meta property="article:section" content="${escapeAttr(meta.articleMeta.section)}" />`,
      `<meta property="article:author" content="${escapeAttr(meta.articleMeta.author)}" />`
    ].join("\n    ");
    modified = modified.replace("</head>", `    ${articleTags}\n  </head>`);
  }

  // Replace existing Schema.org JSON-LD cleanly (never duplicate scripts)
  const existingJsonLdRegex = /<script\s+id="dynamic-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
  if (meta.schemaData) {
    const safeJson = JSON.stringify(meta.schemaData).replace(/</g, "\\u003c");
    const jsonLdTag = `<script id="dynamic-jsonld" type="application/ld+json">${safeJson}</script>`;
    if (existingJsonLdRegex.test(modified)) {
      modified = modified.replace(existingJsonLdRegex, jsonLdTag);
    } else {
      modified = modified.replace("</head>", `    ${jsonLdTag}\n  </head>`);
    }
  } else if (existingJsonLdRegex.test(modified)) {
    modified = modified.replace(existingJsonLdRegex, "");
  }

  if (renderedAppHtml) {
    // Embed exact React SSR markup with no extra whitespace nodes so hydrateRoot matches node-for-node
    modified = modified.replace(
      /<div id="root">[\s\S]*?<\/div>(?:\s*<noscript>[\s\S]*?<\/noscript>)?/i,
      () => `<div id="root">${renderedAppHtml}</div>`
    );
  } else {
    const ssrHtml = buildSsrRouteBody(meta, route, matchedPost);
    modified = modified.replace(
      /<div id="root">[\s\S]*?<\/div>(?:\s*<noscript>[\s\S]*?<\/noscript>)?/i,
      () => `<div id="root">\n${ssrHtml}\n    </div>`
    );
  }

  return modified;
}

/**
 * Builds clean, accessible, high-readability semantic HTML inside <div id="root">
 * so both non-JS crawlers / SEO analyzers and screen readers parse rich page structure,
 * heading hierarchy (H1 -> H2 -> H3), natural keyword density, and >300 words on every core page.
 * Results are memoized per canonical route+heading so repeat SSR requests pay O(1) cost.
 * React 19 createRoot cleanly replaces #root children upon hydration.
 */
const SSR_INLINE_LINK_REGEX = /(?:\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\))|(https?:\/\/[^\s)]+)/g;

function formatSsrInlineLinks(text?: string | null): string {
  if (!text) return "";
  let out = "";
  let cursor = 0;

  for (const match of text.matchAll(SSR_INLINE_LINK_REGEX)) {
    const idx = match.index ?? 0;
    const raw = match[0];
    if (idx > cursor) {
      out += escapeHtml(text.slice(cursor, idx));
    }
    const label = match[1];
    const mdHref = match[2];
    const bareUrl = match[3];
    if (label && mdHref) {
      const isExternal = /^https?:\/\//i.test(mdHref) && !mdHref.startsWith(DOMAIN);
      out += `<a href="${escapeAttr(mdHref)}"${isExternal ? ` target="_blank" rel="noopener noreferrer"` : ""} style="color:#ffcc00;">${escapeHtml(label)}</a>`;
    } else if (bareUrl) {
      const cleanLabel = bareUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      out += `<a href="${escapeAttr(bareUrl)}" target="_blank" rel="noopener noreferrer" style="color:#ffcc00;">${escapeHtml(cleanLabel)}</a>`;
    }
    cursor = idx + raw.length;
  }

  if (cursor === 0) return escapeHtml(text);
  if (cursor < text.length) out += escapeHtml(text.slice(cursor));
  return out;
}

function buildSsrRouteBody(
  meta: SeoMetadata,
  route: RouteState,
  matchedPost: (typeof DETAILED_BLOG_POSTS)[number] | null
): string {
  const ssrCacheKey = `${route.view}:${matchedPost?.id || ""}:${meta.heading}`;
  const cachedSsr = ssrBodyHtmlCache.get(ssrCacheKey);
  if (cachedSsr) {
    return cachedSsr;
  }

  const parts: string[] = [
    `<div class="ssr-shell" style="background:#0c0c0e;color:#f4f4f5;font-family:system-ui,-apple-system,sans-serif;min-height:100vh;padding:36px 24px;max-width:1040px;margin:0 auto;line-height:1.65;">`,
    `<header style="border-bottom:1px solid #27272a;padding-bottom:20px;margin-bottom:28px;">`,
    `  <p style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#ffcc00;margin:0 0 8px;">Lens &amp; Latitude</p>`,
    `  <nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:14px;font-size:14px;">`,
    `    <a href="/" style="color:#f4f4f5;">Home</a>`,
    `    <a href="/destinations" style="color:#f4f4f5;">Expeditions</a>`,
    `    <a href="/blog" style="color:#f4f4f5;">Travel Journal</a>`,
    `    <a href="/portfolio" style="color:#f4f4f5;">Travel Photography</a>`,
    `    <a href="/bio" style="color:#f4f4f5;">About Khilesh</a>`,
    `    <a href="/shop" style="color:#f4f4f5;">Shop</a>`,
    `    <a href="/contact" style="color:#f4f4f5;">Contact</a>`,
    `  </nav>`,
    `</header>`,
    `<main>`,
    `  <h1>${escapeHtml(meta.heading)}</h1>`,
    `  <p>${escapeHtml(meta.summary)}</p>`
  ];

  if (matchedPost) {
    parts.push(`  <p>${formatSsrInlineLinks(matchedPost.introHook)}</p>`);
    if (matchedPost.highlights?.length) {
      parts.push(`  <section>`);
      parts.push(`    <h2>Key Highlights</h2>`);
      parts.push(`    <ul>${matchedPost.highlights.map(h => `<li>${formatSsrInlineLinks(h)}</li>`).join("")}</ul>`);
      parts.push(`  </section>`);
    }
    if (matchedPost.quickStats) {
      parts.push(
        `  <section>`,
        `    <h2>Quick Trip Facts</h2>`,
        `    <dl>`,
        `      <dt>Estimated Budget</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.estimatedBudget)}</dd>`,
        `      <dt>Ideal Duration</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.idealDuration)}</dd>`,
        `      <dt>Best Months</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.bestMonths)}</dd>`,
        `      <dt>Route Access</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.routeAccess)}</dd>`,
        `      <dt>Key Gear</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.keyGear)}</dd>`,
        `    </dl>`,
        `  </section>`
      );
    }
    for (const sec of matchedPost.sections) {
      if (sec.title) parts.push(`  <h2>${escapeHtml(sec.title)}</h2>`);
      if (sec.subtitle) parts.push(`  <h3>${escapeHtml(sec.subtitle)}</h3>`);
      if (sec.body) parts.push(`  <p>${formatSsrInlineLinks(sec.body)}</p>`);
      if (sec.items?.length) {
        parts.push(`  <ul>${sec.items.map(item => `<li>${formatSsrInlineLinks(item)}</li>`).join("")}</ul>`);
      }
    }
  } else if (route.view === "home") {
    const indiaDest = Object.entries(DESTINATION_SEO_DATA).filter(([k]) =>
      INDIA_EXPEDITION_KEYS.has(k)
    );
    const asiaDest = Object.entries(DESTINATION_SEO_DATA).filter(([k]) =>
      ASIA_EXPEDITION_KEYS.has(k)
    );

    parts.push(
      `  <section aria-labelledby="ssr-about-heading">`,
      `    <h2 id="ssr-about-heading">About Khilesh Sammal &amp; Travel Photography</h2>`,
      `    <p>Lens &amp; Latitude is a travel and photo site by Khilesh Sammal. He walks real roads across India and Asia to build slow travel trips.</p>`,
      `    <p>Each log shares real room rates, bus fares, train links, and safe stays. You read tested facts from real expeditions, not generic tips.</p>`,
      `    <h3>Phone Camera Craft &amp; Soft Light</h3>`,
      `    <p>Khilesh shoots all travel photography on an iPhone 16 Pro and iPhone 16. A small phone helps him walk fast and stay low-key in busy streets. Clean morning light always beats heavy camera bags on long trips.</p>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-expeditions-heading">`,
      `    <h2 id="ssr-expeditions-heading">Featured Travel Expeditions in India &amp; Asia</h2>`,
      `    <p>Pick a place below to open full road maps and daily cash notes. Every guide lists stay spots, street food, and top photo times.</p>`,
      `    <h3>India Mountain &amp; Coast Routes</h3>`,
      `    <ul>`,
      ...indiaDest.map(([viewKey, info]) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "destinations";
        return `      <li><a href="/${escapeAttr(slug)}">${escapeHtml(info.heading)}</a>. Open this trip guide for road steps, train links, and local stay costs.</li>`;
      }),
      `    </ul>`,
      `    <h3>Southeast Asia &amp; Himalaya Routes</h3>`,
      `    <ul>`,
      ...asiaDest.map(([viewKey, info]) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "destinations";
        return `      <li><a href="/${escapeAttr(slug)}">${escapeHtml(info.heading)}</a>. View flight costs, digital pass rules, boat rides, and slow travel tips.</li>`;
      }),
      `    </ul>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-journal-heading">`,
      `    <h2 id="ssr-journal-heading">The Travel Journal &amp; Route Guides</h2>`,
      `    <p>Read clear field guides made for solo trips, road rides, and new travellers. Each post shows true daily cash plans, packing checklists, and clean photo spots.</p>`,
      ...DETAILED_BLOG_POSTS.slice(0, 4).map((post) => {
        const postHref = routeToPath("blog-archive", post.id);
        return [
          `    <article>`,
          `      <h3><a href="${escapeAttr(postHref)}">${escapeHtml(post.title)}</a></h3>`,
          `      <p>${escapeHtml(post.excerpt)}</p>`,
          `    </article>`
        ].join("\n");
      }),
      `  </section>`,

      `  <section aria-labelledby="ssr-gallery-heading">`,
      `    <h2 id="ssr-gallery-heading">Travel Photography &amp; 2026 Film Presets</h2>`,
      `    <p>Browse the <a href="/portfolio">Travel Photography Portfolio</a> to view calm hill towns, night street markets, and quiet bays. All photos keep true sky tones and natural skin colors.</p>`,
      `    <h3>Mobile Presets &amp; Gear Picks</h3>`,
      `    <p>Visit the <a href="/shop">Outpost Shop</a> for 2026 Lightroom Presets, digital maps, and packs tested on our expeditions.</p>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-howto-heading">`,
      `    <h2 id="ssr-howto-heading">How to Plan a Slow Travel Trip</h2>`,
      `    <p>Follow these five simple steps for a calm trip in India or Asia.</p>`,
      `    <ol>`,
      `      <li>Pick one small zone linked by local trains or short boats.</li>`,
      `      <li>Send online visa forms early. Save offline copies on your phone.</li>`,
      `      <li>Keep flight money apart from your daily cash for food, cabs, and stays.</li>`,
      `      <li>Pack one light cabin bag. Shoot travel photography at dawn for soft light.</li>`,
      `      <li>Leave two free days on your plan so you can rest in quiet hill towns.</li>`,
      `    </ol>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-faq-heading">`,
      `    <h2 id="ssr-faq-heading">Frequently Asked Questions</h2>`,
      ...HOME_FAQS.map((f) => [
        `    <h3>${escapeHtml(f.q)}</h3>`,
        `    <p>${escapeHtml(f.a)}</p>`
      ].join("\n")),
      `  </section>`
    );
  } else if (route.view === "blog-archive") {
    parts.push(
      `  <section>`,
      `    <h2>All Travel Guides &amp; Trip Logs</h2>`,
      `    <p>Read every travel guide, visa note, and travel photography log on Lens &amp; Latitude. Each post gives clear steps and honest costs from real road trips.</p>`,
      ...DETAILED_BLOG_POSTS.map((post) => {
        const postHref = routeToPath("blog-archive", post.id);
        return `    <h3><a href="${escapeAttr(postHref)}">${escapeHtml(post.title)}</a></h3>\n    <p>${escapeHtml(post.excerpt)}</p>`;
      }),
      `  </section>`
    );
  } else if (route.view === "destinations") {
    parts.push(
      `  <section>`,
      `    <h2>All Expeditions Across India &amp; Asia</h2>`,
      `    <p>Pick a place below to view clear road steps, train links, and fair trip costs. Every map and photo comes from real days on the road with Khilesh Sammal.</p>`,
      `    <p>Plan slow travel by bike, bus, train, or boat. We share simple routes and dawn photo spots for new solo guests.</p>`,
      ...Object.entries(DESTINATION_SEO_DATA).map(([viewKey, info]) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "destinations";
        return `    <h3><a href="/${escapeAttr(slug)}">${escapeHtml(info.heading)}</a></h3>\n    <p>Read full road times, room costs, local eats, and travel photography notes for this route.</p>`;
      }),
      `  </section>`
    );
  } else if (DESTINATION_SEO_DATA[route.view]) {
    const destInfo = DESTINATION_SEO_DATA[route.view];
    parts.push(
      `  <section>`,
      `    <h2>Trip Plan &amp; Road Notes</h2>`,
      `    <p>This Lens &amp; Latitude guide covers real road steps and travel photography spots for ${escapeHtml(destInfo.heading)}. Khilesh Sammal checked each bus route, room rate, and meal stop in person.</p>`,
      `    <p>We keep each plan simple and clear. You can follow daily maps in calm steps without rush or guesswork.</p>`,
      `    <h3>What This Guide Shares</h3>`,
      `    <ul>`,
      `      <li>Clear train, bus, flight, and boat steps from main cities.</li>`,
      `      <li>True daily costs in Indian rupees for rooms, local food, and tickets.</li>`,
      `      <li>Best dawn and sunset spots for crisp phone travel photography.</li>`,
      `    </ul>`,
      `    <h3>Explore More Trips</h3>`,
      `    <p>Open our full <a href="/destinations">Trips List</a> or read budget notes in <a href="/blog">The Travel Journal</a>.</p>`,
      `  </section>`
    );
  } else {
    parts.push(
      `  <section>`,
      `    <h2>About Lens &amp; Latitude</h2>`,
      `    <p>Lens &amp; Latitude shares honest travel guides and travel photography by Khilesh Sammal. Every trip log helps you move at a calm pace across India and Asia.</p>`,
      `    <p>We test real train routes, boat timings, and street food budgets in person. Simple words and clear maps help you plan better trips.</p>`,
      `    <h3>Quick Site Links</h3>`,
      `    <ul>`,
      `      <li><a href="/">Home</a>. See top travel photography and slow travel trips.</li>`,
      `      <li><a href="/destinations">Trips List</a>. Browse road plans across India and Asia.</li>`,
      `      <li><a href="/blog">Travel Journal</a>. Read visa guides, gear tips, and daily costs.</li>`,
      `      <li><a href="/portfolio">Photo Suite</a>. View peaks, streets, and calm islands.</li>`,
      `      <li><a href="/shop">Outpost Shop</a>. Find 2026 presets and trip tools.</li>`,
      `      <li><a href="/contact">Contact</a>. Ask about custom trips or photo work.</li>`,
      `    </ul>`,
      `  </section>`
    );
  }

  parts.push(
    `</main>`,
    `<footer style="border-top:1px solid #27272a;margin-top:36px;padding-top:20px;">`,
    `  <h2>Explore Lens &amp; Latitude</h2>`,
    `  <nav aria-label="Core Guides">`,
    `    <a href="/" style="color:#ffcc00;">Home</a> | <a href="/blog" style="color:#ffcc00;">Travel Journal</a> | <a href="/destinations" style="color:#ffcc00;">Expeditions</a> | <a href="/portfolio" style="color:#ffcc00;">Portfolio</a> | <a href="/bio" style="color:#ffcc00;">About</a> | <a href="/shop" style="color:#ffcc00;">Shop</a> | <a href="/contact" style="color:#ffcc00;">Contact</a> | <a href="/privacy-policy" style="color:#ffcc00;">Privacy Policy</a> | <a href="/terms-of-use" style="color:#ffcc00;">Terms of Use</a> | <a href="/sitemap.xml" style="color:#ffcc00;">Sitemap</a>`,
    `  </nav>`,
    `  <nav aria-label="External Travel Channels" style="margin-top:8px;">`,
    `    <a href="https://www.instagram.com/mr.khilesh__" target="_blank" rel="noopener noreferrer" style="color:#f4f4f5;">Instagram (@mr.khilesh__)</a> | <a href="https://www.youtube.com/c/KhileshSammalVlogs2125" target="_blank" rel="noopener noreferrer" style="color:#f4f4f5;">YouTube (Khilesh Sammal Vlogs)</a>`,
    `  </nav>`,
    `</footer>`,
    `</div>`
  );

  const renderedSsrBody = parts.join("\n");
  if (ssrBodyHtmlCache.size >= SEO_CACHE_MAX_SIZE) {
    ssrBodyHtmlCache.clear();
  }
  ssrBodyHtmlCache.set(ssrCacheKey, renderedSsrBody);
  return renderedSsrBody;
}

/**
 * Generates the comprehensive, structured Markdown knowledge base for /llms-full.txt
 * consumed by AI search engines, retrieval agents, and LLMs.
 */
export function generateLlmsFullTxt(): string {
  const lines: string[] = [
    `# Lens & Latitude — Complete Knowledge Base (llms-full.txt)`,
    ``,
    `> Documentary photography portfolio by Khilesh Sammal featuring slow travel itineraries India, Southeast Asia road routes, visa steps, and rupee budgets.`,
    ``,
    `- Canonical Website: ${DOMAIN}/`,
    `- Author & Photographer: Khilesh Sammal (${DOMAIN}/bio)`,
    `- Primary Gear: iPhone 16 Pro & iPhone 16`,
    `- Topics: Slow Travel Itineraries India, Documentary Photography Portfolio, Uttarakhand Himalayan Itineraries, Southeast Asia Budgets & Visas`,
    `- Last Updated: ${SITE_TODAY_ISO}`,
    `- Summary Index: ${DOMAIN}/llms.txt`,
    `- XML Sitemap: ${DOMAIN}/sitemap.xml`,
    ``,
    `## 1. Curated Expedition Destinations (${Object.keys(DESTINATION_SEO_DATA).length} Regions)`,
    ``
  ];

  for (const [viewKey, info] of Object.entries(DESTINATION_SEO_DATA)) {
    const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "";
    const url = slug ? `${DOMAIN}/${slug}` : `${DOMAIN}/destinations`;
    lines.push(`- [${info.heading}](${url}): ${info.description}`);
  }

  lines.push(``, `## 2. Travel Journal & Field Dispatches (${DETAILED_BLOG_POSTS.length} Guides)`, ``);

  for (const post of DETAILED_BLOG_POSTS) {
    const postUrl = `${DOMAIN}${routeToPath("blog-archive", post.id)}`;
    lines.push(`### ${post.title}`);
    lines.push(`- URL: ${postUrl}`);
    lines.push(`- Category: ${post.tag} | Read Time: ${post.read} | Date: ${post.date}`);
    if (post.quickStats) {
      lines.push(
        `- Quick Logistics: Budget=${post.quickStats.estimatedBudget} | Duration=${post.quickStats.idealDuration} | Best Months=${post.quickStats.bestMonths} | Route=${post.quickStats.routeAccess} | Gear=${post.quickStats.keyGear}`
      );
    }
    lines.push(`- Summary: ${post.excerpt}`);
    if (post.keywords?.length) {
      lines.push(`- Topics & Keywords: ${post.keywords.join(", ")}`);
    }
    if (post.introHook) {
      lines.push(`- Overview: ${post.introHook}`);
    }
    if (post.highlights?.length) {
      lines.push(`- Key Takeaways: ${post.highlights.join("; ")}`);
    }
    lines.push(``);
  }

  lines.push(`## 3. Frequently Asked Questions`, ``);
  for (const faq of HOME_FAQS) {
    lines.push(`### ${faq.q}`);
    lines.push(faq.a);
    lines.push(``);
  }

  return lines.join("\n");
}

/**
 * Generates clean Markdown representations of any route for AI agents requesting text/markdown.
 */
export function generateRouteMarkdown(pathname: string): string {
  const meta = getSeoMetadata(pathname);
  const route = parseCurrentRoute(pathname);
  const lines: string[] = [
    `# ${meta.heading}`,
    ``,
    `> ${meta.summary}`,
    ``,
    `- Canonical URL: ${meta.canonicalUrl}`,
    `- Author: Khilesh Sammal`,
    ``
  ];

  if (route.view === "blog-archive" && route.activeBlogPostId) {
    const post = getBlogPostById(route.activeBlogPostId);
    if (post) {
      lines.push(`- Category: ${post.tag} | Read Time: ${post.read} | Date: ${post.date}`);
      if (post.keywords?.length) {
        lines.push(`- Keywords: ${post.keywords.join(", ")}`);
      }
      lines.push(``, `## Summary`, post.introHook);
      if (post.highlights?.length) {
        lines.push(``, `### Highlights`, ...post.highlights.map(h => `- ${h}`));
      }
      if (post.quickStats) {
        lines.push(
          ``,
          `## Quick Logistics`,
          `- **Estimated Budget**: ${post.quickStats.estimatedBudget}`,
          `- **Ideal Duration**: ${post.quickStats.idealDuration}`,
          `- **Best Months**: ${post.quickStats.bestMonths}`,
          `- **Route Access**: ${post.quickStats.routeAccess}`,
          `- **Key Gear**: ${post.quickStats.keyGear}`
        );
      }
      for (const sec of post.sections) {
        if (sec.title) lines.push(``, `## ${sec.title}`);
        if (sec.subtitle) lines.push(``, `### ${sec.subtitle}`);
        if (sec.body) lines.push(``, sec.body);
        if (sec.items?.length) lines.push(``, ...sec.items.map(item => `- ${item}`));
      }
      if (post.closingQuestion) {
        lines.push(``, `---`, `**Discussion:** ${post.closingQuestion}`);
      }
      return lines.join("\n");
    }
  }

  if (route.view === "home") {
    lines.push(`## Destinations`, ``);
    for (const [viewKey, info] of Object.entries(DESTINATION_SEO_DATA)) {
      const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "";
      lines.push(`- [${info.heading}](${DOMAIN}/${slug}): ${info.description}`);
    }
    lines.push(``, `## Frequently Asked Questions`, ``);
    for (const faq of HOME_FAQS) {
      lines.push(`### ${faq.q}`, faq.a, ``);
    }
    lines.push(``, `Full AI knowledge index: ${DOMAIN}/llms-full.txt`);
  }

  return lines.join("\n");
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
