import { BLOG_POST_SUMMARIES } from "../data/blogSummaries";
import { getBlogSummaryById, getRootSlugSummary } from "./postSummaryIndex";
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
  | "faq"
  | "thailand-diaries"
  | "thailand-2026-expedition"
  | "malaysia-expedition"
  | "amritsar-expedition"
  | "kerala-expedition"
  | "patal-bhuvaneshwar-expedition"
  | "rishikesh-expedition"
  | "delhi-expedition"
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
  geoMeta?: {
    region: string;
    placename: string;
    latitude: number;
    longitude: number;
  };
  articleMeta?: {
    publishedTime: string;
    modifiedTime: string;
    section: string;
    author: string;
  };
}

export const DOMAIN = "https://lensandlattitude.in";

// Pre-indexed Sets for fast O(1) destination grouping during SSR HTML generation
export const INDIA_EXPEDITION_KEYS = new Set<string>([
  "amritsar-expedition",
  "kerala-expedition",
  "patal-bhuvaneshwar-expedition",
  "rishikesh-expedition",
  "delhi-expedition",
  "goa-expedition",
  "mulki-expedition",
  "andaman-expedition",
]);
export const ASIA_EXPEDITION_KEYS = new Set<string>([
  "thailand-diaries",
  "thailand-2026-expedition",
  "malaysia-expedition",
  "vietnam-expedition",
  "philippines-expedition",
  "nepal-expedition",
]);
const BRAND_SUFFIX = " | Lens & Latitude";
export const SITE_TODAY_ISO = "2026-12-26";
const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const NOINDEX_ROBOTS = "noindex, nofollow";

const SOCIAL_PROFILES = [
  "https://www.instagram.com/mr.khilesh__",
  "https://www.youtube.com/c/KhileshSammalVlogs2125"
];

export const HOME_FAQS = [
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
  },
  {
    q: "How should I handle currency exchange and payments abroad?",
    a: "Avoid airport exchange counters for large sums since their rates carry the widest markup. Carry a small amount of local cash for first transfers, exchange the rest at reputed city counters (like SuperRich in Bangkok or gold shops in Vietnam), and keep a zero-forex debit or credit card as backup. Always choose to pay in the local currency rather than INR when a card terminal offers conversion, and carry small notes for street food, buses, and tuk-tuks."
  },
  {
    q: "What visa and entry rules should I check before flying?",
    a: "Entry rules vary by destination and change often, so always verify official government portals before booking. Make sure your passport has at least 6 months of validity and 2 blank pages, keep a confirmed return or onward ticket, and carry proof of accommodation and funds. For Southeast Asia, remember required digital arrival forms—such as the Thailand Digital Arrival Card (TDAC) and Malaysia Digital Arrival Card (MDAC)—and apply for Vietnam e-Visas at least 7–10 working days before departure."
  },
  {
    q: "Should I buy a local SIM or an eSIM before landing?",
    a: "If your phone supports eSIM, installing a regional data plan before you fly lets you land with maps, ride-hailing apps, and hotel pins working right away. For heavier daily data or local phone numbers, buying a tourist SIM inside the city (or at official airport kiosks) is usually cheaper. Keep your home SIM active only for incoming bank OTPs with data roaming switched off."
  },
  {
    q: "Do I need travel insurance and medical coverage for Asia trips?",
    a: "Yes—always carry travel insurance that covers emergency medical care, hospital evacuation, flight delays, and baggage loss. If you plan to rent a scooter, hike at altitude, or snorkel offshore, verify that those activities are explicitly covered and carry a valid driving license plus an International Driving Permit (IDP) for scooters. Save offline PDF copies of your policy, passport, and visas on your phone and in cloud email."
  },
  {
    q: "What photography gear and drone rules should travellers follow?",
    a: "Pack camera bodies, drones, and lithium batteries in your cabin bag—airlines prohibit loose power banks and spare batteries in checked luggage. Power banks over 100Wh (roughly 27,000mAh) typically need airline approval, and many heritage temples, museums, and indoor sites ban tripods, flash, or drones. Always ask permission before photographing locals up close, dress modestly in sacred spaces, and register drones ahead of time where countries require permits (Thailand, Vietnam, and Malaysia all enforce strict drone rules)."
  },
  {
    q: "How do I back up photos and protect gear on rainy or coastal trips?",
    a: "Carry a lightweight dry bag or zip-lock pouch for phone and camera protection during boat transfers, ferry crossings, and monsoon downpours. Back up photos every night to cloud storage over hotel Wi-Fi or onto a small SSD/OTG drive so a lost phone never wipes a whole trip. Bring a universal travel adapter, a compact 10,000–20,000mAh power bank, and a microfiber cloth for sea spray and lens fog."
  },
  {
    q: "How do I pack under 7kg for budget flights?",
    a: "Low-cost carriers across India and Southeast Asia weigh carry-on bags strictly at the gate, so aim for a 30–40L soft backpack rather than a heavy hard-shell trolley. Pack 4–5 quick-dry tops, 2 lightweight bottoms, one versatile jacket or rain shell, and wear your bulkiest shoes on the flight. Keep toiletries under 100ml in a clear zip bag and skip extra gadgets you will not use every day."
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
 * Estimates Google SERP snippet pixel width (~Arial 14px) so meta descriptions
 * never trigger desktop pixel-width truncation warnings (~920px+ threshold).
 */
function estimateSeoDescriptionPx(text: string): number {
  let px = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if ("MW@%mw#&".includes(ch)) px += 11.2;
    else if ("ijlI1!|.,:;'\"` ".includes(ch)) px += 3.6;
    else if ("frt()[]{}-/\\".includes(ch)) px += 5.0;
    else if (ch >= "A" && ch <= "Z") px += 9.5;
    else px += 7.3;
  }
  return Math.round(px);
}

