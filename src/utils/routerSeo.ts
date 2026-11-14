import { DETAILED_BLOG_POSTS } from "../blogData";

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
  | "bio";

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
  articleMeta?: {
    publishedTime: string;
    modifiedTime: string;
    section: string;
    author: string;
  };
}

const DOMAIN = "https://lensandlattitude.in";
const BRAND_SUFFIX = " | Lens & Latitude";
const SITE_TODAY_ISO = "2026-11-13";
const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const NOINDEX_ROBOTS = "noindex, nofollow";

const SOCIAL_PROFILES = [
  "https://www.instagram.com/mr.khilesh__",
  "https://www.youtube.com/c/KhileshSammalVlogs2125"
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
  if (desc.length < 120) {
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
};

export const DESTINATION_SEO_DATA: Record<string, { title: string; heading: string; description: string; image: string }> = {
  "thailand-diaries": {
    title: "Thailand Diaries — Phuket & Island Guide | Lens & Latitude",
    heading: "Thailand Diaries — Phuket & SE Asia Expeditions",
    description: "Explore Khilesh Sammal's 5-day Thailand travel guide covering Phuket coastal routes, Ramada Plaza stays, island ferries, and field photography.",
    image: "https://images.unsplash.com/photo-1681459878397-14dc6d270fe4?auto=format&fit=crop&w=1200&q=80"
  },
  "malaysia-expedition": {
    title: "Malaysia Expedition — KL & Penang Guide | Lens & Latitude",
    heading: "The Malaysia Expedition — Kuala Lumpur & Penang",
    description: "Visual travel dossier across Kuala Lumpur, Petronas Twin Towers, Batu Caves, and Penang street food culture with rail and island logistics.",
    image: "https://images.unsplash.com/photo-1580496297468-1e05179cfd81?auto=format&fit=crop&w=1200&q=80"
  },
  "amritsar-expedition": {
    title: "Amritsar Trail — Golden Temple & Heritage | Lens & Latitude",
    heading: "Amritsar Cultural Trail — Golden Temple & Heritage",
    description: "Experience the serenity of the Golden Temple, Wagah Border ceremony, Partition Museum, and authentic Punjabi culinary trails in Amritsar.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80"
  },
  "kerala-expedition": {
    title: "Kerala Backwaters & Munnar Tea Trails | Lens & Latitude",
    heading: "Kerala Backwaters & Munnar Tea Trails",
    description: "Alleppey houseboat cruises, Fort Kochi heritage walks, and mist-covered Munnar tea plantation photography across God's Own Country.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80"
  },
  "patal-bhuvaneshwar-expedition": {
    title: "Patal Bhuvaneshwar Cave Temple Guide | Lens & Latitude",
    heading: "Patal Bhuvaneshwar — Sacred Cave Temple Expedition",
    description: "Journey into the subterranean limestone cave temple in the Kumaon Himalayas, with Kathgodam transit tips, cave timings, and local folklore.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80"
  },
  "rishikesh-expedition": {
    title: "Rishikesh Yoga & River Rafting Guide | Lens & Latitude",
    heading: "Rishikesh Yoga & White Water Rafting Expedition",
    description: "Witness evening Ganga Aarti, cross Laxman Jhula, ride Ganga rapids, and explore peaceful Himalayan riverside retreats in Rishikesh.",
    image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80"
  },
  "goa-expedition": {
    title: "Goa Coastal & Heritage Trail | Lens & Latitude",
    heading: "Goa Coastal & Heritage Trail",
    description: "Explore Old Goa Latin quarters, colorful Fontainhas lanes, quiet South & North Goa beaches, and golden-hour coastal photography.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80"
  },
  "vietnam-expedition": {
    title: "Vietnam Expedition — Hanoi & Ha Long Bay | Lens & Latitude",
    heading: "Vietnam Expedition — Saigon, Hanoi, Ha Long & Ninh Binh",
    description: "Complete 9-day Vietnam itinerary covering Ho Chi Minh City, Hanoi Old Quarter, Ha Long Bay overnight cruise, and Ninh Binh limestone karsts.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80"
  },
  "mulki-expedition": {
    title: "Mulki Surfing & River Kayaking Guide | Lens & Latitude",
    heading: "Mulki Surfing & River Kayaking Expedition",
    description: "Catch clean morning swells on Karnataka's coast, kayak through calm Shambhavi river mangroves, and unwind in coastal surf camps at Mulki.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80"
  },
  "andaman-expedition": {
    title: "Andaman Islands & Radhanagar Guide | Lens & Latitude",
    heading: "Andaman Islands — Radhanagar Beach & Coral Reefs",
    description: "Scuba diving in Havelock Island, bioluminescent night kayaking, Neil Island coral reefs, and sunset photography along Radhanagar Beach.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80"
  },
  "philippines-expedition": {
    title: "Philippines Island Hopping Guide | Lens & Latitude",
    heading: "Philippines Island Hopping Expedition",
    description: "El Nido emerald lagoons, Coron reef and wreck diving, and slow island-hopping logistics across the Palawan and Philippine archipelago.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80"
  },
  "nepal-expedition": {
    title: "Nepal Himalayan Heights — Pokhara Guide | Lens & Latitude",
    heading: "Nepal Himalayan Heights — Kathmandu & Pokhara",
    description: "Annapurna sunrise vistas, Phewa Lake serenity, Kathmandu Valley heritage stupas, and Himalayan mountain road logistics across Nepal.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80"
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
  if (DUPLICATE_TOPIC_REDIRECTS[lower]) return true;

  if (lower.startsWith("/blog/")) {
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length === 2) {
      return DETAILED_BLOG_POSTS.some(p => p.id === parts[1]);
    }
    return false;
  }

  // Root-level article slugs (e.g. /thailand-trip-cost-from-india)
  const rootParts = cleanPath.split("/").filter(Boolean);
  if (rootParts.length === 1) {
    const rootSlug = rootParts[0].toLowerCase();
    if (DETAILED_BLOG_POSTS.some(p => p.rootSlug && p.id.toLowerCase() === rootSlug)) {
      return true;
    }
  }

  if (
    lower.startsWith("/destination/") ||
    lower.startsWith("/expedition/") ||
    lower.startsWith("/destinations/") ||
    lower.startsWith("/expeditions/")
  ) {
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length === 2) {
      return Boolean(DESTINATION_SLUGS[parts[1].toLowerCase()]);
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
  const redirectTarget = DUPLICATE_TOPIC_REDIRECTS[cleanPath.toLowerCase()];
  if (redirectTarget) {
    cleanPath = redirectTarget;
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
    } else {
      const blogSlug = parts[1];
      const post = DETAILED_BLOG_POSTS.find(p => p.id === blogSlug);
      return {
        view: "blog-archive",
        activeBlogPostId: post ? post.id : blogSlug
      };
    }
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

  // Match root-level blog post URLs (e.g. /thailand-trip-cost-from-india)
  const rootParts = cleanPath.split("/").filter(Boolean);
  if (rootParts.length === 1) {
    const candidateSlug = rootParts[0].toLowerCase();
    const matchedRootPost = DETAILED_BLOG_POSTS.find(
      p => p.rootSlug && p.id.toLowerCase() === candidateSlug
    );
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
  if (view === "blog-archive") {
    if (!activeBlogPostId) return "/blog";
    const matchedPost = DETAILED_BLOG_POSTS.find(p => p.id === activeBlogPostId);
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

/**
 * Generate complete SEO Metadata and JSON-LD for any route pathname or view
 */
export function getSeoMetadata(pathnameOrView: string | AppView, activeBlogPostId?: string | null): SeoMetadata {
  const isPathInput = typeof pathnameOrView === "string" && (pathnameOrView.startsWith("/") || pathnameOrView === "");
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
  let description = "Lens & Latitude by Khilesh Sammal — Documentary travel stories, slow-travel itineraries across India & Southeast Asia, and expedition field photography.";
  let canonicalPath = routeToPath(view, blogId);
  let ogImage = `${DOMAIN}/og-image.jpg`;
  let ogType: "website" | "article" | "profile" = "website";
  let robots = INDEX_ROBOTS;
  let heading = "Lens & Latitude — Travel Photography & Expeditions";
  let summary = description;
  let articleMeta: SeoMetadata["articleMeta"];

  const authorRef = {
    "@type": "Person",
    "@id": `${DOMAIN}/#author`,
    "name": "Khilesh Sammal",
    "url": `${DOMAIN}/bio`,
    "sameAs": SOCIAL_PROFILES
  };

  const orgSchema = {
    "@type": "Organization",
    "@id": `${DOMAIN}/#organization`,
    "name": "Lens & Latitude",
    "url": `${DOMAIN}/`,
    "logo": {
      "@type": "ImageObject",
      "@id": `${DOMAIN}/#logo`,
      "url": `${DOMAIN}/logo.png`,
      "contentUrl": `${DOMAIN}/logo.png`,
      "caption": "Lens & Latitude Logo",
      "width": 512,
      "height": 512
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
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` }
          ]
        }
      ]
    };
  } else if (view === "shop") {
    title = "Traveler's Outpost — Journals & Maps | Lens & Latitude";
    description = "Explore field journals, slow-travel route blueprints, Lightroom film presets, and expedition consultations crafted on trail by Khilesh Sammal.";
    ogImage = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80";
    heading = "The Traveler's Outpost — Expedition Provisions";
    summary = description;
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
  } else if (view === "contact") {
    title = "Contact & Custom Expedition Inquiries | Lens & Latitude";
    description = "Get in touch with Khilesh Sammal for custom expedition planning, photography mentorship, brand collaborations, and tailored Asia travel blueprints.";
    heading = "Contact & Expedition Inquiries";
    summary = description;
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
    ogImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80";
    heading = "About Khilesh Sammal";
    summary = description;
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
      const post = DETAILED_BLOG_POSTS.find(p => p.id === blogId);
      if (post) {
        const postPath = routeToPath("blog-archive", post.id);
        const postCanonicalUrl = `${DOMAIN}${postPath}`;
        canonicalPath = postPath;
        const { published, modified } = toIsoSeoDates(post.date);
        const rawTextForCount = [
          post.title,
          post.excerpt,
          post.introHook,
          ...(post.highlights || []),
          ...post.sections.flatMap(s => [s.title || "", s.subtitle || "", s.body || "", ...(s.items || [])]),
          post.closingQuestion || ""
        ].join(" ").trim();
        const computedWordCount = Math.max(250, rawTextForCount.split(/\s+/).filter(Boolean).length);
        ogType = "article";
        title = formatSeoTitle(post.seoTitle || `${post.title}${BRAND_SUFFIX}`);
        description = formatSeoDescription(post.excerpt);
        ogImage = post.img;
        heading = post.title;
        summary = post.excerpt;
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
              "inLanguage": "en-US",
              "keywords": post.tag,
              "articleSection": post.tag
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
          "url": `${DOMAIN}${canonicalPath}`,
          "image": destInfo.image,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` },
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

  return {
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
    articleMeta
  };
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
export function injectSeoTagsIntoHtml(htmlTemplate: string, pathname: string): string {
  const meta = getSeoMetadata(pathname);
  const route = parseCurrentRoute(pathname);
  const matchedPost =
    route.view === "blog-archive" && route.activeBlogPostId
      ? DETAILED_BLOG_POSTS.find(p => p.id === route.activeBlogPostId) || null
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

  // Strip any stale article:* OG tags and inject cleanly when serving an article
  modified = modified.replace(/\s*<meta\s+property="article:(?:published_time|modified_time|section|author)"\s+content="[^"]*"\s*\/?>/gi, "");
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
    const jsonLdTag = `<script id="dynamic-jsonld" type="application/ld+json">${JSON.stringify(meta.schemaData)}</script>`;
    if (existingJsonLdRegex.test(modified)) {
      modified = modified.replace(existingJsonLdRegex, jsonLdTag);
    } else {
      modified = modified.replace("</head>", `    ${jsonLdTag}\n  </head>`);
    }
  } else if (existingJsonLdRegex.test(modified)) {
    modified = modified.replace(existingJsonLdRegex, "");
  }

  // Inject route-accurate semantic <noscript> summary & internal discovery links for static HTML crawlers
  const noscriptBodyParts: string[] = [
    `<main>`,
    `  <h1>${escapeHtml(meta.heading)}</h1>`,
    `  <p>${escapeHtml(meta.summary)}</p>`
  ];
  if (matchedPost) {
    noscriptBodyParts.push(`  <p>${escapeHtml(matchedPost.introHook)}</p>`);
    if (matchedPost.highlights?.length) {
      noscriptBodyParts.push(`  <ul>${matchedPost.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`);
    }
    for (const sec of matchedPost.sections) {
      if (sec.title) noscriptBodyParts.push(`  <h2>${escapeHtml(sec.title)}</h2>`);
      if (sec.body) noscriptBodyParts.push(`  <p>${escapeHtml(sec.body)}</p>`);
    }
  }
  noscriptBodyParts.push(
    `  <nav aria-label="Core Guides">`,
    `    <a href="/">Home</a> | <a href="/blog">Journal</a> | <a href="/destinations">Destinations</a> | <a href="/thailand-trip-cost-from-india">Thailand Guide</a> | <a href="/malaysia-entry-requirements-for-indians">Malaysia Guide</a> | <a href="/vietnam-visa-guide-for-indians">Vietnam Guide</a> | <a href="/sitemap.xml">Sitemap</a>`,
    `  </nav>`,
    `</main>`
  );
  const noscriptBlock = `<noscript>\n${noscriptBodyParts.join("\n")}\n</noscript>`;
  modified = modified.replace(/<div id="root"><\/div>(?:\s*<noscript>[\s\S]*?<\/noscript>)?/i, `<div id="root"></div>\n    ${noscriptBlock}`);

  return modified;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
