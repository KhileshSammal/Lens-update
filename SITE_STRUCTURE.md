# Lens & Latitude — Website & Blog Structure

Canonical Domain: `https://lensandlattitude.in`  
Author & Photographer: Khilesh Sammal  
Focus: Slow-travel itineraries, transparent rupee budgets, entry forms, travel photography, and field guides across India and Southeast Asia.

---

## 1. High-Level Codebase Organization

```text
/
├── index.html                  # HTML entry point, fonts, base SEO metadata, and default Schema.org graph
├── server.ts                   # Express + Vite server handling React SSR rendering, sitemaps, and store/form routes
├── public/                     # Static media assets, discovery manifests, and crawl files
│   ├── sitemap.xml             # Canonical XML sitemap across pages, destinations, and blogs
│   ├── robots.txt              # Search crawler directives
│   ├── llms.txt                # Concise LLM site summary
│   ├── ai-catalog.json         # Structured AI discovery catalog
│   ├── .well-known/ard.json    # Agentic Resource Discovery manifest
│   └── images/, videos/, assets/
└── src/
    ├── main.tsx                # React 19 client hydration mount (hydrateRoot + route chunk preloading)
    ├── entry-server.tsx        # React 19 SSR renderer preloading active route chunks for full server HTML
    ├── App.tsx                 # Top-level view router, cart state, lazy-loaded routes, and page layout
    ├── index.css               # Global Tailwind v4 theme tokens and dark/light design variables
    ├── constants.ts            # Primary navigation items, trip cards, featured shop items, social links, and FAQs
    ├── blogData.ts             # Central blog aggregator combining core dispatches with regional article series
    ├── data/                   # Modular content & catalog datasets
    │   ├── thailandArticles.ts # 21 Thailand guides (root-level URLs)
    │   ├── malaysiaArticles.ts # 19 Malaysia guides (root-level URLs)
    │   ├── vietnamArticles.ts  # 20 Vietnam guides (root-level URLs)
    │   ├── blogSeoKeywords.ts  # Per-article SEO keyword clusters
    │   ├── catalogPrices.ts    # Authoritative shop product catalog
    │   └── travelResourcesData.ts
    ├── utils/                  # Routing, SEO, formatting, and content indexing utilities
    │   ├── routerSeo.ts        # URL <-> AppView mapping, canonical URLs, JSON-LD, SSR HTML, and llms-full.txt generation
    │   ├── postIndex.ts        # O(1) lookup maps for blog IDs and root-level slugs
    │   ├── readingTime.ts      # Word-count and read-duration calculator
    │   ├── formatText.tsx      # Inline Markdown hyperlink and plain-text paragraph renderer
    │   └── webmcp.ts           # Browser WebMCP tool registration for site search and catalog actions
    ├── context/
    │   └── ThemeContext.tsx    # Dark / light theme state and toggle provider
    └── components/             # Modular UI sections, expedition hubs, blog views, and store views
```

---

## 2. Website Page & Route Architecture

Routing is managed declaratively via `parseCurrentRoute` and `routeToPath` in `src/utils/routerSeo.ts` and rendered inside `src/App.tsx` with route-level code splitting (`React.lazy` + `Suspense`).

### 2.1 Core Website Pages

| Route Path | View ID | Primary Component | Purpose |
|---|---|---|---|
| `/` | `home` | `App.tsx` (Homepage Sections) | Flagship landing experience with hero, bio intro, trip directory, gallery, outpost hub, journal previews, FAQs, and contact |
| `/destinations` (`/expeditions`, `/trips`) | `destinations` | `Directory` + `ExpeditionHub` | Dedicated expedition planning hub and destination index |
| `/blog` | `blog-archive` | `BlogArchive` | Searchable & filterable archive of all 81 field journals and travel guides |
| `/blog/:slug` or `/:root-slug` | `blog-archive` | `BlogArchive` | Individual full-length article reader with Table of Contents, logistics card, and FAQs |
| `/portfolio` (`/gallery`) | `portfolio` | `PortfolioGallery` | Travel photography showcase |
| `/bio` (`/about`) | `bio` | `BioView` | Photographer story, approach, and slow-travel philosophy |
| `/shop` | `shop` | `ShopView` | Traveler's Outpost storefront (presets, digital guides, travel packs, prints) |
| `/checkout` | `checkout` | `CheckoutView` | Shopping cart review and order checkout flow |
| `/contact` (`/inquire`) | `contact` | `ContactView` | Custom itinerary inquiries, photography work, and collaboration requests |
| `/privacy-policy` | `privacy-policy` | `PolicyPageView` | Privacy & data handling disclosure |
| `/terms-of-use` | `terms-of-use` | `PolicyPageView` | Website terms of use and content licensing |
| `/disclaimer` | `disclaimer` | `PolicyPageView` | Travel & affiliate link disclosures |
| `/shipping-policy` | `shipping-policy` | `PolicyPageView` | Digital delivery and physical shipping timelines |
| `/return-policy` | `return-policy` | `PolicyPageView` | 7-day return & refund terms |