/**
 * Formats <meta name="description"> to stay within search engine ideal limits
 * (105–134 characters and <= 880px) so snippets never truncate in search results.
 */
function formatSeoDescription(rawDesc: string, minPadSuffix = " Guides & real routes on Lens & Latitude."): string {
  let desc = rawDesc.replace(/\s+/g, " ").trim();
  if (desc.length < 95) {
    desc = `${desc.replace(/\.$/, "")}.${minPadSuffix}`;
  }
  if (desc.length <= 134 && estimateSeoDescriptionPx(desc) <= 880) {
    return desc;
  }

  // Prefer ending cleanly at a sentence boundary when within safe length/pixel bounds
  const candidates = desc.slice(0, 134);
  const lastPeriod = candidates.lastIndexOf(". ");
  if (lastPeriod >= 95 && estimateSeoDescriptionPx(candidates.slice(0, lastPeriod + 1)) <= 880) {
    return candidates.slice(0, lastPeriod + 1).trim();
  }

  // Otherwise shrink word-by-word until both char count <= 132 and pixel width <= 875px
  const words = desc.split(" ");
  let built = "";
  for (const w of words) {
    const next = built ? `${built} ${w}` : w;
    if (next.length > 131 || estimateSeoDescriptionPx(`${next}.`) > 875) {
      break;
    }
    built = next;
  }

  let cleaned = (built || desc.slice(0, 128))
    .replace(/[,;:\-–—&]+$/, "")
    .replace(/\b(?:to|for|of|in|the|and|a|an|with|by|on|from|your|or|as|at)$/i, "")
    .replace(/[,;:\-–—&\s]+$/, "")
    .trim();

  if (!/[.!?]$/.test(cleaned)) {
    cleaned = `${cleaned}.`;
  }
  return cleaned;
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
  "thailand-2026": "thailand-2026-expedition",
  "thailand-2026-expedition": "thailand-2026-expedition",
  "thailand-dec-2026": "thailand-2026-expedition",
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
  "delhi": "delhi-expedition",
  "delhi-expedition": "delhi-expedition",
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
  "faq": "faq",
  "bio": "bio",
  "portfolio": "portfolio",
  "destinations": "destinations",
  "thailand-diaries": "destination/thailand",
  "thailand-2026-expedition": "destination/thailand-2026",
  "malaysia-expedition": "destination/malaysia",
  "amritsar-expedition": "destination/amritsar",
  "kerala-expedition": "destination/kerala",
  "patal-bhuvaneshwar-expedition": "destination/patal-bhuvaneshwar",
  "rishikesh-expedition": "destination/rishikesh",
  "delhi-expedition": "destination/delhi",
  "goa-expedition": "destination/goa",
  "vietnam-expedition": "destination/vietnam",
  "mulki-expedition": "destination/mulki",
  "andaman-expedition": "destination/andaman",
  "philippines-expedition": "destination/philippines",
  "nepal-expedition": "destination/nepal",
  "admin-portal": "admin",
  "admin-newsletter": "admin/newsletter",
};

export interface DestinationSeoEntry {
  title: string;
  heading: string;
  description: string;
  image: string;
  keywords: string[];
  duration: string;
  budgetInr: string;
  routeSummary: string;
  highlights: string[];
  geo: {
    countryCode: string;
    region: string;
    placename: string;
    latitude: number;
    longitude: number;
  };
  faqs: Array<{ q: string; a: string }>;
}

