import type { BlogPost } from "../blogData";

const AUTHOR = "Khilesh Sammal";
const AUTHOR_ROLE = "Travel Photographer & Full-Stack Marketer";
const AUTHOR_BIO =
  "Khilesh Sammal is a travel photographer and full-stack marketer who documents slow-travel guides, verified route logistics, and field photography across India and Southeast Asia.";

/**
 * Six clear, easy-to-read round-trip ("to & back") transport guides comparing
 * cheapest booking options, 12Go vs. direct local operators, exact stations,
 * and return timings — with verified hyperlinks for every location and app.
 */
export const ROUTE_TRANSIT_NEW_ARTICLES: BlogPost[] = [
  // --------------------------------------------------------------------------
  // 1. BANGKOK <-> KOH CHANG
  // --------------------------------------------------------------------------
  {
    id: "bangkok-to-koh-chang-round-trip-cheapest",
    rootSlug: true,
    title: "Bangkok to Koh Chang: Cheapest Bus & Ferry Round-Trip Guide",
    seoTitle: "Bangkok to Koh Chang: Cheapest Bus & Ferry Guide",
    tag: "Itineraries",
    read: "5 Min Read",
    date: "Dec 26, 2026",
    img: "/assets/aistudio/route_bangkok_koh_chang.jpg",
    excerpt:
      "A simple, step-by-step round-trip guide from Bangkok to Koh Chang. Compare the cheapest local Bus 999 + pier ferry against 12Go combined tickets, with map links for every terminal and pier.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Simplest Way to Travel Bangkok ↔ Koh Chang",
    introHook:
      "Koh Chang has no airport, so the cheapest way to reach the island is a bus or van to Trat Province followed by a short ferry ride. The whole trip takes around 6 hours each way. Use this plain-English guide to compare buying cheap tickets directly from local Thai operators versus booking an all-in-one ticket online—both going and coming back.",
    highlights: [
      "Cheapest round-trip total: About 660–760 THB using local [Transport Co. (Bus 999)](https://home.transport.co.th/) and a pier ferry ticket.",
      "Easiest online option: About 900–1,400 THB round-trip using a single combined bus and ferry ticket on [12Go Asia](https://12go.asia/).",
      "Important cutoff: The last mainland ferry leaves around 6:30–7:00 PM. Leave Koh Chang by 11:00 AM if you have a flight that night."
    ],
    tableOfContents: [
      { id: "best-option-summary", title: "1. Which Option Is Best & Cheapest?" },
      { id: "going-bangkok-to-koh-chang", title: "2. Step-by-Step: Bangkok to Koh Chang" },
      { id: "return-koh-chang-to-bangkok", title: "3. Step-by-Step: Returning to Bangkok" },
      { id: "piers-and-local-travel", title: "4. Ferry Piers & Getting to Your Beach" },
      { id: "apps-and-tips", title: "5. Useful Apps, Tips & What to Remember" },
      { id: "logistics-stats", title: "Round-Trip Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "best-option-summary",
        title: "1. Compare Your Options (Round-Trip Cost)",
        badge: "Quick Compare",
        items: [
          "Local Bus 999 + Pier Ferry — Cheapest overall (about 660–760 THB round-trip). Buy the bus ticket directly at the station counter (~250–300 THB each way) and pay the ferry ticket at the pier (~80 THB each way). Best if you carry Thai Baht cash.",
          "[12Go Asia](https://12go.asia/) Combined Bus + Ferry — Easiest for first-timers (about 900–1,400 THB round-trip). You pay a small extra fee (~50–120 THB per trip), but you get English e-tickets, card payment, and one smooth bus-to-boat connection.",
          "Direct Airport Bus from [Suvarnabhumi Airport (BKK)](https://www.google.com/maps/search/?api=1&query=Suvarnabhumi+Airport+Bangkok) — Best if just landing (about 700–1,300 THB round-trip). Official Bus 392 and joint vans leave from Level 1, Gate 8, saving you a trip into city traffic.",
          "Private Car (for 3–4 people) — Best for groups with big bags (about 3,800–5,000 THB one-way plus ferry fees). Only worth it when splitting the bill four ways."
        ]
      },
      {
        type: "bullet-list",
        id: "going-bangkok-to-koh-chang",
        title: "2. Going: Bangkok to Koh Chang (Step by Step)",
        badge: "Outbound Trip",
        items: [
          "Best city terminal: Take the [BTS Skytrain](https://www.bts.co.th/eng/index.html) to [Ekkamai Station](https://www.google.com/maps/search/?api=1&query=Ekkamai+BTS+Station+Bangkok) (Exit 2) and walk 2 minutes to [Ekkamai Eastern Bus Terminal](https://www.google.com/maps/search/?api=1&query=Ekkamai+Eastern+Bus+Terminal+Bangkok).",
          "Alternative terminal: If you stay near Chatuchak or [Don Mueang Airport (DMK)](https://www.google.com/maps/search/?api=1&query=Don+Mueang+International+Airport+Bangkok), leave from [Mo Chit 2 Northern Bus Terminal](https://www.google.com/maps/search/?api=1&query=Mo+Chit+2+Bus+Terminal+Bangkok).",
          "Which bus to pick: Choose full-size [Transport Co. (Bus 999)](https://home.transport.co.th/) or Cherdchai Tour coaches over cramped minivans—you get much better legroom and luggage space.",
          "City pickup option: If staying near [Khao San Road](https://www.google.com/maps/search/?api=1&query=Khao+San+Road+Bangkok), book a joint van + ferry package on [12Go Asia](https://12go.asia/) so you do not have to travel to a bus station."
        ]
      },
      {
        type: "bullet-list",
        id: "return-koh-chang-to-bangkok",
        title: "3. Returning: Koh Chang Back to Bangkok",
        badge: "Return Trip",
        items: [
          "Cheapest way back: Ride a shared white pickup taxi (songthaew) from your beach to [Ao Sapparot Pier](https://www.google.com/maps/search/?api=1&query=Ao+Sapparot+Pier+Koh+Chang), buy the ferry ticket (~80 THB), and catch a bus from the pier or [Trat Bus Terminal](https://www.google.com/maps/search/?api=1&query=Trat+Bus+Terminal+Thailand) back to Bangkok.",
          "Simplest way back: Book a combined hotel-pickup van + ferry + bus ticket on [12Go Asia](https://12go.asia/). It drops you directly at Ekkamai, Mo Chit 2, Khao San Road, or Suvarnabhumi Airport.",
          "Time buffer rule: Always leave Koh Chang between 8:00 AM and 11:00 AM if you have a flight the same night. Traffic near Chonburi often slows afternoon buses down."
        ]
      },
      {
        type: "bullet-list",
        id: "piers-and-local-travel",
        title: "4. Ferry Piers & Shared Taxi Costs on the Island",
        badge: "Local Guide",
        items: [
          "[Ao Thammachat Pier](https://www.google.com/maps/search/?api=1&query=Ao+Thammachat+Pier+Trat): The fastest mainland ferry (~30 minutes) arriving at [Ao Sapparot Pier](https://www.google.com/maps/search/?api=1&query=Ao+Sapparot+Pier+Koh+Chang). Boats run about every 45 minutes.",
          "[Centrepoint Pier (Laem Ngop)](https://www.google.com/maps/search/?api=1&query=Centrepoint+Ferry+Pier+Trat): Slower crossing (~45–60 minutes) with fewer daily boats. Always check which pier your bus ticket uses.",
          "Shared island songthaew fares: Roughly 50–80 THB to [White Sand Beach](https://www.google.com/maps/search/?api=1&query=White+Sand+Beach+Koh+Chang), 80–100 THB to [Klong Prao](https://www.google.com/maps/search/?api=1&query=Klong+Prao+Beach+Koh+Chang) or [Kai Bae](https://www.google.com/maps/search/?api=1&query=Kai+Bae+Beach+Koh+Chang), and 120–150 THB to [Lonely Beach](https://www.google.com/maps/search/?api=1&query=Lonely+Beach+Koh+Chang) or [Bang Bao Pier](https://www.google.com/maps/search/?api=1&query=Bang+Bao+Pier+Koh+Chang)."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "DO NOT MISS THE LAST FERRY",
        body: "Most ferries from Trat to Koh Chang stop running around 6:30–7:00 PM. Do not leave Bangkok after 12:30 PM expecting to reach the island the same day. Fares change slightly by season—always check live times on [12Go Asia](https://12go.asia/) or [Transport Co.](https://home.transport.co.th/). Plan the rest of your stay with our [Koh Chang Travel Guide](/koh-chang-travel-guide) and [Thailand Ferry Booking Guide](/thailand-ferry-booking-guide)."
      },
      {
        type: "bullet-list",
        id: "apps-and-tips",
        title: "5. Best Apps & Smart Money-Saving Plan",
        badge: "Pro Tips",
        items: [
          "Booking & routes: Use [12Go Asia](https://12go.asia/) for joint online tickets, [Google Maps](https://maps.google.com/) for pier pins, and [Grab](https://www.grab.com/) or [Bolt](https://bolt.eu/) to reach Ekkamai or Mo Chit 2 cheaply in Bangkok.",
          "Smart split strategy: Buy the cheap local bus going (when you have plenty of time in the morning), then book a [12Go Asia](https://12go.asia/) pickup ticket coming back so carrying bags feels effortless.",
          "Carry small cash: Keep 20, 50, and 100 THB notes handy for pier counters and shared taxis."
        ]
      }
    ],
    quickStats: {
      estimatedBudget:
        "660–760 THB round-trip (Local Bus + Ferry) | 900–1,400 THB round-trip (12Go Combined)",
      idealDuration: "5.5 to 7 hours each way (including ferry)",
      bestMonths: "November – April (calm sea & dry roads)",
      routeAccess: "Ekkamai / Mo Chit 2 / BKK Airport → Ao Thammachat Pier → Koh Chang",
      keyGear: "Small THB cash notes, light jacket for strong bus AC, waterproof bag cover"
    },
    closingQuestion:
      "Would you save money with the local Ekkamai Bus 999 + pier ferry, or book a single connected 12Go ticket?"
  },

  // --------------------------------------------------------------------------
  // 2. BANGKOK <-> PHUKET
  // --------------------------------------------------------------------------
  {
    id: "bangkok-to-phuket-round-trip-cheapest",
    rootSlug: true,
    title: "Bangkok to Phuket: Cheapest Bus Round-Trip Guide (12Go vs Local)",
    seoTitle: "Bangkok to Phuket: Cheapest Bus Round-Trip Guide",
    tag: "Itineraries",
    read: "5 Min Read",
    date: "Dec 26, 2026",
    img: "/assets/aistudio/route_bangkok_phuket.jpg",
    excerpt:
      "Easy round-trip guide from Bangkok to Phuket by overnight bus. Compare 12Go versus local Thai companies, pick the best seat class, skip overpriced taxis, and check when flying is cheaper.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Simplest Way to Travel Bangkok ↔ Phuket by Bus",
    introHook:
      "Bangkok to Phuket is roughly 840 km overland—a 12-to-14-hour overnight ride. When flights spike during holidays or when you carry heavy bags, a comfortable overnight coach is the cheapest way to travel and even saves you two nights of hotel costs. Here is a clear comparison between booking on 12Go and buying directly from local bus companies.",
    highlights: [
      "Cheapest bus round-trip: About 1,300–1,950 THB with local [Transport Co. (Bus 999)](https://home.transport.co.th/) or trusted private Thai coaches.",
      "Easiest online booking: [12Go Asia](https://12go.asia/) shows live seat maps in English for a small extra fee (~50–120 THB each way).",
      "Always check flights first: On quiet weekdays with cabin bags only, [Skyscanner](https://www.skyscanner.co.in/) deals can sometimes match VIP bus prices."
    ],
    tableOfContents: [
      { id: "best-option-summary", title: "1. Compare 12Go vs Local Bus Operators" },
      { id: "terminals-and-seats", title: "2. Which Bus Terminal & Seat Class to Pick" },
      { id: "going-bangkok-to-phuket", title: "3. Step-by-Step: Going & Cheap Phuket Transfers" },
      { id: "return-phuket-to-bangkok", title: "4. Step-by-Step: Returning to Bangkok" },
      { id: "apps-and-tips", title: "5. Bus vs Flight Check & Useful Apps" },
      { id: "logistics-stats", title: "Round-Trip Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "best-option-summary",
        title: "1. Compare 12Go vs Local Operators (Round-Trip Cost)",
        badge: "Quick Compare",
        items: [
          "Local Counter — [Transport Co. (Bus 999)](https://home.transport.co.th/): Government-run and reliable. Express seats cost ~650–750 THB each way (~1,300–1,500 THB round-trip). VIP 24 seats cost ~900–1,050 THB each way.",
          "Local Private Coaches (Phuket Travel Tour, Lignite Tour, Sombat Tour, Bus Express): Very popular for overnight trips (~700–1,000 THB each way). Buy directly at the station window to avoid online fees.",
          "[12Go Asia](https://12go.asia/): Lists both government and private buses in English with seat selection and card payment. Expect roughly 50–120 THB extra per ticket—worth it on busy weekends.",
          "Bonus Hotel Savings: Sleeping on the bus both ways removes two hotel nights from your trip budget."
        ]
      },
      {
        type: "bullet-list",
        id: "terminals-and-seats",
        title: "2. Pick the Right Terminal & Seat Type",
        badge: "Seat Guide",
        items: [
          "[Sai Tai Mai (Southern Bus Terminal)](https://www.google.com/maps/search/?api=1&query=Sai+Tai+Mai+Southern+Bus+Terminal+Bangkok): The main terminal with the most Phuket buses every evening. Allow 45–60 minutes from central Bangkok using [Grab](https://www.grab.com/) or [Bolt](https://bolt.eu/).",
          "[Mo Chit 2 (Northern Bus Terminal)](https://www.google.com/maps/search/?api=1&query=Mo+Chit+2+Bus+Terminal+Bangkok): Fewer Phuket departures, but closer if staying near Chatuchak or [Don Mueang Airport (DMK)](https://www.google.com/maps/search/?api=1&query=Don+Mueang+International+Airport+Bangkok).",
          "Seat classes explained simply: Express (cheapest 2+2 seating), VIP 32 (wider seats with more legroom), and Super VIP 24 (spacious 2+1 layout—easily worth the small upgrade for a 13-hour ride)."
        ]
      },
      {
        type: "bullet-list",
        id: "going-bangkok-to-phuket",
        title: "3. Going: Bangkok to Phuket & Cheap Local Transfers",
        badge: "Outbound Trip",
        items: [
          "Evening departure: Most overnight coaches leave between 5:00 PM and 8:30 PM, arriving early morning around 6:30–9:00 AM.",
          "Arrival hub: All buses stop at [Phuket Bus Terminal 2](https://www.google.com/maps/search/?api=1&query=Phuket+Bus+Terminal+2+Thailand) just north of [Phuket Old Town](https://www.google.com/maps/search/?api=1&query=Phuket+Old+Town+Thailand).",
          "Save big on taxis: Skip 500–800 THB station taxis. Take the local shared shuttle into Phuket Town (~15–30 THB), then connect to the public songthaew toward [Patong](https://www.google.com/maps/search/?api=1&query=Patong+Beach+Phuket), [Kata](https://www.google.com/maps/search/?api=1&query=Kata+Beach+Phuket), or [Karon](https://www.google.com/maps/search/?api=1&query=Karon+Beach+Phuket) (~40–50 THB)."
        ]
      },
      {
        type: "bullet-list",
        id: "return-phuket-to-bangkok",
        title: "4. Returning: Phuket Back to Bangkok",
        badge: "Return Trip",
        items: [
          "Where to board: Arrive at [Phuket Bus Terminal 2](https://www.google.com/maps/search/?api=1&query=Phuket+Bus+Terminal+2+Thailand) 30–40 minutes early to exchange your e-ticket at the counter if required.",
          "Check your drop-off stop: Verify whether your return bus ends at Sai Tai Mai or Mo Chit 2 before ordering your ride back.",
          "Keep a flight buffer: Leave at least 4 hours between morning bus arrival in Bangkok and any onward flight from [Suvarnabhumi (BKK)](https://www.google.com/maps/search/?api=1&query=Suvarnabhumi+Airport+Bangkok) or DMK."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "CHECK FLIGHTS FOR 30 SECONDS BEFORE BOOKING",
        body: "Always compare your VIP bus cost on [Skyscanner](https://www.skyscanner.co.in/) with budget airlines like [AirAsia](https://www.airasia.com/), [Nok Air](https://www.nokair.com/), and [VietJet](https://www.vietjetair.com/). Off-peak weekday carry-on fares occasionally drop to 1,400–2,200 THB round-trip and take just 85 minutes! Buses win when booking last minute or carrying 20 kg luggage. Explore stays and beaches in our [Phuket Expedition Guide](/blog/phuket-expedition-guide) and [7 Hidden Beaches in Phuket](/blog/phuket-secret-beaches-local-guide)."
      },
      {
        type: "bullet-list",
        id: "apps-and-tips",
        title: "5. Useful Apps & Comfort Tips",
        badge: "Pack Smart",
        items: [
          "Helpful apps: [12Go Asia](https://12go.asia/) for bus tickets, [Skyscanner](https://www.skyscanner.co.in/) for flight checks, [Grab](https://www.grab.com/) and [Bolt](https://bolt.eu/) for city rides, and [Google Maps](https://maps.google.com/) for live transit times.",
          "Beat cold bus AC: Pack a hoodie, neck pillow, and eye mask—overnight coaches get chilly.",
          "Keep valuables with you: Carry your passport, phone, wallet, and camera in a small bag at your seat—never in the luggage bay under the bus."
        ]
      }
    ],
    quickStats: {
      estimatedBudget:
        "1,300–1,950 THB round-trip (Local Bus) | 1,500–2,300 THB round-trip (12Go)",
      idealDuration: "12 to 14 hours each way (overnight)",
      bestMonths: "November – April (dry Andaman weather)",
      routeAccess: "Sai Tai Mai / Mo Chit 2 (Bangkok) ↔ Phuket Bus Terminal 2",
      keyGear: "Light hoodie for cold AC, neck pillow, eye mask, valuables in seat daypack"
    },
    closingQuestion:
      "For Bangkok to Phuket, do you prefer an overnight VIP 24 bus or grabbing a 1-hour budget flight deal?"
  },

  // --------------------------------------------------------------------------
  // 3. BANGKOK <-> KOH SAMUI
  // --------------------------------------------------------------------------
  {
    id: "bangkok-to-koh-samui-round-trip-cheapest",
    rootSlug: true,
    title: "Bangkok to Koh Samui: Cheapest Bus & Ferry Round-Trip Guide",
    seoTitle: "Bangkok to Koh Samui: Cheapest Bus & Ferry Guide",
    tag: "Itineraries",
    read: "5 Min Read",
    date: "Dec 25, 2026",
    img: "/assets/aistudio/route_bangkok_koh_samui.jpg",
    excerpt:
      "Simple round-trip guide from Bangkok to Koh Samui. Compare 12Go joint tickets against local Transport Co., Raja Ferry, Seatran, Lomprayah, and night sleeper trains—plus the cheap URT flight hack.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Cheapest Way to Travel Bangkok ↔ Koh Samui",
    introHook:
      "Direct flights into Koh Samui Airport are expensive, so most budget travelers take an overnight bus or sleeper train to the coast and hop onto a ferry. Here is an easy, honest comparison of booking a connected 12Go ticket versus piecing together cheaper local Thai operators—both ways.",
    highlights: [
      "Cheapest round-trip total: About 1,550–2,120 THB combining local [Transport Co. (Bus 999)](https://home.transport.co.th/) with [Raja Ferry](https://www.rajaferryport.com/) or [Seatran Ferry](https://www.seatranferry.com/).",
      "Stress-free single ticket: [12Go Asia](https://12go.asia/) and [Lomprayah](https://www.lomprayah.com/) bundle coach + boat together so delayed buses automatically move you to the next ferry.",
      "Smart mid-budget hack: Fly into [Surat Thani Airport (URT)](https://www.google.com/maps/search/?api=1&query=Surat+Thani+Airport+Thailand) instead of Samui and take a cheap airport bus + ferry combo."
    ],
    tableOfContents: [
      { id: "best-option-summary", title: "1. Compare 12Go vs Local Operators" },
      { id: "going-bangkok-to-samui", title: "2. Step-by-Step: Bangkok to Koh Samui" },
      { id: "return-samui-to-bangkok", title: "3. Step-by-Step: Returning to Bangkok" },
      { id: "samui-piers", title: "4. Pick the Right Pier (Save Taxi Money)" },
      { id: "apps-and-tips", title: "5. Useful Apps, Flight Hack & Comfort Tips" },
      { id: "logistics-stats", title: "Round-Trip Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "best-option-summary",
        title: "1. Compare Your Options (Round-Trip Cost)",
        badge: "Quick Compare",
        items: [
          "Local Bus 999 + Ferry — Cheapest overall (about 1,550–2,120 THB round-trip). Take [Transport Co. (Bus 999)](https://home.transport.co.th/) to Surat Thani/Donsak (~600–850 THB each way), then buy a [Raja Ferry](https://www.rajaferryport.com/) or [Seatran Ferry](https://www.seatranferry.com/) ticket (~170–210 THB each way).",
          "[12Go Asia](https://12go.asia/) Joint Coach + Ferry — Best value & safety (about 1,700–2,500 THB round-trip). One ticket covers both bus and boat with guaranteed transfer if traffic makes you late.",
          "[Lomprayah](https://www.lomprayah.com/) Bus + Fast Catamaran — Quickest sea ride (about 2,300–3,200 THB round-trip). Leaves conveniently from central [Khao San Road](https://www.google.com/maps/search/?api=1&query=Khao+San+Road+Bangkok).",
          "Sleeper Train + Ferry — Best overnight rest (about 1,800–3,000 THB round-trip). Book a berth on [SRT D-Ticket](https://www.dticket.railway.co.th/) to [Surat Thani Railway Station](https://www.google.com/maps/search/?api=1&query=Surat+Thani+Railway+Station+Thailand), then connect by bus and ferry."
        ]
      },
      {
        type: "bullet-list",
        id: "going-bangkok-to-samui",
        title: "2. Going: Bangkok to Koh Samui (Two Easy Routes)",
        badge: "Outbound Trip",
        items: [
          "Via [Donsak Pier (Surat Thani)](https://www.google.com/maps/search/?api=1&query=Donsak+Pier+Surat+Thani+Thailand): Leave [Sai Tai Mai](https://www.google.com/maps/search/?api=1&query=Sai+Tai+Mai+Southern+Bus+Terminal+Bangkok) in the evening, arrive at the pier next morning, and take a steady 90-minute car ferry onto Samui.",
          "Via [Chumphon (Lomprayah Pier)](https://www.google.com/maps/search/?api=1&query=Lomprayah+Pier+Chumphon+Thailand): Coach departs Khao San Road, then a fast catamaran sails via Koh Tao and Koh Phangan to Samui.",
          "Why joint tickets help: Separate DIY tickets risk missing the ferry if highway rain delays your bus. Joint tickets automatically place you on the next sailing."
        ]
      },
      {
        type: "bullet-list",
        id: "return-samui-to-bangkok",
        title: "3. Returning: Koh Samui Back to Bangkok",
        badge: "Return Trip",
        items: [
          "Cheapest way back: Catch a shared songthaew (~60–150 THB) to [Nathon Pier](https://www.google.com/maps/search/?api=1&query=Nathon+Pier+Koh+Samui) or [Lipa Noi Pier](https://www.google.com/maps/search/?api=1&query=Lipa+Noi+Pier+Koh+Samui), sail to Donsak (~170–210 THB), and board an overnight coach to Bangkok.",
          "Easiest way back: Book a combined [Lomprayah](https://www.lomprayah.com/) or [12Go Asia](https://12go.asia/) return pass with hotel-zone pickup.",
          "Monsoon tip: From October to December, large car ferries (Raja/Seatran) handle rough Gulf waves more reliably than smaller speed catamarans. Leave extra time before flights."
        ]
      },
      {
        type: "bullet-list",
        id: "samui-piers",
        title: "4. Pick the Right Samui Pier (Lower Taxi Bills)",
        badge: "Pier Guide",
        items: [
          "[Nathon Pier](https://www.google.com/maps/search/?api=1&query=Nathon+Pier+Koh+Samui) (Seatran Ferry): Best budget hub on the west coast with easy shared songthaews.",
          "[Lipa Noi Pier](https://www.google.com/maps/search/?api=1&query=Lipa+Noi+Pier+Koh+Samui) (Raja Ferry): Quieter west-coast pier, slightly farther from east-coast beaches—factor in extra van/taxi fare.",
          "[Pralarn Pier, Maenam](https://www.google.com/maps/search/?api=1&query=Pralarn+Pier+Koh+Samui) (Lomprayah): Closest to [Fisherman's Village (Bophut)](https://www.google.com/maps/search/?api=1&query=Fishermans+Village+Bophut+Koh+Samui) and [Chaweng Beach](https://www.google.com/maps/search/?api=1&query=Chaweng+Beach+Koh+Samui)—often saves 200–400 THB on taxis."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "SMART FLIGHT HACK: FLY TO SURAT THANI (URT)",
        body: "Always check [Skyscanner](https://www.skyscanner.co.in/) for cheap flights to [Surat Thani Airport (URT)](https://www.google.com/maps/search/?api=1&query=Surat+Thani+Airport+Thailand)—not Samui (USM). Budget airlines run frequent deals, and bus + ferry tickets (~350–450 THB) wait right outside arrivals. Total time drops to ~4.5 hours! Read more inside our [Koh Samui Slow Travel Guide](/koh-samui-travel-guide) and [Thailand Ferry Booking Guide](/thailand-ferry-booking-guide)."
      },
      {
        type: "bullet-list",
        id: "apps-and-tips",
        title: "5. Useful Apps & Comfort Checklist",
        badge: "Pro Tips",
        items: [
          "Booking apps: [12Go Asia](https://12go.asia/) for joint tickets, [SRT D-Ticket](https://www.dticket.railway.co.th/) for sleeper trains, [Raja Ferry](https://www.rajaferryport.com/) / [Seatran Ferry](https://www.seatranferry.com/) for boat times, and [Google Maps](https://maps.google.com/) for pier locations.",
          "Comfort pack: Bring a light sweater for cold AC, motion-sickness tablets for boat rides, and small THB cash for island taxis."
        ]
      }
    ],
    quickStats: {
      estimatedBudget:
        "1,550–2,120 THB round-trip (Local Bus + Ferry) | 2,200–3,200 THB round-trip (12Go / Lomprayah)",
      idealDuration: "11 to 14 hours each way (overnight coach or train + ferry)",
      bestMonths: "February – September (calm lower Gulf seas)",
      routeAccess: "Bangkok (Sai Tai Mai / Khao San) → Donsak or Chumphon → Koh Samui",
      keyGear: "Light jacket for AC, motion-sickness tablets, small THB cash notes"
    },
    closingQuestion:
      "Would you pick the cheaper DIY Bus 999 + Raja Ferry to Koh Samui, or sleep overnight on the SRT train?"
  },

  // --------------------------------------------------------------------------
  // 4. BANGKOK <-> PATTAYA
  // --------------------------------------------------------------------------
  {
    id: "bangkok-to-pattaya-round-trip-cheapest",
    rootSlug: true,
    title: "Bangkok to Pattaya: Cheapest Bus Guide (Ekkamai vs Mo Chit)",
    seoTitle: "Bangkok to Pattaya: Ekkamai vs Mo Chit Bus Guide",
    tag: "Itineraries",
    read: "4 Min Read",
    date: "Dec 25, 2026",
    img: "/assets/aistudio/route_bangkok_pattaya.jpg",
    excerpt:
      "The easiest round-trip guide from Bangkok to Pattaya under 320 THB. Compare Ekkamai vs Mo Chit 2 terminals, Roong Reuang Coach vs 12Go, and learn the 10 THB local baht bus loop.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Cheapest Way to Travel Bangkok ↔ Pattaya",
    introHook:
      "Pattaya is only 150 km from Bangkok—about 2 to 2.5 hours by highway. Skip expensive 1,500 THB taxis. Clean, frequent air-conditioned coaches run directly between both cities all day for under 160 THB each way.",
    highlights: [
      "Cheapest round-trip total: About 262–320 THB on official [Roong Reuang Coach](https://pattayabus.com/) buses bought straight at the terminal window.",
      "Pick the closest station: [Ekkamai](https://www.google.com/maps/search/?api=1&query=Ekkamai+Eastern+Bus+Terminal+Bangkok) for central Bangkok, [Mo Chit 2](https://www.google.com/maps/search/?api=1&query=Mo+Chit+2+Bus+Terminal+Bangkok) for Chatuchak/DMK, or [Suvarnabhumi (BKK) Gate 8](https://www.google.com/maps/search/?api=1&query=Suvarnabhumi+Airport+Bangkok) right after landing.",
      "Inside Pattaya: Ride blue shared pickup trucks (baht buses) along the main loop for just 10 THB."
    ],
    tableOfContents: [
      { id: "terminal-comparison", title: "1. Ekkamai vs Mo Chit 2 vs BKK Airport" },
      { id: "local-vs-12go", title: "2. Terminal Counter vs 12Go vs Minivans" },
      { id: "arrival-and-baht-bus", title: "3. Arriving in Pattaya & the 10 THB Baht Bus" },
      { id: "return-pattaya-to-bangkok", title: "4. Returning to Bangkok (Last Bus & Train Hack)" },
      { id: "apps-and-tips", title: "5. Useful Apps & Quick Verdict" },
      { id: "logistics-stats", title: "Round-Trip Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "terminal-comparison",
        title: "1. Pick the Best Departure Terminal",
        badge: "3 Easy Hubs",
        items: [
          "[Ekkamai Eastern Bus Terminal](https://www.google.com/maps/search/?api=1&query=Ekkamai+Eastern+Bus+Terminal+Bangkok) — Best for central Bangkok. Take the [BTS Skytrain](https://www.bts.co.th/eng/index.html) to [Ekkamai Station](https://www.google.com/maps/search/?api=1&query=Ekkamai+BTS+Station+Bangkok) (Exit 2). [Roong Reuang Coach](https://pattayabus.com/) buses cost ~131–150 THB each way (~2–2.5 hrs).",
          "[Mo Chit 2 Northern Bus Terminal](https://www.google.com/maps/search/?api=1&query=Mo+Chit+2+Bus+Terminal+Bangkok) — Best for north Bangkok & DMK Airport. Buses by [Roong Reuang Coach](https://pattayabus.com/) and [Transport Co.](https://home.transport.co.th/) cost ~135–160 THB each way (~2.5–3 hrs).",
          "[Suvarnabhumi Airport (BKK)](https://www.google.com/maps/search/?api=1&query=Suvarnabhumi+Airport+Bangkok) (Level 1, Gate 8) — Best if just landing. Direct coaches run to [Jomtien](https://www.google.com/maps/search/?api=1&query=Jomtien+Bus+Station+Pattaya) and Pattaya (~143–160 THB each way, ~2 hrs) without going into city traffic."
        ]
      },
      {
        type: "bullet-list",
        id: "local-vs-12go",
        title: "2. Local Counter vs 12Go Asia vs Minivans",
        badge: "Price Check",
        items: [
          "Direct terminal counter (Cheapest): ~262–320 THB round-trip with zero booking fees. Just walk to the signed Pattaya big-bus counter and pay cash.",
          "Shared minivans (Tighter space): ~150–180 THB each way (~300–360 THB round-trip). Slightly more flexible drops, but cramped if carrying large suitcases.",
          "[12Go Asia](https://12go.asia/) online tickets: Same buses with a small booking fee (~20–60 THB extra each way). Skip it on quiet weekdays, but use it on Friday nights, Sundays, and holidays so you do not wait in long lines."
        ]
      },
      {
        type: "bullet-list",
        id: "arrival-and-baht-bus",
        title: "3. Arriving in Pattaya & Riding for 10 THB",
        badge: "Local Hack",
        items: [
          "Main drop-off: Big coaches arrive at [North Pattaya Bus Terminal](https://www.google.com/maps/search/?api=1&query=North+Pattaya+Bus+Terminal+Thailand).",
          "Avoid expensive station taxis: Walk out to the main road for shared songthaews (20–50 THB) or check prices on [Bolt](https://bolt.eu/) and [Grab](https://www.grab.com/) instead of accepting 250–300 THB tout quotes.",
          "10 THB Baht Bus loop: Blue pickup trucks cruise non-stop along [Pattaya Beach Road](https://www.google.com/maps/search/?api=1&query=Pattaya+Beach+Road+Thailand) and Second Road. Hop in, press the bell to stop, and hand the driver 10 THB."
        ]
      },
      {
        type: "bullet-list",
        id: "return-pattaya-to-bangkok",
        title: "4. Returning: Pattaya Back to Bangkok",
        badge: "Return Trip",
        items: [
          "Where to board: Head back to [North Pattaya Bus Terminal](https://www.google.com/maps/search/?api=1&query=North+Pattaya+Bus+Terminal+Thailand) and join the clearly marked lane for Ekkamai, Mo Chit 2, or Suvarnabhumi Airport.",
          "Watch the last bus: Evening coaches typically run until about 9:00–10:00 PM. Check live schedules on [pattayabus.com](https://pattayabus.com/) before leaving the beach, especially on Sundays.",
          "Ultra-cheap train option: Once a day on weekdays, [SRT Train #283/#284](https://www.dticket.railway.co.th/) runs between [Hua Lamphong Station](https://www.google.com/maps/search/?api=1&query=Hua+Lamphong+Railway+Station+Bangkok) and Pattaya for ~31 THB one-way (slower, ~3.5 hours, very scenic)."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "SIMPLE VERDICT: DO THIS FOR 90% OF TRIPS",
        body: "Ride the BTS to [Ekkamai](https://www.google.com/maps/search/?api=1&query=Ekkamai+Eastern+Bus+Terminal+Bangkok), buy a direct [Roong Reuang Coach](https://pattayabus.com/) ticket at the counter, and take the same bus back from [North Pattaya Bus Terminal](https://www.google.com/maps/search/?api=1&query=North+Pattaya+Bus+Terminal+Thailand). Total cost: roughly 262–300 THB round-trip! Combining stops? See our [7-Day Bangkok, Pattaya & Koh Chang Circuit](/blog/thailand-bangkok-pattaya-koh-chang)."
      },
      {
        type: "bullet-list",
        id: "apps-and-tips",
        title: "5. Useful Apps to Keep Ready",
        badge: "Apps List",
        items: [
          "[BTS Skytrain](https://www.bts.co.th/eng/index.html) & [MRT Bangkok](https://metro.bemplc.co.th/Index?lang=en) — reach Ekkamai or Mo Chit 2 without sitting in traffic.",
          "[Bolt](https://bolt.eu/) & [Grab](https://www.grab.com/) — compare fair local cab fares inside Pattaya if staying off the main Beach Road loop.",
          "[12Go Asia](https://12go.asia/) & [Google Maps](https://maps.google.com/) — lock weekend seats and pin exact bus stations."
        ]
      }
    ],
    quickStats: {
      estimatedBudget:
        "262–320 THB round-trip (Local Bus) | 300–440 THB round-trip (Van / 12Go) | ~62 THB (Daily Train)",
      idealDuration: "2 to 2.5 hours each way (3+ hrs on weekend evenings)",
      bestMonths: "November – March (comfortable beach weather)",
      routeAccess: "Ekkamai / Mo Chit 2 / BKK Gate 8 ↔ North Pattaya Bus Terminal",
      keyGear: "10 THB coins for baht buses, light layer for bus AC"
    },
    closingQuestion:
      "Do you usually catch the Pattaya bus from Ekkamai BTS or directly from Suvarnabhumi Airport Gate 8?"
  },

  // --------------------------------------------------------------------------
  // 5. HANOI <-> HA LONG BAY
  // --------------------------------------------------------------------------
  {
    id: "hanoi-to-ha-long-bay-round-trip-cheapest",
    rootSlug: true,
    title: "Hanoi to Ha Long Bay: Cheapest Bus & Limousine Round-Trip Guide",
    seoTitle: "Hanoi to Ha Long Bay: Cheapest Bus & Limousine Guide",
    tag: "Itineraries",
    read: "5 Min Read",
    date: "Dec 24, 2026",
    img: "/assets/aistudio/route_hanoi_halong_bay.jpg",
    excerpt:
      "Clear round-trip guide between Hanoi and Ha Long Bay. Compare cheap local buses from My Dinh/Gia Lam against Old Quarter limousine vans, with map links to both cruise ports.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Simplest Way to Travel Hanoi ↔ Ha Long Bay",
    introHook:
      "Thanks to the modern coastal expressway, Hanoi to Ha Long Bay takes just 2.5 to 3 hours. The key choice is simple: save maximum cash with a local public coach to Bai Chay Bus Station, or pay a little more for a comfortable limousine van that picks you up right at your Old Quarter hotel and drops you at the boat pier.",
    highlights: [
      "Cheapest round-trip total: About 340,000–520,000 VND (local coach from My Dinh or Gia Lam + short [Grab](https://www.grab.com/) ride to your pier).",
      "Best value overall: About 500,000–800,000 VND round-trip for a 9-seat VIP limousine van with door-to-door Old Quarter pickup.",
      "Important check: Confirm whether your cruise leaves from [Tuan Chau Marina](https://www.google.com/maps/search/?api=1&query=Tuan+Chau+Marina+Ha+Long) or [Ha Long International Cruise Port](https://www.google.com/maps/search/?api=1&query=Ha+Long+International+Cruise+Port+Vietnam)—they are 15 km apart!"
    ],
    tableOfContents: [
      { id: "best-option-summary", title: "1. Compare Local Buses vs Limousines vs Apps" },
      { id: "going-hanoi-to-halong", title: "2. Step-by-Step: Hanoi to Ha Long Bay" },
      { id: "return-halong-to-hanoi", title: "3. Step-by-Step: Returning to Hanoi" },
      { id: "pier-vs-station", title: "4. Know Your Drop-Off Point (Map Pins)" },
      { id: "apps-and-tips", title: "5. Useful Apps & Avoiding Shuttle Markups" },
      { id: "logistics-stats", title: "Round-Trip Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "best-option-summary",
        title: "1. Compare Your Options (Round-Trip Cost)",
        badge: "Quick Compare",
        items: [
          "Public Local Bus — Cheapest overall (about 240,000–360,000 VND bus round-trip, plus short Grab to pier). Reliable local operators like Kumho Viet Thanh, Phuc Xuyen, and Ka Long leave from My Dinh or Gia Lam stations.",
          "Tourist Express Coach (45-seat) — Good middle option (about 360,000–560,000 VND round-trip). Usually drops closer to the cruise area than public buses.",
          "9-Seat VIP Limousine Van — Best comfort for the price (about 500,000–800,000 VND round-trip). Picks you up in the Old Quarter, uses the fast expressway, and drops directly at your cruise terminal.",
          "Where to book online: Compare local Vietnamese prices on [Vexere](https://vexere.com/) (cheapest local app) or English card bookings on [12Go Asia](https://12go.asia/)."
        ]
      },
      {
        type: "bullet-list",
        id: "going-hanoi-to-halong",
        title: "2. Going: Hanoi to Ha Long Bay",
        badge: "Outbound Trip",
        items: [
          "For day cruises: Leave Hanoi between 6:00 AM and 8:30 AM so you reach the pier before boarding (~11:30 AM–12:00 PM).",
          "Limousine pickup: Most vans collect travelers right inside [Hanoi Old Quarter](https://www.google.com/maps/search/?api=1&query=Old+Quarter+Hanoi+Vietnam) or near [Hanoi Opera House](https://www.google.com/maps/search/?api=1&query=Hanoi+Opera+House+Vietnam).",
          "Public bus stations: Take a quick [Grab](https://www.grab.com/) to [My Dinh Bus Station](https://www.google.com/maps/search/?api=1&query=My+Dinh+Bus+Station+Hanoi) (west Hanoi) or [Gia Lam Bus Station](https://www.google.com/maps/search/?api=1&query=Gia+Lam+Bus+Station+Hanoi) (across the river) and buy tickets inside the official counter."
        ]
      },
      {
        type: "bullet-list",
        id: "return-halong-to-hanoi",
        title: "3. Returning: Ha Long Bay Back to Hanoi",
        badge: "Return Trip",
        items: [
          "After an overnight cruise: Most boats return around 11:00–11:30 AM. Book a 12:00–12:30 PM bus or van pickup right from the pier lounge.",
          "After a day cruise: Return vans typically leave around 5:30–6:00 PM and reach Hanoi around 8:30–9:00 PM.",
          "Straight to the airport: Several limousine vans run directly to [Noi Bai International Airport (HAN)](https://www.google.com/maps/search/?api=1&query=Noi+Bai+International+Airport+Hanoi) (~400,000–550,000 VND one-way)—keep a 3–4 hour buffer before your flight."
        ]
      },
      {
        type: "bullet-list",
        id: "pier-vs-station",
        title: "4. Check Your Exact Port Name (Do Not Mix These Up!)",
        badge: "Map Pins",
        items: [
          "[Tuan Chau Marina](https://www.google.com/maps/search/?api=1&query=Tuan+Chau+Marina+Ha+Long): On Tuan Chau Island—used by many traditional overnight and day boats.",
          "[Ha Long International Cruise Port](https://www.google.com/maps/search/?api=1&query=Ha+Long+International+Cruise+Port+Vietnam): Separate modern terminal in Bai Chay (~15 km away from Tuan Chau). Double-check your booking voucher!",
          "[Bai Chay Bus Station](https://www.google.com/maps/search/?api=1&query=Bai+Chay+Bus+Station+Ha+Long): Inland public coach station—requires a quick 10–20 minute [Grab](https://www.grab.com/) to reach either cruise port."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "SKIP EXPENSIVE CRUISE-AGENCY SHUTTLE MARKUPS",
        body: "Some tour desks charge 500,000–750,000 VND per seat for a basic shuttle. Always check the same limousine on [Vexere](https://vexere.com/) or [12Go Asia](https://12go.asia/) first—booking yourself often saves 200,000–400,000 VND per person! Plan the full trip with our [Ha Long Bay Cruise Planning Guide](/ha-long-bay-cruise-planning-guide) and [Hanoi Old Quarter Walking Guide](/hanoi-old-quarter-walking-guide)."
      },
      {
        type: "bullet-list",
        id: "apps-and-tips",
        title: "5. Useful Apps & Packing Tips",
        badge: "Apps List",
        items: [
          "[Vexere](https://vexere.com/) & [12Go Asia](https://12go.asia/) — compare real bus and limousine fares online.",
          "[Grab](https://www.grab.com/) — fixed-price rides between Bai Chay station, hotels, and piers with zero haggling.",
          "[Google Maps](https://maps.google.com/) — save your exact pier pin offline before boarding."
        ]
      }
    ],
    quickStats: {
      estimatedBudget:
        "340,000–520,000 VND round-trip (Local Bus + Grab) | 500,000–800,000 VND round-trip (Limousine)",
      idealDuration: "2.5 to 3 hours each way via expressway",
      bestMonths: "March – May & September – November (clearer skies & calm water)",
      routeAccess: "Hanoi Old Quarter / My Dinh / Gia Lam ↔ Tuan Chau or Ha Long Cruise Port",
      keyGear: "Saved pier map pin, light jacket for strong van AC, small VND cash"
    },
    closingQuestion:
      "For Ha Long Bay, do you prefer door-to-door limousine pickup or saving extra cash on the local My Dinh coach?"
  },

  // --------------------------------------------------------------------------
  // 6. KUALA LUMPUR <-> LANGKAWI
  // --------------------------------------------------------------------------
  {
    id: "kuala-lumpur-to-langkawi-round-trip-cheapest",
    rootSlug: true,
    title: "Kuala Lumpur to Langkawi: Cheapest Bus, Ferry & Flight Guide",
    seoTitle: "KL to Langkawi: Cheapest Bus, Ferry & Flight Guide",
    tag: "Itineraries",
    read: "5 Min Read",
    date: "Dec 23, 2026",
    img: "/assets/aistudio/route_kl_langkawi.jpg",
    excerpt:
      "Honest round-trip guide from Kuala Lumpur to Langkawi. Compare TBS buses + official Langkawi Ferry Line (Kuala Perlis vs Kuala Kedah), KTM ETS trains, and when budget flights actually cost less.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Cheapest Way to Travel Kuala Lumpur ↔ Langkawi",
    introHook:
      "To reach Langkawi overland from Kuala Lumpur, you ride a bus or train north to a coastal jetty, then cross by ferry into Kuah Jetty (~9 to 10.5 hours total). Before committing to that overnight trip, always compare it with carry-on flight deals—because on quiet weekdays, flying actually costs about the same and saves 8 hours!",
    highlights: [
      "Cheapest overland round-trip: About 135–175 MYR using a bus from [TBS](https://www.google.com/maps/search/?api=1&query=Terminal+Bersepadu+Selatan+TBS+Kuala+Lumpur) to [Kuala Perlis](https://www.google.com/maps/search/?api=1&query=Kuala+Perlis+Ferry+Terminal+Malaysia) + [Langkawi Ferry Line](https://www.langkawiferryline.com/).",
      "Fastest mainland jetty: Kuala Perlis takes ~1 hr 15 min by ferry, beating Kuala Kedah (~1 hr 45 min).",
      "Always check flights first: Early deals on [AirAsia](https://www.airasia.com/), [Batik Air](https://www.batikair.com/), and [Firefly](https://www.fireflyz.com.my/) via [Skyscanner](https://www.skyscanner.co.in/) sometimes drop to 100–180 MYR round-trip!"
    ],
    tableOfContents: [
      { id: "best-option-summary", title: "1. Compare Bus+Ferry vs Train vs Flights" },
      { id: "going-kl-to-langkawi", title: "2. Step-by-Step: Kuala Lumpur to Langkawi" },
      { id: "return-langkawi-to-kl", title: "3. Step-by-Step: Returning to Kuala Lumpur" },
      { id: "jetty-comparison", title: "4. Kuala Perlis vs Kuala Kedah Jetty" },
      { id: "apps-and-tips", title: "5. Useful Apps & Booking Checklist" },
      { id: "logistics-stats", title: "Round-Trip Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "best-option-summary",
        title: "1. Compare Your Options (Round-Trip Cost)",
        badge: "Quick Compare",
        items: [
          "Express Bus + Ferry via Kuala Perlis — Cheapest overland (about 135–175 MYR round-trip). Bus costs ~45–60 MYR each way (Maraliner, Sani Express, Cosmic Express, Plusliner). Ferry costs ~21–27 MYR each way via [Langkawi Ferry Line](https://www.langkawiferryline.com/).",
          "[KTM ETS](https://www.ktmb.com.my/) Train + Ferry — Most comfortable overland (about 240–340 MYR round-trip). Ride the fast electric train from [KL Sentral](https://www.google.com/maps/search/?api=1&query=KL+Sentral+Kuala+Lumpur) to Arau or Alor Setar, then take a short [Grab](https://www.grab.com/) to the jetty.",
          "Budget Flights — Often cheapest with cabin bags (about 100–180 MYR round-trip off-peak). Compare [AirAsia](https://www.airasia.com/), [Batik Air](https://www.batikair.com/), and [Firefly](https://www.fireflyz.com.my/) on [Skyscanner](https://www.skyscanner.co.in/). Bus + ferry wins when booking last minute, during holidays, or with heavy checked luggage."
        ]
      },
      {
        type: "bullet-list",
        id: "going-kl-to-langkawi",
        title: "2. Going: Kuala Lumpur to Langkawi (Step by Step)",
        badge: "Outbound Trip",
        items: [
          "Step 1 — Go to [TBS Bus Terminal](https://www.google.com/maps/search/?api=1&query=Terminal+Bersepadu+Selatan+TBS+Kuala+Lumpur): Take [KLIA Transit](https://www.kliaekspres.com/) or the LRT Sri Petaling line ([Rapid KL](https://myrapid.com.my/)) to [Bandar Tasik Selatan Station](https://www.google.com/maps/search/?api=1&query=Bandar+Tasik+Selatan+Station+Kuala+Lumpur) and walk straight across the bridge.",
          "Step 2 — Take an overnight bus north (~7–8 hours): Depart between 9:30 PM and 11:00 PM so you reach the jetty early morning for the first boats.",
          "Step 3 — Cross by ferry to [Kuah Jetty](https://www.google.com/maps/search/?api=1&query=Kuah+Jetty+Langkawi+Malaysia): Show your [Langkawi Ferry Line](https://www.langkawiferryline.com/) e-ticket. From Kuah, ride [Grab](https://www.grab.com/) (~25–30 minutes) to [Pantai Cenang](https://www.google.com/maps/search/?api=1&query=Pantai+Cenang+Beach+Langkawi)."
        ]
      },
      {
        type: "bullet-list",
        id: "return-langkawi-to-kl",
        title: "3. Returning: Langkawi Back to Kuala Lumpur",
        badge: "Return Trip",
        items: [
          "Leave a 1.5–2 hour gap: Always book your return ferry from [Kuah Jetty](https://www.google.com/maps/search/?api=1&query=Kuah+Jetty+Langkawi+Malaysia) well before your mainland bus or train leaves.",
          "Peak weekend tip: Ferry tickets sell out quickly during Malaysian school holidays—book both legs early directly on [Langkawi Ferry Line](https://www.langkawiferryline.com/).",
          "Smooth rail upgrade: Tired after island hopping? Grab 25 minutes from Kuala Perlis to [Arau Station](https://www.google.com/maps/search/?api=1&query=Arau+Railway+Station+Perlis) and ride the smooth [KTM ETS](https://www.ktmb.com.my/) back to [KL Sentral](https://www.google.com/maps/search/?api=1&query=KL+Sentral+Kuala+Lumpur)."
        ]
      },
      {
        type: "bullet-list",
        id: "jetty-comparison",
        title: "4. Kuala Perlis vs Kuala Kedah Jetty (Pick the Right One)",
        badge: "Jetty Guide",
        items: [
          "[Kuala Perlis Jetty](https://www.google.com/maps/search/?api=1&query=Kuala+Perlis+Ferry+Terminal+Malaysia) — Faster & cheaper boat (~1 hr 15 min, ~21–27 MYR one-way). The bus station is right next to the ferry terminal!",
          "[Kuala Kedah Jetty](https://www.google.com/maps/search/?api=1&query=Kuala+Kedah+Ferry+Terminal+Malaysia) — Longer crossing (~1 hr 45 min, ~26.50–34.50 MYR one-way), closest to [Alor Setar Railway Station](https://www.google.com/maps/search/?api=1&query=Alor+Setar+Railway+Station+Kedah) for train connections."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "DO NOT SKIP THE QUICK FLIGHT CHECK",
        body: "For Kuala Lumpur ↔ Langkawi, never assume the bus is cheaper. Check [Skyscanner](https://www.skyscanner.co.in/) first—promo carry-on fares take 1 hour instead of 10! Pair your island trip with our [Langkawi 3-Day Cost Guide](/langkawi-travel-cost) and [Malaysia Public Transport Guide](/malaysia-public-transport-guide)."
      },
      {
        type: "bullet-list",
        id: "apps-and-tips",
        title: "5. Useful Booking Apps & Packing Tips",
        badge: "Apps List",
        items: [
          "Bus ticket apps: Compare live local buses on [redBus Malaysia](https://www.redbus.my/), [Easybook](https://www.easybook.com/), or [12Go Asia](https://12go.asia/).",
          "Official ferry & train sites: Always book boats straight on [Langkawi Ferry Line](https://www.langkawiferryline.com/) and trains on [KTM ETS](https://www.ktmb.com.my/) to skip middleman fees.",
          "Pack a jacket: Overnight buses and air-conditioned ferry cabins stay very cold—and save your QR ticket offline before boarding."
        ]
      }
    ],
    quickStats: {
      estimatedBudget:
        "135–175 MYR round-trip (Bus + Ferry) | 240–340 MYR (ETS Train + Ferry) | 100–180 MYR (Promo Flight)",
      idealDuration: "9 to 10.5 hours overland each way | ~1 hour by flight",
      bestMonths: "November – April (calm seas & sunny island days)",
      routeAccess: "TBS / KL Sentral → Kuala Perlis or Kuala Kedah ↔ Kuah Jetty, Langkawi",
      keyGear: "Warm jacket for cold ferry/bus AC, offline ferry QR ticket, Grab app"
    },
    closingQuestion:
      "For Kuala Lumpur to Langkawi, would you take the overnight TBS bus + ferry or hunt a 1-hour flight deal?"
  }
];