### 2.2 Homepage Section Stack (`/`)

1. `Header` — Brand identity, primary navigation (`About`, `Destinations`, `Gallery`, `Blog`, `Shop`, `Contact`), site search, theme switcher, and cart trigger.
2. `Hero` — Full-bleed introduction and primary call to action.
3. Breadcrumb Navigation (`Home / India & Southeast Asia Expeditions / Field Journal & Portfolio`).
4. `About` — Condensed founder introduction linking to `/bio`.
5. `Directory` — Filterable India & International expedition card grid (`TRIPS`).
6. `PortfolioGallery` — Curated travel photography showcase.
7. `ExpeditionHub` — Interactive route explorer paired with travel provisions.
8. `BlogSection` — Featured dispatches preview linking directly into `/blog` articles.
9. `FAQSection` — Categorized FAQ accordion (`Platform & Philosophy`, `Photography & Gear`, `Travel & Planning`, `Copyright & Collaborations`).
10. `ContactSection` — Quick inquiry CTA and social channels (`Instagram`, `YouTube`).
11. `Footer` — Site links, legal policy navigation, and social links.

### 2.3 Destination Expedition Hubs (`/destination/*`)

Each destination hub provides a dedicated visual dossier, transit overview, key stops, and deep links to its matching full-length blog guide via `DestinationBlogLinkCard`:

| Region | Canonical Route | Component | Highlights |
|---|---|---|---|
| **Thailand** | `/destination/thailand` | `ThailandDiariesView` | 5-day Phuket & Andaman coast diary |
| **Malaysia** | `/destination/malaysia` | `MalaysiaExpeditionView` | Kuala Lumpur, Batu Caves & Penang guide |
| **Vietnam** | `/destination/vietnam` | `VietnamExpeditionView` | 9-day Saigon, Hanoi, Ha Long Bay & Ninh Binh circuit |
| **Amritsar** | `/destination/amritsar` | `AmritsarExpeditionView` | Golden Temple, heritage walks & Punjabi street food |
| **Kerala** | `/destination/kerala` | `KeralaExpeditionView` | Fort Kochi, Munnar tea trails & Alleppey backwaters |
| **Patal Bhuvaneshwar** | `/destination/patal-bhuvaneshwar` | `PatalBhuvaneshwarExpeditionView` | Kumaon limestone cave temple route & timings |
| **Rishikesh** | `/destination/rishikesh` | `RishikeshExpeditionView` | Ganga Aarti, rafting & Himalayan foothills |
| **Goa** | `/destination/goa` | `GoaExpeditionView` | East-to-West Coast loop & Fontainhas heritage |
| **Mulki** | `/destination/mulki` | `ExploringSoonView` | Karnataka surf camp & river kayaking preview |
| **Andaman Islands** | `/destination/andaman` | `ExploringSoonView` | Havelock, Neil Island & Radhanagar preview |
| **Philippines** | `/destination/philippines` | `ExploringSoonView` | El Nido & Coron island-hopping preview |
| **Nepal** | `/destination/nepal` | `ExploringSoonView` | Kathmandu Valley & Pokhara mountain preview |

### 2.4 Reusable Content & Discovery Modules