export const DESTINATION_SEO_DATA: Record<string, DestinationSeoEntry> = {
  "thailand-diaries": {
    title: "Thailand Diaries 2025 — Phuket & Phi Phi | Lens & Latitude",
    heading: "Thailand Diaries 2025 — Phuket & Phi Phi Expedition",
    description: "Explore Khilesh Sammal's 5-day 2025 Thailand travel guide covering Phuket coastal routes, Ramada Plaza stays, Phi Phi island ferries, and field photography.",
    image: "https://images.unsplash.com/photo-1681459878397-14dc6d270fe4?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["thailand itinerary from india", "phuket 5 day travel guide", "thailand island hopping", "thailand budget trip", "southeast asia slow travel"],
    duration: "P5D",
    budgetInr: "95000",
    routeSummary: "Delhi → Phuket (HKT) → Phi Phi Islands → James Bond Island → Delhi",
    highlights: ["Old Phuket Town", "Maya Bay & Pileh Lagoon", "Big Buddha & Bangla Road", "Phang Nga Bay"],
    geo: { countryCode: "TH", region: "TH-83", placename: "Phuket, Thailand", latitude: 7.8804, longitude: 98.3923 },
    faqs: [
      { q: "What is the total budget for the 5-day Phuket Thailand Diaries 2025 trip?", a: "The complete 5-day Phuket and island-hopping trip budget was ₹95,000, covering flights (₹35,000), Ramada Plaza Chao Fah stay (₹9,000), island tours, spas, SIM/insurance, and local THB expenses." },
      { q: "Which islands and landmarks are included in this Phuket itinerary?", a: "The route covers Old Phuket Town, Maya Bay and Pileh Lagoon in Phi Phi, Big Buddha, Bangla Road Patong, and James Bond Island in Phang Nga Bay." },
      { q: "Where did the trip stay in Phuket?", a: "Base accommodation was Ramada Plaza by Wyndham Chao Fah in Phuket." }
    ]
  },
  "thailand-2026-expedition": {
    title: "Thailand Dec 2026 — Bangkok & Koh Chang | Lens & Latitude",
    heading: "Thailand Expedition Dec 2026 — Bangkok, Koh Chang & Pattaya",
    description: "8-day Dec 2026 Thailand itinerary from CCU covering Bangkok, Koh Chang snorkeling, Pattaya, ₹20k/pax flights, Agoda eSIM, hotels & expense ledger.",
    image: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["thailand dec 2026 itinerary", "ccu to bangkok koh chang pattaya", "koh chang 3 nights itinerary", "thailand trip budget inr", "bangkok koh chang pattaya route"],
    duration: "P8D",
    budgetInr: "92841",
    routeSummary: "CCU → Bangkok (2N) → Koh Chang (3N) → Pattaya (1N) → Bangkok (1N) → Delhi / CCU",
    highlights: ["The Royal River Hotel & ICONSIAM", "Koh Chang Thai Garden Hill Resort & 3/4 Island Snorkeling", "Day 1 & Day 3 Scooty Loop", "XQ Pattaya & Silom Heritage Hotel"],
    geo: { countryCode: "TH", region: "TH-23", placename: "Bangkok, Koh Chang & Pattaya, Thailand", latitude: 12.0642, longitude: 102.3137 },
    faqs: [
      { q: "What is the total expense in INR for the Dec 2026 Thailand expedition for 2 persons?", a: "Using a standardized rate of 1 THB = ₹2.78 INR, the 8-day trip totals ₹92,841 for 2 persons (₹46,421 per person), including ₹40,000 flights, ₹22,350 hotels, ₹10,338 transfers, ₹10,703 dinner budget, ₹6,950 activities, ₹1,700 Policybazaar insurance, and ₹800 Agoda eSIMs." },
      { q: "How much does the Agoda eSIM and flights cost for Thailand Dec 2026?", a: "Round-trip flights cost ₹20,000 per person (returning via Air India BKK to Delhi and morning BKK to CCU), and Agoda eSIMs cost ₹400 per person for 10 days with 2 GB/day data." },
      { q: "When is scooty rental planned in Koh Chang?", a: "Scooty is rented on Day 1 (Dec 10) and Day 3 (Dec 12) at ₹556/day (200 THB/day), while Day 2 (Dec 11) is dedicated to the 3/4 Island Snorkeling boat tour." }
    ]
  },
  "malaysia-expedition": {
    title: "Malaysia Expedition 2025 — KL & Langkawi | Lens & Latitude",
    heading: "The Malaysia Expedition 2025 — Kuala Lumpur & Langkawi",
    description: "Visual travel dossier across Kuala Lumpur, Petronas Twin Towers, Batu Caves, and Langkawi Kilim Geoforest Park with flights, hotels, and budget breakdown.",
    image: "https://images.unsplash.com/photo-1580496297468-1e05179cfd81?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["malaysia travel itinerary", "kuala lumpur and langkawi guide", "malaysia budget from india", "batu caves kuala lumpur", "malaysia slow travel"],
    duration: "P8D",
    budgetInr: "90000",
    routeSummary: "Delhi → Kolkata → Kuala Lumpur → Langkawi → Kuala Lumpur → Kolkata → Delhi",
    highlights: ["Petronas Twin Towers & KLCC Aquaria", "Batu Caves", "Kilim Geoforest Mangrove Safari", "Upper View Regalia & Ramada Encore Chinatown"],
    geo: { countryCode: "MY", region: "MY-14", placename: "Kuala Lumpur & Langkawi, Malaysia", latitude: 3.1390, longitude: 101.6869 },
    faqs: [
      { q: "What was the total cost for the 8-day July 2025 Malaysia trip from India?", a: "The total outlay was ₹90,000, including ₹35,000 multi-leg flights (AirAsia CCU-KUL and domestic KL-Langkawi), ₹12,000 stays, ₹40,000 currency exchange (1,950 MYR), and ₹3,600 Policybazaar travel insurance & essentials." },
      { q: "Which hotels were booked in Kuala Lumpur and Langkawi?", a: "Stays included Ramada Encore by Wyndham Chinatown (KL), Goldsands Hotel (Kuah, Langkawi), and Upper View Regalia (KL)." },
      { q: "What are the top food stops on this Malaysia itinerary?", a: "Recommended restaurants include Alibaba and 41 Dishes in KL, Little India in Kuah Langkawi, and Adyar Ananda Bhavan in Kuala Lumpur." }
    ]
  },
  "amritsar-expedition": {
    title: "Amritsar Trail 2025 — Golden Temple | Lens & Latitude",
    heading: "Amritsar Cultural Trail 2025 — Golden Temple & Heritage",
    description: "Experience Sri Harmandir Sahib, Attari-Wagah Border ceremony, Gobindgarh Fort, and authentic Amritsari dhabas on a ₹15,000 high-efficiency blueprint.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["amritsar travel itinerary", "golden temple photography guide", "wagah border ceremony timings", "punjab heritage travel", "slow travel itineraries India"],
    duration: "P5D",
    budgetInr: "15000",
    routeSummary: "Delhi (Night Train) → Amritsar → Attari-Wagah Border → Amritsar (Volvo Bus) → Delhi",
    highlights: ["Sri Harmandir Sahib Golden Temple", "Attari-Wagah Border Beating Retreat", "Gobindgarh Fort", "Kesar Da Dhaba & Bharawan Da Dhaba"],
    geo: { countryCode: "IN", region: "IN-PB", placename: "Amritsar, Punjab, India", latitude: 31.6340, longitude: 74.8723 },
    faqs: [
      { q: "How much does a 4-day Amritsar trip from Delhi cost?", a: "Sharing a room at Ramada by Wyndham Amritsar and combining an IRCTC 3AC overnight train with a return RedBus Volvo AC sleeper bus keeps the budget at ₹15,000 per person." },
      { q: "What time should you leave for the Wagah Border ceremony?", a: "Leave central Amritsar by 3:00 PM on scooty to clear traffic and reach the Attari-Wagah Border comfortably by 5:00 PM." },
      { q: "Which local restaurants in Amritsar are must-visits?", a: "Kesar Da Dhaba, Bharawan Da Dhaba, Bhai Kulwant Singh Kulchawale, Kulcha Land, and Gianni/Ahuja Lassi spots." }
    ]
  },
  "kerala-expedition": {
    title: "Kerala & Kanyakumari 2025 Itinerary | Lens & Latitude",
    heading: "Kerala & Kanyakumari 2025 — Varkala Cliffs & Southern Tip",
    description: "7-day Dec 2025 coastal itinerary from Delhi to Trivandrum, Varkala cliff stays, Jatayu Earth's Center, Kappil Beach, and Kanyakumari border scooty run.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["kerala kanyakumari 2025 itinerary", "varkala cliff beach resort", "trivandrum padmanabhaswamy jatayu route", "kanyakumari scooty day trip", "slow travel itineraries India"],
    duration: "P7D",
    budgetInr: "45000",
    routeSummary: "Delhi (DEL) → Trivandrum (TRV) → Varkala (3N) → Trivandrum → Kanyakumari → Delhi",
    highlights: ["Shree Padmanabhaswamy Temple", "Elixir Cliff Beach Resort Varkala", "Jatayu Earth's Center & Kappil Beach", "Kanyakumari Three-Seas Confluence"],
    geo: { countryCode: "IN", region: "IN-KL", placename: "Trivandrum, Varkala & Kanyakumari, South India", latitude: 8.7379, longitude: 76.7163 },
    faqs: [
      { q: "What is the per-person budget for the 2025 Kerala & Kanyakumari itinerary?", a: "The twin-sharing 7-day itinerary totals ₹45,000 per person including DEL-TRV flights (₹22,000), Elixir Cliff Beach Resort & Hotel Saj Lucia stays (₹10,750), rail/scooty rentals, and Kerala Sadhya meals." },
      { q: "Can you do Kanyakumari as a scooty day trip from Trivandrum?", a: "Yes, departing Hotel Saj Lucia in Trivandrum at 6:00 AM covers the ~85-90 km ride each way to Kumari Amman Temple and the three-seas confluence comfortably before returning the same evening." },
      { q: "Where are the best stays in Varkala and Trivandrum on this route?", a: "Elixir Cliff Beach Resort & Spa on Varkala Cliff and Hotel Saj Lucia in central Trivandrum." }
    ]
  },
  "patal-bhuvaneshwar-expedition": {
    title: "Patal Bhuvaneshwar Cave Guide 2025 | Lens & Latitude",
    heading: "Patal Bhuvaneshwar 2025 — Kumaon Cave Loop",
    description: "5-day 2025 mountain scooty loop from Haldwani & Kathgodam across Nainital, Kainchi Dham, Patal Bhuvaneshwar cave temple, and Jageshwar Dham.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["patal bhuvaneshwar cave temple", "patal bhuvaneshwar timings and route", "kathgodam to pithoragarh", "kumaon slow travel", "slow travel itineraries India"],
    duration: "P5D",
    budgetInr: "20500",
    routeSummary: "Haldwani / Kathgodam → Nainital → Kainchi Dham → Patal Bhuvaneshwar → Jageshwar → Almora → Nainital → Haldwani",
    highlights: ["Kainchi Dham Ashram", "Patal Bhuvaneshwar Limestone Cave", "Jageshwar Dham Temples", "Kathgodam Bike Rental Loop"],
    geo: { countryCode: "IN", region: "IN-UT", placename: "Patal Bhuvaneshwar & Kumaon, Uttarakhand, India", latitude: 29.7544, longitude: 80.0897 },
    faqs: [
      { q: "How much does the 5-day Patal Bhuvaneshwar scooty trip cost?", a: "The complete 5-day Kumaon loop costs ₹20,500 per person, covering 4 nights stay (₹14,000), Kathgodam two-wheeler rental & fuel (₹2,500), food trails (₹3,500), and cave guide fees (₹500)." },
      { q: "Should you visit the Patal Bhuvaneshwar cave on the arrival evening or next morning?", a: "Arrive in Patal Bhuvaneshwar on Day 2 to rest at Hotel Moon or BN Resort after the long highway drive from Kainchi Dham, then enter the cave for morning darshan at 8:00 AM on Day 3." },
      { q: "Where can you rent a scooty or motorcycle in Kathgodam?", a: "Rent serviced mountain bikes or scooties directly at Kathgodam railhead via Uttarakhand Bike Rental." }
    ]
  },
  "rishikesh-expedition": {
    title: "Rishikesh & Mussoorie Guide 2025 | Lens & Latitude",
    heading: "Rishikesh & Mussoorie 2025 — Ganges & Himalayan Foothills",
    description: "4-day 2025 Uttarakhand itinerary from Delhi covering Haridwar, Triveni Ghat Ganga Aarti, Rishikesh river rafting, Landour Bakehouse, and Dehradun.",
    image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["rishikesh travel guide", "rishikesh river rafting cost", "ganga aarti triveni ghat timings", "uttarakhand weekend trip", "slow travel itineraries India"],
    duration: "P4D",
    budgetInr: "15000",
    routeSummary: "Delhi → Haridwar → Rishikesh → Dehradun → Mussoorie / Landour → Dehradun → Delhi",
    highlights: ["Triveni Ghat Ganga Aarti", "Ganges White-Water Rafting", "Landour Bakehouse & Lal Tibba", "Char Dukan & Kempty Falls"],
    geo: { countryCode: "IN", region: "IN-UT", placename: "Rishikesh, Landour & Dehradun, Uttarakhand, India", latitude: 30.1033, longitude: 78.2948 },
    faqs: [
      { q: "What is the total budget for the 4-day Rishikesh & Mussoorie circuit?", a: "The complete 4-day loop from Delhi totals ₹15,000 per person including RedBus coach fares (₹2,500), 3 nights accommodation (₹6,000), scooty hire & fuel (₹1,000), Landour food trails (₹2,500), and rafting captures (₹500)." },
      { q: "How do you combine Rishikesh rafting and Landour in one weekend trip?", a: "Raft in Rishikesh on Day 2 morning, take an auto to Dehradun to rent a scooty up to Mussoorie by evening, and catch sunrise at Lal Tibba and Landour Bakehouse on Day 3." },
      { q: "Where can you watch evening Ganga Aarti in Rishikesh?", a: "Evening Ganga Aarti is attended at Triveni Ghat on Day 1 after an afternoon Mansa Devi stopover in Haridwar." }
    ]
  },
  "delhi-expedition": {
    title: "Delhi Heritage & Food Trail Guide | Lens & Latitude",
    heading: "Delhi Heritage & Food Trail — Akshardham, Qutub Minar & CP",
    description: "2–3 day Metro-friendly Delhi itinerary covering Swaminarayan Akshardham, Qutub Minar, Gurudwara Bangla Sahib, Connaught Place cafes, Humayun's Tomb, and Chandni Chowk.",
    image: `${DOMAIN}/assets/aistudio/delhi_akshardham.jpg`,
    keywords: ["delhi itinerary 2 days", "places to visit in delhi", "akshardham qutub minar bangla sahib", "connaught place cafes delhi", "delhi street food and metro guide"],
    duration: "P3D",
    budgetInr: "8500",
    routeSummary: "Gurudwara Bangla Sahib → Connaught Place → Qutub Minar → Humayun's Tomb → Akshardham → Chandni Chowk & India Gate",
    highlights: ["Swaminarayan Akshardham Temple", "Qutub Minar & Humayun's Tomb", "Gurudwara Bangla Sahib", "Connaught Place & United Coffee House"],
    geo: { countryCode: "IN", region: "IN-DL", placename: "New Delhi, India", latitude: 28.6139, longitude: 77.2090 },
    faqs: [
      { q: "What are the top stops on the Delhi Heritage & Food Trail?", a: "The route covers Gurudwara Bangla Sahib, Connaught Place (United Coffee House & Wenger's Deli), Qutub Minar, Humayun's Tomb, Lodhi Garden, Swaminarayan Akshardham Temple, Red Fort, Jama Masjid, Chandni Chowk, and India Gate." },
      { q: "What is the easiest way to travel between Delhi landmarks?", a: "Use the Delhi Metro (Yellow, Blue, Violet, and Airport Express lines) for long hops and short e-rickshaws or Uber autos for the last kilometer." },
      { q: "Which Delhi attractions close on Mondays?", a: "Red Fort, Lotus Temple, and Swaminarayan Akshardham Temple stay closed on Mondays; keep Mondays for Bangla Sahib, Connaught Place, Lodhi Garden, and India Gate." }
    ]
  },
  "goa-expedition": {
    title: "Jagannath Puri & Goa Circuit 2024 | Lens & Latitude",
    heading: "Jagannath Puri to Sea 2024 — Odisha & Goa Dual-Coast Loop",
    description: "5-day July 2024 dual-coast India route flying from Delhi to Jagannath Puri and across to Goa for Panjim Latin quarters, Aguada Fort, and North Goa beaches.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["jagannath puri goa 2024 itinerary", "delhi odisha goa flight circuit", "aguada fort panjim scooty trail", "north goa budget itinerary", "slow travel itineraries India"],
    duration: "P5D",
    budgetInr: "54800",
    routeSummary: "Delhi (DEL) → Jagannath Puri (Odisha) → Goa Dabolim (GOI) → Panjim → Aguada Fort → Calangute → Delhi",
    highlights: ["Shree Jagannath Puri Temple", "Panjim Fontainhas Latin Quarters", "Aguada Fort & Baga Beach", "Mushroom Hostel Dabolim & Calangute"],
    geo: { countryCode: "IN", region: "IN-GA", placename: "Puri, Odisha & North Goa, India", latitude: 15.4909, longitude: 73.8278 },
    faqs: [
      { q: "When did the Jagannath Puri to Goa dual-coast expedition take place?", a: "This 5-day / 4-night dual-coast circuit took place in July 2024, linking Jagannath Puri on India's east coast with Panjim and Calangute in Goa on the west coast." },
      { q: "What was the total budget for the July 2024 Puri & Goa loop?", a: "Total cost was ₹54,800 per person, covering multi-state flights (₹30,000), 4 nights stays (₹11,800), Goa scooty hire & petrol (₹3,000), food shacks (₹5,000), and sightseeing (₹5,000)." },
      { q: "Which beaches and heritage sites are covered in Goa?", a: "Panjim Latin quarters, Fort Aguada coastal cliffs, Baga Beach, and Calangute stays near Dabolim Airport." }
    ]
  },
  "vietnam-expedition": {
    title: "Vietnam July 2026 — Hanoi & Ha Long Bay | Lens & Latitude",
    heading: "Vietnam Expedition July 2026 — Saigon, Hanoi, Ha Long & Ninh Binh",
    description: "Complete 9-day July 2026 Vietnam itinerary for 2 persons covering Ho Chi Minh City, Hanoi Old Quarter, Aurora Ha Long Bay cruise, and Ninh Binh karsts.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["vietnam 9 day itinerary", "vietnam trip from india july 2026", "ha long bay ninh binh route", "hanoi old quarter guide", "southeast asia slow travel"],
    duration: "P9D",
    budgetInr: "150000",
    routeSummary: "Delhi → Ho Chi Minh City (1N) → Hanoi (2N) → Ha Long Bay Aurora Cruise (1N) → Bai Chay (1N) → Ninh Binh (2N) → Delhi",
    highlights: ["Ben Thanh Night Market & War Remnants Museum", "Hanoi Old Quarter & Train Street", "Aurora Overnight Ha Long Bay Cruise", "Mua Cave Peak & Trang An Boat Tour"],
    geo: { countryCode: "VN", region: "VN-HN", placename: "Saigon, Hanoi, Ha Long Bay & Ninh Binh, Vietnam", latitude: 20.9101, longitude: 107.1839 },
    faqs: [
      { q: "What is the total budget for 2 persons on the 9-day July 2026 Vietnam trip?", a: "Total budget is ₹1,50,000 for 2 persons (~₹75,000/person), including ₹33,500 flights, ₹24,000 Aurora Ha Long Bay Cruise, ₹27,500 hotels, ₹20,000 dining, ₹20,000 activities, ₹10,000 internal buses/Grab, ₹10,000 shopping, and ₹5,000 official Vietnam E-Visas." },
      { q: "Where do you apply for the official Vietnam E-Visa from India?", a: "Apply strictly on Vietnam's official Immigration Department portal (evisa.gov.vn) for ₹2,500 per person." },
      { q: "What restaurants and hotels are recommended on this Vietnam route?", a: "Stays include Bay View Hotel (Saigon), Hanoi Sail Hotel (Old Quarter), Muong Thanh Grand Bai Chay, Tam Coc Marine Villa, and Radisson Blu IGI Delhi. Top food stops include Banh Mi 25, Maazi, Vannakam, Saffron, and Oasis Cafe." }
    ]
  },
  "mulki-expedition": {
    title: "Mulki Surfing & River Kayaking Guide | Lens & Latitude",
    heading: "Mulki Surfing & River Kayaking Expedition",
    description: "Catch morning swells on Karnataka's coast, kayak calm Shambhavi river mangroves, and explore upcoming surf camp field notes in Mulki.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["mulki surfing india", "shambhavi river kayaking", "karnataka coastal travel guide", "mantra surf club mulki", "slow travel itineraries India"],
    duration: "P4D",
    budgetInr: "18000",
    routeSummary: "Mangaluru → Mulki Coast → Shambhavi River Backwaters",
    highlights: ["Arabian Sea Beginner Surf Swells", "Shambhavi River Stand-Up Paddling", "Coastal Ashram Surf Camps"],
    geo: { countryCode: "IN", region: "IN-KA", placename: "Mulki, Karnataka, India", latitude: 13.0913, longitude: 74.7931 },
    faqs: [
      { q: "What activities is Mulki best known for?", a: "Mulki on the Karnataka coast is India's pioneering hub for beginner ocean surfing and flatwater kayaking on the Shambhavi river." }
    ]
  },
  "andaman-expedition": {
    title: "Andaman Islands & Radhanagar Guide | Lens & Latitude",
    heading: "Andaman Islands — Radhanagar Beach & Coral Reefs",
    description: "Scuba diving in Havelock Island, bioluminescent night kayaking, Neil Island coral reefs, and sunset photography along Radhanagar Beach.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["andaman islands itinerary", "havelock radhanagar beach guide", "andaman ferry booking port blair", "scuba diving havelock cost", "slow travel itineraries India"],
    duration: "P6D",
    budgetInr: "45000",
    routeSummary: "Port Blair → Havelock Island (Swaraj Dweep) → Neil Island → Port Blair",
    highlights: ["Radhanagar Beach Sunsets", "Elephant Beach Snorkeling", "Havelock Scuba Diving"],
    geo: { countryCode: "IN", region: "IN-AN", placename: "Havelock Island & Port Blair, Andaman & Nicobar Islands, India", latitude: 11.9761, longitude: 92.9876 },
    faqs: [
      { q: "Which islands are covered in the upcoming Andaman Islands guide?", a: "Port Blair, Swaraj Dweep (Havelock Island / Radhanagar Beach), and Shaheed Dweep (Neil Island)." }
    ]
  },
  "philippines-expedition": {
    title: "Philippines Island Hopping Guide | Lens & Latitude",
    heading: "Philippines Island Hopping Expedition",
    description: "El Nido emerald lagoons, Coron reef and wreck diving, and slow island-hopping logistics across the Palawan and Philippine archipelago.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["philippines island hopping guide", "el nido coron palawan itinerary", "philippines visa for indians", "southeast asia expedition", "documentary photography portfolio"],
    duration: "P8D",
    budgetInr: "85000",
    routeSummary: "Manila → Coron → El Nido (Palawan) → Manila",
    highlights: ["El Nido Big & Small Lagoons", "Coron Kayangan Lake", "Palawan Island Hopping"],
    geo: { countryCode: "PH", region: "PH-PLW", placename: "El Nido & Coron, Palawan, Philippines", latitude: 11.1956, longitude: 119.4075 },
    faqs: [
      { q: "Which islands focus on reef diving and lagoons in Palawan?", a: "El Nido (Bacuit Archipelago lagoons) and Coron (limestone lakes and coral reefs) in Palawan, Philippines." }
    ]
  },
  "nepal-expedition": {
    title: "Nepal Himalayan Heights — Pokhara Guide | Lens & Latitude",
    heading: "Nepal Himalayan Heights — Kathmandu & Pokhara",
    description: "Annapurna sunrise vistas, Phewa Lake serenity, Kathmandu Valley heritage stupas, and Himalayan mountain road logistics across Nepal.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80&fm=webp",
    keywords: ["nepal itinerary from india", "kathmandu pokhara budget trip", "annapurna viewpoint sarangkot", "nepal road trip guide", "slow travel itineraries India"],
    duration: "P6D",
    budgetInr: "25000",
    routeSummary: "Delhi / Border → Kathmandu → Pokhara (Phewa Lake & Sarangkot) → Return",
    highlights: ["Boudhanath & Swayambhunath Stupas", "Phewa Lake Pokhara", "Sarangkot Annapurna Sunrise"],
    geo: { countryCode: "NP", region: "NP-P4", placename: "Kathmandu & Pokhara, Nepal", latitude: 28.2096, longitude: 83.9856 },
    faqs: [
      { q: "What cities are paired in the Nepal Himalayan Heights route?", a: "The cultural heritage valleys of Kathmandu and lakeside Himalayan vistas of Pokhara (Sarangkot and Phewa Lake)." }
    ]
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
  "/faq",
  "/faqs",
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
      return getBlogSummaryById(parts[1]) !== null;
    }
    return false;
  }

  // Root-level article slugs (e.g. /thailand-trip-cost-from-india) use O(1) index lookup.
  const rootParts = cleanPath.split("/").filter(Boolean);
  if (rootParts.length === 1 && getRootSlugSummary(rootParts[0]) !== null) {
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

  if (cleanPath === "/faq" || cleanPath === "/faqs") {
    return { view: "faq", activeBlogPostId: null };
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
    const post = getBlogSummaryById(blogSlug);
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
    const matchedRootPost = getRootSlugSummary(rootParts[0]);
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
  if (view === "faq") return "/faq";
  if (view === "bio") return "/bio";
  if (view === "portfolio") return "/portfolio";
  if (view === "destinations") return "/destinations";
  if (view === "admin-portal") return "/admin";
  if (view === "admin-newsletter") return "/admin/newsletter";
  if (view === "blog-archive") {
    if (!activeBlogPostId) return "/blog";
    const matchedPost = getBlogSummaryById(activeBlogPostId);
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

// Memoized cache keeps repeated SSR renders and client route transitions O(1).
export const SEO_CACHE_MAX_SIZE = 250;
const seoMetadataCache = new Map<string, SeoMetadata>();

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
  let description = "Travel photography and slow-travel routes in India and Asia by Khilesh Sammal with real maps, fares, and trip budgets.";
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
    "image": `${DOMAIN}/assets/aistudio/Khilesh_Sammal__Explore__Learn__Grow_7e517c2e.png`,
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
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 29.2183,
      "longitude": 79.5130
    },
    "areaServed": [
      { "@type": "City", "name": "Haldwani" },
      { "@type": "State", "name": "Uttarakhand" },
      { "@type": "Country", "name": "India" },
      { "@type": "Country", "name": "Thailand" },
      { "@type": "Country", "name": "Vietnam" },
      { "@type": "Country", "name": "Malaysia" }
    ],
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
  let geoMeta: SeoMetadata["geoMeta"];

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
            "cssSelector": ["h1", "h2", "#about p"]
          }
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
  } else if (view === "faq") {
    title = "Frequently Asked Questions | Lens & Latitude";
    description = "Plain answers on currency exchange, visa requirements, digital arrival cards, photography gear rules, drones, packing, and trip planning.";
    heading = "Frequently Asked Questions";
    summary = description;
    keywords = ["travel faq", "currency exchange tips", "visa requirements india", "photography gear rules", "drone rules southeast asia", "7kg packing tips"];
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        {
          "@type": "FAQPage",
          "@id": `${DOMAIN}/faq#faq`,
          "url": `${DOMAIN}/faq`,
          "name": "Lens & Latitude — Frequently Asked Questions",
          "description": description,
          "inLanguage": "en-US",
          "isPartOf": { "@id": `${DOMAIN}/#website` },
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "mainEntity": HOME_FAQS.map((faq) => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${DOMAIN}/faq#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "FAQs", "item": `${DOMAIN}/faq` }
          ]
        }
      ]
    };
  } else if (view === "bio") {
    ogType = "profile";
    title = "About Khilesh Sammal — Bio | Lens & Latitude";
    description = "Khilesh Sammal is a full-stack marketer and travel photographer documenting slow-travel blueprints, mountain routes, and expeditions on Lens & Latitude.";
    ogImage = `${DOMAIN}/assets/aistudio/Tropical_Island_Boat_Adventure_8bae34b6.png`;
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
            "image": `${DOMAIN}/assets/aistudio/Tropical_Island_Boat_Adventure_8bae34b6.png`,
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
      const post = getBlogSummaryById(blogId);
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
            "numberOfItems": BLOG_POST_SUMMARIES.length,
            "itemListElement": BLOG_POST_SUMMARIES.slice(0, 12).map((post, idx) => ({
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
    geoMeta = {
      region: destInfo.geo.region,
      placename: destInfo.geo.placename,
      latitude: destInfo.geo.latitude,
      longitude: destInfo.geo.longitude,
    };
    const destUrl = `${DOMAIN}${canonicalPath}`;
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        orgSchema,
        authorRef,
        {
          "@type": "WebPage",
          "@id": `${destUrl}#webpage`,
          "name": heading,
          "description": description,
          "keywords": destInfo.keywords,
          "url": destUrl,
          "image": destInfo.image,
          "publisher": { "@id": `${DOMAIN}/#organization` },
          "author": { "@id": `${DOMAIN}/#author` },
          "inLanguage": "en-US",
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": ["h1", "h2", "h3", "p"]
          },
          "mainEntity": { "@id": `${destUrl}#trip` }
        },
        {
          "@type": "TouristDestination",
          "@id": `${destUrl}#destination`,
          "name": destInfo.geo.placename,
          "description": description,
          "image": destInfo.image,
          "url": destUrl,
          "touristType": ["Slow Travel", "Solo Traveler", "Photography Expedition", "Backpacking Guide"],
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": destInfo.geo.latitude,
            "longitude": destInfo.geo.longitude
          }
        },
        {
          "@type": "TouristTrip",
          "@id": `${destUrl}#trip`,
          "name": heading,
          "description": `${description} Route: ${destInfo.routeSummary}.`,
          "touristType": ["Slow Travel", "Independent Traveler", "Documentary Photography"],
          "url": destUrl,
          "image": destInfo.image,
          "provider": { "@id": `${DOMAIN}/#organization` },
          "offers": {
            "@type": "Offer",
            "price": destInfo.budgetInr,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": destUrl
          },
          "itinerary": {
            "@type": "ItemList",
            "numberOfItems": destInfo.highlights.length,
            "itemListElement": destInfo.highlights.map((placeName, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "name": placeName
            }))
          }
        },
        {
          "@type": "FAQPage",
          "@id": `${destUrl}#faq`,
          "url": destUrl,
          "inLanguage": "en-US",
          "mainEntity": destInfo.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${destUrl}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
            { "@type": "ListItem", "position": 2, "name": "Expeditions", "item": `${DOMAIN}/destinations` },
            { "@type": "ListItem", "position": 3, "name": heading, "item": destUrl }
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
    geoMeta,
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

  // GEO meta synchronization (country/city coordinates per destination route)
  const activeGeo = meta.geoMeta ?? {
    region: "IN-UT",
    placename: "Haldwani, Uttarakhand, India",
    latitude: 29.2183,
    longitude: 79.513,
  };
  setMetaTag('meta[name="geo.region"]', "name", "geo.region", activeGeo.region);
  setMetaTag('meta[name="geo.placename"]', "name", "geo.placename", activeGeo.placename);
  setMetaTag('meta[name="geo.position"]', "name", "geo.position", `${activeGeo.latitude};${activeGeo.longitude}`);
  setMetaTag('meta[name="ICBM"]', "name", "ICBM", `${activeGeo.latitude}, ${activeGeo.longitude}`);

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

  // 4. Update JSON-LD Scripts (emit one top-level @type script per entity for SEO/AEO/GEO compatibility)
  document.querySelectorAll('script[data-seo-jsonld="true"], script[id="dynamic-jsonld"]').forEach((el) => el.remove());
  const entities = expandSchemaEntities(meta.schemaData);
  entities.forEach((entity, idx) => {
    const script = document.createElement("script");
    if (idx === 0) script.id = "dynamic-jsonld";
    script.setAttribute("data-seo-jsonld", "true");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(entity);
    document.head.appendChild(script);
  });
}

/**
 * Expands a JSON-LD `@graph` document into individual top-level Schema.org entity objects
 * with `"@context": "https://schema.org"` and `"@type"` at root so both Google Rich Results
 * and simpler AI/GEO visibility parsers detect every Schema.org entity type reliably.
 */
export function expandSchemaEntities(schemaData: any): Record<string, unknown>[] {
  if (!schemaData || typeof schemaData !== "object") return [];
  const context = schemaData["@context"] || "https://schema.org";
  if (Array.isArray(schemaData["@graph"])) {
    return schemaData["@graph"]
      .filter((item: unknown): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
      .map((item: Record<string, unknown>) => ({
        "@context": context,
        ...item,
      }));
  }
  return [schemaData as Record<string, unknown>];
}

export function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function escapeAttr(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