- **Blog & Editorial**: `BlogArchive`, `BlogSection`, `DestinationBlogLinkCard`, `SocialShareButtons`, `TripCopyBanner`, `PremiumTravelResourcesSection`
- **Navigation & Shell**: `Header`, `Footer`, `ErrorBoundary`, `NewsletterForm`, `NewsletterPromptModal`
- **Commerce & Legal**: `ShopView`, `ShopSection`, `CheckoutView`, `PolicyPageView`, `PolicyModal`, `Ecosystem`
- **Discovery Feeds**: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/ai-catalog.json`, `/.well-known/ard.json`

---

## 3. Blog Architecture & Post Template

All **81 published blog posts** share a unified `BlogPost` schema defined in `src/blogData.ts`.

### 3.1 Standard Article Anatomy

1. **Header & Metadata**: Category tag, H1 title, publication date, dynamically calculated reading time & word count (`src/utils/readingTime.ts`), author profile (`Khilesh Sammal`), and 16:9 cover image.
2. **Introduction & Quick Summary**: Concise two-sentence hook (`introHook`) paired with a 3-bullet `highlights` box for skimmers.
3. **Interactive Table of Contents**: Anchor links (`tableOfContents`) jumping to major `<h2>` / `<h3>` sections.
4. **Quick Logistics Panel** (`quickStats`, optional): Estimated budget, ideal duration, best months, route access, and recommended gear.
5. **Structured Sections** (`sections`): Ordered blocks using five typed layouts:
   - `text`: Narrative paragraphs with inline clickable links rendered via `src/utils/formatText.tsx`
   - `bullet-list`: Actionable step-by-step lists and checklists
   - `callout`: Highlighted tip, warning, gear, or quote boxes
   - `quote`: Editorial pull quotes
   - `image`: Captioned visual anchors
6. **Day-by-Day Itinerary & Gear/Food Callouts** (optional): Structured day breakdowns (`itinerary`), packing lists (`packingChecklist`), food picks (`foodGuide`), and common mistakes (`mistakes`).
7. **Post FAQs & Closing Discussion**: Per-article Q&A (`faqs`) and reader discussion prompt (`closingQuestion`), plus related post links.

### 3.2 URL Convention

- **Standard Archive Posts (`/blog/<id>`)**: 19 flagship travel itineraries, festival guides, and multi-country DIY guides.
- **Root-Level Guide Slugs (`/<id>`, `rootSlug: true`)**: 62 focused topic guides (money exchange, required forms, country budgets, visas, SIM/eSIM, city walks, and photography guides) served directly at the root domain path.

---

## 4. Complete Blog Catalog (81 Articles)

### 4.1 Core Travel Essentials, Itineraries & Field Dispatches (14 Articles)

| # | URL Path | Title | Category | Read Time |
|---|---|---|---|---|
| 1 | `/blog/phuket-expedition-guide` | 5-Day Phuket Travel Guide: 6 Things to Book & Prep in Advance | Travel Tips | 4 Min Read |
| 2 | `/blog/solo-asia-packing` | Solo Travel in Asia: How to Pack Under 7kg for a Full Month | Strategy | 3 Min Read |
| 3 | `/blog/camera-gear-2025` | Mobile Photography & Camera Setup: How to Capture Film-Style Travel Photos | Photography | 3 Min Read |
| 4 | `/blog/patal-bhuvneswar-cave-secrets` | Patal Bhuvaneshwar Caves: Visitor Guide to Uttarakhand's Sacred Underground | Expeditions | 3 Min Read |
| 5 | `/blog/slow-travel-philosophy` | The Art of Slow Travel: Why Rushing Less Creates Better Memories | Creative | 3 Min Read |
| 6 | `/blog/malaysia-expedition-2025` | 6-Day Malaysia Itinerary: Exploring Kuala Lumpur, Penang & Langkawi | Travel Tips | 3 Min Read |
| 7 | `/blog/amritsar-grace-2025` | 4-Day Amritsar Itinerary: The Golden Temple, Heritage Walks & Street Food | Expeditions | 3 Min Read |
| 8 | `/blog/kerala-backwaters-2025` | 5-Day Kerala Itinerary: Munnar Tea Hills, Alleppey Houseboats & Fort Kochi | Travel Tips | 3 Min Read |
| 9 | `/blog/goa-vibrance-2025` | 5-Day Goa Itinerary: Historic Latin Quarters, Peaceful Beaches & Spice Farms | Travel Tips | 3 Min Read |
| 10 | `/blog/vietnam-secrets-2025` | 9-Day Vietnam Itinerary: Hanoi, Ha Long Bay, Hoi An & Da Nang | Travel Tips | 3 Min Read |
| 11 | `/blog/nainital-heights-2025` | 5-Day Nainital Itinerary: Mountain Lakes, Forest Walks & Kumaoni Culture | Expeditions | 4 Min Read |
| 12 | `/blog/first-timer-diy-guide-se-asia` | The First-Timer’s DIY Guide to SE Asia: Thailand, Malaysia, & Vietnam (No Agencies Needed) | Strategy | 8 Min Read |
| 13 | `/money-exchange-guide-for-indian-travellers` | Money Exchange Guide for International Travel: Orient Exchange, Forex Cards & Currency Rules | Travel Tips | 5 Min Read |
| 14 | `/required-travel-forms-tdac-mdac-vietnam-air-suvidha` | Required Travel Forms Guide: Thailand TDAC, Malaysia MDAC, Vietnam Pre-Arrival & India Air Suvidha | Travel Tips | 4 Min Read |

### 4.2 Regional Deep-Dives & Festival Guides (7 Articles)

| # | URL Path | Title | Category | Read Time |
|---|---|---|---|---|
| 15 | `/blog/thailand-bangkok-pattaya-koh-chang` | 8-Day Thailand Road & Island Circuit: Bangkok, Pattaya & Hidden Koh Chang Itinerary | Itineraries | 4 Min Read |
| 16 | `/blog/tomorrowland-thailand-2026-guide` | Tomorrowland Thailand 2026: Complete Festival Guide, Dates, Stages & Travel Tips | Festivals & Events | 3 Min Read |
| 17 | `/blog/edc-thailand-2026-phuket-guide` | EDC Thailand 2026: Electric Daisy Carnival Phuket Festival Guide & Island Itinerary | Festivals & Events | 3 Min Read |
| 18 | `/blog/phuket-secret-beaches-local-guide` | Phuket Uncharted: 7 Hidden Beaches, Local Night Markets & Secret Viewpoints | Travel Tips | 4 Min Read |
| 19 | `/blog/northern-thailand-chiang-mai-chiang-rai` | 7-Day Northern Thailand Expedition: Chiang Mai Old City, Mist-Covered Peaks & Chiang Rai Temples | Expeditions | 4 Min Read |
| 20 | `/blog/malaysia-kl-malacca-ipoh-itinerary` | 7-Day Malaysia Circuit Itinerary: Kuala Lumpur Skylines, Malacca History & Ipoh Food | Itineraries | 4 Min Read |
| 21 | `/blog/cameron-highlands-tea-plantations-guide` | Cameron Highlands Travel Guide: Emerald Tea Plantations, Mossy Forest Trails & Cool Escapes | Expeditions | 4 Min Read |

### 4.3 Thailand Series — Root-Level Guides (`src/data/thailandArticles.ts`, 21 Articles)

| # | URL Path | Title | Category | Read Time |
|---|---|---|---|---|
| 22 | `/thailand-trip-cost-from-india` | Thailand Trip Cost from India: A Realistic Budget | Strategy | 3 Min Read |
| 23 | `/thailand-entry-requirements-for-indians` | Thailand Entry Requirements for Indian Travellers | Travel Tips | 3 Min Read |
| 24 | `/thailand-travel-insurance-guide` | Thailand Travel Insurance Guide for Indian Travellers | Travel Tips | 5 Min Read |
| 25 | `/thailand-sim-card-and-esim-guide` | Thailand SIM and eSIM Guide for Travellers | Travel Tips | 3 Min Read |
| 26 | `/thailand-atm-and-money-guide` | Thailand ATM and Money Guide | Travel Tips | 3 Min Read |
| 27 | `/thailand-ferry-booking-guide` | How to Book Ferries in Thailand Without Missing a Connection | Itineraries | 3 Min Read |
| 28 | `/thailand-island-hopping-guide` | Thailand Island-Hopping Guide for First-Time Visitors | Itineraries | 3 Min Read |
| 29 | `/thailand-temple-etiquette-for-visitors` | Thailand Temple Etiquette for Visitors | Photography | 3 Min Read |
| 30 | `/thailand-night-markets-guide` | Thailand Night Markets: How to Explore Responsibly | Travel Tips | 3 Min Read |
| 31 | `/thailand-foods-first-time-visitors-should-try` | Thai Foods First-Time Visitors Should Try | Travel Tips | 3 Min Read |
| 32 | `/krabi-travel-guide` | Krabi Travel Guide: Beaches, Town and Limestone Landscapes | Itineraries | 3 Min Read |
| 33 | `/krabi-island-hopping-guide` | Krabi Island-Hopping Guide: Routes, Costs and Responsible Travel | Itineraries | 3 Min Read |
| 34 | `/koh-samui-travel-guide` | Koh Samui Travel Guide for a Slower Island Trip | Itineraries | 3 Min Read |
| 35 | `/koh-chang-travel-guide` | Koh Chang Travel Guide: Forest, Beaches and Ferry Planning | Itineraries | 3 Min Read |
| 36 | `/ayutthaya-day-trip-from-bangkok` | Ayutthaya Day Trip from Bangkok: A Practical Plan | Itineraries | 3 Min Read |
| 37 | `/chiang-mai-temple-and-cafe-guide` | Chiang Mai Temple and Café Guide | Photography | 3 Min Read |
| 38 | `/thailand-travel-mistakes-to-avoid` | Thailand Travel Mistakes to Avoid | Travel Tips | 3 Min Read |
| 39 | `/thailand-for-first-time-solo-travellers` | Thailand for First-Time Solo Travellers | Travel Tips | 3 Min Read |
| 40 | `/thailand-rainy-season-travel-guide` | Thailand in the Rainy Season: What to Expect | Travel Tips | 3 Min Read |
| 41 | `/thailand-beach-photography-guide` | Thailand Beach Photography Guide | Photography | 3 Min Read |
| 42 | `/how-to-get-from-bangkok-to-koh-chang` | How to Get from Bangkok to Koh Chang: Buses, Flights, Ferries & Costs | Itineraries | 5 Min Read |

### 4.4 Malaysia Series — Root-Level Guides (`src/data/malaysiaArticles.ts`, 19 Articles)

| # | URL Path | Title | Category | Read Time |
|---|---|---|---|---|
| 43 | `/malaysia-trip-cost-from-india` | Malaysia Trip Cost from India: A Practical Budget | Strategy | 3 Min Read |
| 44 | `/malaysia-entry-requirements-for-indians` | Malaysia Entry Requirements for Indian Travellers | Travel Tips | 3 Min Read |
| 45 | `/malaysia-sim-card-and-esim-guide` | Malaysia SIM and eSIM Guide | Travel Tips | 2 Min Read |
| 46 | `/malaysia-public-transport-guide` | Malaysia Public Transport Guide for Travellers | Travel Tips | 3 Min Read |
| 47 | `/malaysia-food-court-guide` | How to Use Malaysian Food Courts | Travel Tips | 3 Min Read |
| 48 | `/malaysia-street-food-for-first-time-visitors` | Malaysian Street Food for First-Time Visitors | Itineraries | 3 Min Read |
| 49 | `/kuala-lumpur-free-things-to-do` | Free Things to Do in Kuala Lumpur | Itineraries | 3 Min Read |
| 50 | `/kuala-lumpur-night-photography-guide` | Kuala Lumpur Night Photography Guide | Photography | 3 Min Read |
| 51 | `/ipoh-caves-and-food-guide` | Ipoh Caves and Food Guide | Itineraries | 2 Min Read |
| 52 | `/malacca-heritage-walking-route` | Malacca Heritage Walking Route | Itineraries | 2 Min Read |
| 53 | `/langkawi-island-hopping-guide` | Langkawi Island-Hopping Guide | Itineraries | 2 Min Read |
| 54 | `/langkawi-travel-cost` | Langkawi Travel Cost: Budget for a Short Island Trip | Strategy | 2 Min Read |
| 55 | `/penang-photography-walking-route` | Penang Photography Walking Route | Photography | 2 Min Read |
| 56 | `/cameron-highlands-travel-cost` | Cameron Highlands Travel Cost Guide | Strategy | 2 Min Read |
| 57 | `/sabah-travel-planning-guide` | Sabah Travel Planning Guide for First-Time Visitors | Expeditions | 2 Min Read |
| 58 | `/malaysia-solo-travel-safety-guide` | Malaysia Solo Travel Safety Guide | Travel Tips | 2 Min Read |
| 59 | `/malaysia-rainy-season-travel-guide` | Malaysia Rainy Season Travel Guide | Travel Tips | 2 Min Read |
| 60 | `/malaysia-for-first-time-visitors` | Malaysia for First-Time Visitors: A Simple Planning Guide | Itineraries | 3 Min Read |
| 61 | `/best-sunrise-spots-in-malaysia` | Best Sunrise Spots in Malaysia: A Photographer’s Guide | Photography | 3 Min Read |

### 4.5 Vietnam Series — Root-Level Guides (`src/data/vietnamArticles.ts`, 20 Articles)

| # | URL Path | Title | Category | Read Time |
|---|---|---|---|---|
| 62 | `/vietnam-trip-cost-from-india` | Vietnam Trip Cost from India: A Transparent Budget | Strategy | 3 Min Read |
| 63 | `/vietnam-visa-guide-for-indians` | Vietnam Visa Guide for Indian Travellers | Travel Tips | 3 Min Read |
| 64 | `/vietnam-sim-card-and-esim-guide` | Vietnam SIM and eSIM Guide | Travel Tips | 3 Min Read |
| 65 | `/vietnam-cash-and-atm-guide` | Vietnam Cash and ATM Guide for Travellers | Travel Tips | 3 Min Read |
| 66 | `/hanoi-old-quarter-walking-guide` | Hanoi Old Quarter Walking Guide | Itineraries | 2 Min Read |
| 67 | `/ho-chi-minh-city-first-time-guide` | Ho Chi Minh City First-Time Visitor Guide | Travel Tips | 3 Min Read |
| 68 | `/hoi-an-lantern-photography-guide` | Hoi An Lantern Photography Guide | Photography | 3 Min Read |
| 69 | `/da-nang-beach-and-city-guide` | Da Nang Beach and City Guide | Itineraries | 3 Min Read |
| 70 | `/ninh-binh-day-trip-guide` | Ninh Binh Day Trip Guide from Hanoi | Itineraries | 3 Min Read |
| 71 | `/ha-long-bay-cruise-planning-guide` | Ha Long Bay Cruise Planning Guide | Strategy | 3 Min Read |
| 72 | `/sapa-trekking-planning-guide` | Sapa Trekking Planning Guide | Expeditions | 3 Min Read |
| 73 | `/vietnam-street-food-guide` | Vietnam Street Food Guide for First-Time Visitors | Travel Tips | 3 Min Read |
| 74 | `/vietnam-night-train-guide` | Vietnam Night Train Guide: What to Expect | Strategy | 3 Min Read |
| 75 | `/vietnam-rainy-season-travel-guide` | Vietnam Rainy Season Travel Guide by Region | Strategy | 3 Min Read |
| 76 | `/vietnam-solo-travel-safety-guide` | Vietnam Solo Travel Safety Guide | Travel Tips | 3 Min Read |
| 77 | `/vietnam-for-first-time-visitors` | Vietnam for First-Time Visitors: Route, Rules and Reality | Strategy | 3 Min Read |
| 78 | `/vietnam-photography-itinerary` | Vietnam Photography Itinerary for First-Time Visitors | Photography | 3 Min Read |
| 79 | `/best-sunrise-spots-in-vietnam` | Best Sunrise Spots in Vietnam for Photographers | Photography | 3 Min Read |
| 80 | `/best-coffee-cities-in-vietnam` | Best Coffee Cities in Vietnam | Travel Tips | 3 Min Read |
| 81 | `/vietnam-travel-mistakes-to-avoid` | Vietnam Travel Mistakes to Avoid | Travel Tips | 3 Min Read |
