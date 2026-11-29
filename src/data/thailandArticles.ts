import type { BlogPost } from "../blogData";

const CHECKED_DATE = "Nov 13, 2026";
const AUTHOR = "Khilesh Sammal";
const AUTHOR_ROLE = "Travel Photographer & Full-Stack Marketer";
const AUTHOR_BIO =
  "Khilesh Sammal is a travel photographer and full-stack marketer who documents slow-travel guides, verified route logistics, and field photography across India and Southeast Asia.";

const THAI_EMBASSY_VISA = "[Thai Embassy New Delhi — Visa](https://newdelhi.thaiembassy.org/en/page/visa)";
const THAI_TDAC = "[Thailand Immigration Bureau — TDAC instructions](https://tdac.immigration.go.th/manual/en/index.html)";
const TAT_OFFICIAL = "[Tourism Authority of Thailand](https://www.tourismthailand.org/)";

export const THAILAND_NEW_ARTICLES: BlogPost[] = [
  // 1
  {
    id: "thailand-trip-cost-from-india",
    rootSlug: true,
    title: "Thailand Trip Cost from India: A Realistic Budget",
    seoTitle: "Thailand Trip Cost from India: A Realistic Budget | Lens & Latitude",
    tag: "Strategy",
    read: "7 Min Read",
    date: CHECKED_DATE,
    img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
    excerpt: "Realistic Thailand trip cost from India across budget, comfortable, and photography styles with dated sample expenses for flights, stays, ferries, and food.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Understanding Real Thailand Costs from India",
    introHook: "There is no single fixed price for a Thailand holiday because return airfare, island transfers, and hotel location swing dramatically by season. Breaking expenses into three clear travel styles lets you plan from observed examples rather than guesswork.",
    highlights: [
      "Compare realistic 7-day sample budgets across backpacker, comfortable mid-range, and photography-focused styles.",
      "Track the biggest cost multipliers: high-season beach rooms, speedboat island transfers, and domestic flight baggage.",
      "Always verify current entry rules via official Thai diplomatic channels and pair attraction plans with dated local fares."
    ],
    tableOfContents: [
      { id: "three-travel-styles", title: "Three Travel Styles & Dated Sample Budgets" },
      { id: "cost-drivers", title: "What Changes Your Final Trip Total" },
      { id: "receipt-ledger", title: "Sample Category Allocation & Receipt Notes" },
      { id: "logistics-stats", title: "Trip Budget & Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "three-travel-styles",
        title: "Three Travel Styles & Dated Sample Budgets",
        subtitle: "Example 7-Day Estimates (Checked Nov 13, 2026)",
        body: `Instead of promising one universal figure, plan around how you actually travel. As of ${CHECKED_DATE}, return economy flights from major Indian hubs (Delhi, Mumbai, Bengaluru, Kolkata) typically anchor 35–45% of total spend. All figures below are dated planning examples excluding personal luxury shopping.`
      },
      {
        type: "bullet-list",
        title: "Example 7-Day Budgets per Person (INR & USD Reference)",
        badge: "Dated Examples",
        items: [
          "Budget Slow-Traveler (₹42,000–₹55,000 / ~$500–$650 USD): Advance promo flights, clean private hostel rooms or guesthouses, street food stalls, public ferries/trains, and 1–2 national park excursions.",
          "Comfortable Mid-Range (₹68,000–₹92,000 / ~$800–$1,100 USD): Direct flights with checked baggage, boutique 3–4 star stays, [Grab](https://www.grab.com) or [Bolt](https://bolt.eu) airport transfers, café stops, and one curated island day charter.",
          "Photography-Focused Expedition (₹95,000–₹130,000+ / ~$1,120–$1,550+ USD): Flexible morning-light stays near piers or old towns, private longtail boats before tour hours, domestic flights with extra camera luggage, and weather buffer nights."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "LIVE FLIGHT, ENTRY FEE & TAX CHECK",
        body: `Before locking non-refundable bookings, check whether visa fees or exemption rules currently apply via ${THAI_EMBASSY_VISA} and verify seasonal airport/hotel tariffs—airline baggage and island boat transfers move your total far more than street meals.`
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Andaman coast longtail boats — morning private charters cost more upfront than group tours but double photographic light quality."
      },
      {
        type: "text",
        id: "cost-drivers",
        title: "What Changes Your Final Trip Total",
        subtitle: "Seasonality, Transfers & Booking Lead Time",
        body: "Travel window dictates room tariffs: November–March peak dry months often cost 40–80% more on Phuket, Krabi, and Koh Samui beachfronts than May–October shoulder months. Choosing one region (such as Phuket + Krabi, or Bangkok + Koh Chang) avoids domestic airfare bloat and wasted transit days."
      },
      {
        type: "bullet-list",
        id: "receipt-ledger",
        title: "Transparent Expense Categories to Budget",
        badge: "Line-Item Checklist",
        items: [
          "Flights & Baggage: Compare low-cost carriers after adding 15–20kg cabin/checked camera bag fees.",
          "Daily Meals: Street stalls (60–120 THB), casual restaurants (200–400 THB), specialty coffee stops (100–160 THB).",
          "Local Transit & Island Ferries: Public ferries vs speedboats, pier taxis, and ATM withdrawal fees (always decline DCC).",
          "Travel Insurance & Connectivity: Medical/evacuation coverage plus a local tourist SIM or travel eSIM."
        ]
      }
    ],
    quickStats: {
      estimatedBudget: "₹42,000–₹92,000+ per person for 7 days (Example Nov 2026)",
      idealDuration: "7 to 9 Days (Single-region slow focus)",
      bestMonths: "November – March (Peak dry) | May – October (Green shoulder savings)",
      routeAccess: "Direct flights from DEL, BOM, BLR, MAA, CCU into BKK, DMK, HKT, or CNX",
      keyGear: "Lightweight carry-on pack, zero-forex backup card, cash pouch for small THB notes"
    },
    closingQuestion: "Which spend category surprised you most on your last Southeast Asia trip—ferry transfers, hotels, or baggage fees?"
  },

  // 2
  {
    id: "thailand-entry-requirements-for-indians",
    rootSlug: true,
    title: "Thailand Entry Requirements for Indian Travellers",
    seoTitle: "Thailand Entry Requirements for Indian Travellers | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Suvarnabhumi_Airport_Terminal_E_interior_at_dusk.jpg/960px-Suvarnabhumi_Airport_Terminal_E_interior_at_dusk.jpg",
    excerpt: "Essential pre-flight checklist for Indian travellers entering Thailand, covering passport rules, visa or exemption verification, and TDAC digital arrival steps.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Verify Rules Before Every Departure",
    introHook: "Thailand updates entry policies, permitted stay durations, and digital arrival formalities periodically—never rely on outdated social media reels or assume any exemption is permanent. Checking official government portals 72 hours before boarding protects your trip.",
    highlights: [
      `Verify current visa or exemption eligibility for Indian ordinary passport holders through the ${THAI_EMBASSY_VISA}.`,
      `Review Thailand Digital Arrival Card (TDAC) instructions with the ${THAI_TDAC} ahead of check-in.`,
      "Carry offline copies of onward flights, accommodation bookings, proof of funds, and [travel medical insurance](/thailand-travel-insurance-guide)."
    ],
    tableOfContents: [
      { id: "official-verification", title: "Visa vs. Exemption: Check Official Sources" },
      { id: "tdac-process", title: "Thailand Digital Arrival Card (TDAC)" },
      { id: "preflight-checklist", title: "Pre-Flight Immigration Document Checklist" },
      { id: "logistics-stats", title: "Entry Readiness Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "official-verification",
        title: "Visa vs. Exemption: Check Official Sources",
        subtitle: `Policy Status Note (Checked on ${CHECKED_DATE})`,
        body: `Entry conditions for Indian ordinary passport holders depend on active bilateral notices and Thai Ministry of Foreign Affairs announcements. Always confirm your permitted stay length, passport validity minimum (typically at least 6 months), and whether pre-approved e-Visa or visa-exempt entry applies via ${THAI_EMBASSY_VISA}.`
      },
      {
        type: "text",
        id: "tdac-process",
        title: "Thailand Digital Arrival Card (TDAC)",
        subtitle: "Mandatory Digital Arrival Preparation",
        body: `Before landing in Thailand, review the official submission window and field requirements published on ${THAI_TDAC}. Ensure your passport number, flight code, and first-night accommodation address match your bookings exactly, and save the confirmation QR/PDF offline on your phone.`
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "IMPORTANT IMMIGRATION NOTICE",
        body: "Even when you hold a valid visa or exemption, final entry permission and granted stay duration are always decided by the Immigration Officer at the port of arrival. Never use unverified third-party visa agents charging hidden 'express' fees."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Keep printed and offline PDF copies of your passport bio page, onward itinerary, and hotel confirmations handy at border counters."
      },
      {
        type: "bullet-list",
        id: "preflight-checklist",
        title: "Pre-Flight Document Checklist for Indian Travellers",
        badge: `Checked ${CHECKED_DATE}`,
        items: [
          "Passport Integrity: Clear machine-readable page, undamaged pages, and at least 6 months validity from arrival date.",
          "TDAC & Visa Confirmation: Official Thailand Digital Arrival Card receipt and visa grant PDF (if applicable to your stay).",
          "Onward or Return Flight Proof: Confirmed ticket showing departure within your authorized stay period.",
          "Accommodation Details: Hotel reservations matching your arrival dates with full street address and phone number.",
          "Sufficient Funds & Insurance: Accessible cash/cards meeting current Thai immigration minimums plus valid travel medical insurance."
        ]
      }
    ],
    quickStats: {
      estimatedBudget: "Varies by visa type or exemption notice (check official fee table)",
      idealDuration: `Confirm permitted days on ${THAI_EMBASSY_VISA} before booking`,
      bestMonths: "Year-round entry; check 7–14 days prior to flight",
      routeAccess: `Official [TDAC Portal](https://tdac.immigration.go.th) & international airports (BKK, DMK, HKT, CNX)`,
      keyGear: "Passport pouch, printed backup folder, offline cloud/phone PDFs"
    },
    closingQuestion: "Do you prefer keeping printed paper folders for border control or relying purely on offline phone PDFs?"
  },

  // 3
  {
    id: "thailand-travel-insurance-guide",
    rootSlug: true,
    title: "Thailand Travel Insurance Guide for Indian Travellers",
    seoTitle: "Thailand Travel Insurance Guide for Indian Travellers | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
    excerpt: "Practical Thailand travel insurance guide from India: ~₹800 quotes for 7–10 days (Bajaj, Tata AIG, HDFC), deductibles, inclusions, exclusions, and policy T&Cs.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "How to Choose the Right Thailand Travel Insurance Policy",
    introHook: "A single emergency hospital visit in Thailand can easily cost far more than your flights and hotels combined. You do not need an overpriced plan—just pick a reliable policy from an established Indian insurer, check the deductible, read what is included and excluded, and keep your soft copy ready before you board.",
    highlights: [
      "A 7–10 day Thailand policy from [Bajaj Allianz](https://www.bajajallianz.com), [Tata AIG](https://www.tataaig.com), or [HDFC ERGO](https://www.hdfcergo.com) typically costs around ₹800 INR when compared on [Policybazaar](https://www.policybazaar.com) (not sponsored — just what I mostly use).",
      "Buy your policy at least 24 hours before your flight, check the deductible amount carefully, and read the full Terms & Conditions PDF before paying.",
      "Review every inclusion and exclusion line by line and save an offline soft copy of the policy certificate and emergency helpline numbers on your phone."
    ],
    tableOfContents: [
      { id: "approximate-cost-insurers", title: "Approx Quote (₹800) & Trusted Insurers" },
      { id: "buy-24-hours-before", title: "Buy at Least 24 Hours Before Your Flight" },
      { id: "check-deductible", title: "Check the Deductible Before Picking a Plan" },
      { id: "policy-includes", title: "What Your Travel Insurance Includes" },
      { id: "policy-excludes", title: "What Your Travel Insurance Excludes" },
      { id: "terms-and-soft-copy", title: "Read Terms & Conditions & Keep a Soft Copy" },
      { id: "logistics-stats", title: "Insurance Prep Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "approximate-cost-insurers",
        title: "Approx Quote (~₹800 INR for 7–10 Days) & Trusted Insurers",
        subtitle: "Comparing Bajaj Allianz, Tata AIG & HDFC ERGO via Policybazaar",
        body: "For a standard 7 to 10 day Thailand trip from India, a solid travel insurance policy typically costs approximately ₹800 INR per traveller, depending on your age and medical sum insured. Reputed Indian insurers such as [Bajaj Allianz](https://www.bajajallianz.com), [Tata AIG](https://www.tataaig.com), and [HDFC ERGO](https://www.hdfcergo.com) all offer reliable Thailand plans in this price bracket. I mostly use [Policybazaar](https://www.policybazaar.com) to compare medical limits, deductibles, and policy wordings side by side before buying (not sponsored—just the platform I personally use for quick comparisons)."
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "TRANSPARENCY & QUOTE NOTE (NOT SPONSORED)",
        body: "Mentioning [Policybazaar](https://www.policybazaar.com), [Bajaj Allianz](https://www.bajajallianz.com), [Tata AIG](https://www.tataaig.com), and [HDFC ERGO](https://www.hdfcergo.com) is not sponsored. Always verify the live quote for your exact travel dates, age, and coverage limit ($50,000 to $100,000+ USD medical cover) directly on the insurer or aggregator checkout page."
      },
      {
        type: "text",
        id: "buy-24-hours-before",
        title: "Buy Your Policy at Least 24 Hours Before Your Flight",
        subtitle: "Avoid Last-Minute Airport Purchases & Coverage Gaps",
        body: "Do not wait until you reach the airport boarding gate to buy travel insurance. Purchase and download your policy at least 24 hours before your scheduled flight departure from India. Many insurers do not allow policy issuance once you have already departed India, and buying early ensures your trip delay, missed connection, and baggage delay coverage starts cleanly from departure day."
      },
      {
        type: "text",
        id: "check-deductible",
        title: "Check the Deductible Before Selecting a Plan",
        subtitle: "Why the Cheapest Premium Can Cost More During a Claim",
        body: "Before you click pay, check the deductible (also called policy excess) shown in the policy schedule. A deductible is the fixed initial amount you must pay out of pocket on each claim before the insurer pays the remaining balance. For example, a plan with a $100 USD deductible means you pay the first $100 of a medical bill yourself. Comparing the deductible alongside the premium helps you avoid surprises if you ever file a claim."
      },
      {
        type: "bullet-list",
        id: "policy-includes",
        title: "What Travel Insurance Typically Includes",
        badge: "Core Inclusions",
        items: [
          "Emergency Hospitalization & Medical Expenses: Inpatient hospital stays, doctor consultations, diagnostics, and prescribed medicines for sudden illness or injury in Thailand.",
          "Cashless Hospital Support & 24/7 Assistance: Direct hospital billing coordination through the insurer's international assistance network when pre-authorized.",
          "Medical Evacuation & Repatriation: Emergency medical transport to an appropriate facility or back to India if medically necessary.",
          "Flight Delay & Trip Cancellation: Reimbursement or fixed allowance if your flight is delayed beyond the policy's qualifying hour threshold or cancelled for a covered reason.",
          "Checked Baggage Delay, Loss & Passport Loss: Compensation for essential purchases on delayed checked bags or emergency passport replacement expenses."
        ]
      },
      {
        type: "bullet-list",
        id: "policy-excludes",
        title: "What Travel Insurance Usually Excludes",
        badge: "Key Exclusions",
        items: [
          "Two-Wheeler Accidents Without Proper Permits: Injuries from riding a scooter or motorbike without a valid Indian motorcycle license plus an International Driving Permit (IDP) or without wearing a helmet are commonly rejected.",
          "Adventure & Water Sports: Activities like scuba diving, parasailing, jet-skiing, or rock climbing are normally excluded unless you specifically purchase an adventure-sports add-on.",
          "Pre-Existing Medical Conditions: Ongoing illnesses or conditions existing before your trip are generally excluded except under strict life-threatening emergency clauses—check exact policy wording.",
          "Alcohol or Reckless Behaviour: Any medical claim resulting from intoxication, substance use, or unlawful acts is strictly excluded.",
          "Missing Documentation: Claims without itemized hospital bills, medical reports, or airline/police reports (such as a Property Irregularity Report for lost baggage) can be declined."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "ALWAYS READ THE TERMS & CONDITIONS WORDING",
        body: "Never rely only on a summary table. Open the full Policy Terms & Conditions PDF before buying to check sub-limits (such as room rent caps, per-ailment medical caps, and claim intimation deadlines—many insurers require notification within 24–48 hours of hospitalization)."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Verify your policy dates, passport number, deductible, and emergency helpline offline before heading to the airport."
      },
      {
        type: "text",
        id: "terms-and-soft-copy",
        title: "Read Terms & Conditions and Keep an Offline Soft Copy",
        subtitle: "Instant Access When You Need to File a Claim",
        body: "Once issued, check that your full name, passport number, date of birth, and trip start/end dates match your passport and flight tickets exactly. Read the Terms & Conditions section on claim procedure so you know when to call the international helpline. Save a soft copy (PDF) of your insurance certificate offline on your phone, keep a copy in email or cloud storage, and send one soft copy to a family member at home so anyone can reach your insurer immediately in an emergency."
      }
    ],
    quickStats: {
      estimatedBudget: "~₹800 INR approx. for 7–10 days ([Bajaj Allianz](https://www.bajajallianz.com), [Tata AIG](https://www.tataaig.com), or [HDFC ERGO](https://www.hdfcergo.com))",
      idealDuration: "Cover full departure-to-return travel dates from India",
      bestMonths: "Buy at least 24 hours before your international flight",
      routeAccess: "Compare on [Policybazaar](https://www.policybazaar.com) (not sponsored) & read full T&C PDF",
      keyGear: "Offline policy soft copy PDF, 24/7 helpline number & family backup"
    },
    closingQuestion: "Do you always check the deductible and full Terms & Conditions PDF before locking in your ~₹800 Thailand travel insurance policy?"
  },

  // 4
  {
    id: "thailand-sim-card-and-esim-guide",
    rootSlug: true,
    title: "Thailand SIM and eSIM Guide for Travellers",
    seoTitle: "Thailand SIM and eSIM Guide for Travellers | Lens & Latitude",
    tag: "Travel Tips",
    read: "5 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/SoftBank_Smartphone_USIM_Card.jpg/960px-SoftBank_Smartphone_USIM_Card.jpg",
    excerpt: "Compare Thailand airport SIM counters, city carrier stores, and travel eSIMs by hotspot support, registration rules, and privacy protection.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Staying Connected Without Surrendering Your Privacy",
    introHook: "Reliable mobile data simplifies [Grab](https://www.grab.com) rides, [Google Maps](https://maps.google.com) navigation, and digital ticket retrieval across Thailand. Choosing between a physical airport SIM from carriers like [AIS](https://www.ais.th), [dtac](https://www.dtac.co.th), or [TrueMove H](https://www.true.th) and a pre-installed [Airalo](https://www.airalo.com) eSIM comes down to phone compatibility, dual-SIM bank OTPs, and setup convenience.",
    highlights: [
      "Verify that your smartphone is carrier-unlocked and eSIM-compatible before paying for any data plan.",
      "Keep your home Indian SIM active on minimal roaming or safe storage so you don't miss banking OTPs.",
      "Only register SIM cards at official carrier counters ([AIS](https://www.ais.th), [dtac](https://www.dtac.co.th), [TrueMove H](https://www.true.th)) and never surrender your passport to unverified street resellers."
    ],
    tableOfContents: [
      { id: "sim-vs-esim", title: "Airport Counters vs. City Shops vs. eSIMs" },
      { id: "otp-hotspot", title: "Bank OTPs, Hotspot & Island Coverage" },
      { id: "privacy-checklist", title: "Registration Privacy & Setup Checklist" },
      { id: "logistics-stats", title: "Connectivity Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "sim-vs-esim",
        title: "Airport Counters vs. City Shops vs. eSIMs",
        subtitle: "Convenience vs. Rate Flexibility",
        body: "All three options work reliably across Bangkok, Phuket, Chiang Mai, and major hubs. Pre-loading an [Airalo travel eSIM](https://www.airalo.com) lets you step off the plane connected, airport carrier booths handle physical installation in minutes for a small convenience premium, and official city mall stores from [AIS](https://www.ais.th), [dtac](https://www.dtac.co.th), and [TrueMove H](https://www.true.th) offer standard local tourist packs with clear validity."
      },
      {
        type: "bullet-list",
        id: "otp-hotspot",
        title: "Choosing the Right Option for Your Workflow",
        badge: "Connectivity Matrix",
        items: [
          "[Travel eSIM (e.g. Airalo)](https://www.airalo.com): Instant arrival data without swapping tiny plastic trays; double-check if your specific eSIM plan allows tethering/hotspot to a laptop.",
          "Official Airport Carrier Booths: Ideal if your phone lacks eSIM support; staff at [AIS](https://www.ais.th), [dtac](https://www.dtac.co.th), or [TrueMove H](https://www.true.th) configure APN settings immediately and hand back your passport.",
          "Coverage Reality: Avoid expecting uniform 5G everywhere—signal strength fluctuates inside concrete cafés, mountain valleys, and remote Andaman islands."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "PRIVACY & SECURITY REMINDER",
        body: "Thai telecom regulations require ID verification (passport scan) for local physical SIM activation. Complete registration only inside official carrier kiosks or retail flagship stores ([AIS](https://www.ais.th), [dtac](https://www.dtac.co.th), [TrueMove H](https://www.true.th))—never hand your passport over to unverified street kiosks."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Download offline city maps and save your hotel address in both English and Thai script before leaving airport Wi-Fi."
      },
      {
        type: "text",
        id: "privacy-checklist",
        title: "Offline Safety & Home SIM Protection",
        subtitle: "Protect Small SIM Trays & Payment OTPs",
        body: "Always carry a SIM ejector pin and a rigid holder for your Indian SIM if you use a single-SIM slot. Keeping your home SIM active on an eSIM/dual-SIM setup (with data roaming switched off) preserves incoming bank OTP SMS verification."
      }
    ],
    quickStats: {
      estimatedBudget: "Compare dated [AIS](https://www.ais.th), [dtac](https://www.dtac.co.th), [TrueMove H](https://www.true.th) & [Airalo](https://www.airalo.com) plans prior to departure",
      idealDuration: "Match pack validity (7, 15, or 30 days) with return flight",
      bestMonths: "Year-round availability at BKK, DMK, HKT, CNX & city malls",
      routeAccess: "Official carrier kiosks in arrivals, city malls, or pre-installed [Airalo](https://www.airalo.com) eSIM",
      keyGear: "SIM ejector pin, labeled zip pouch for home SIM, offline [Google Maps](https://maps.google.com)"
    },
    closingQuestion: "Do you prefer setting up a travel eSIM before flying or picking up a local physical SIM at the airport?"
  },

  // 5
  {
    id: "thailand-atm-and-money-guide",
    rootSlug: true,
    title: "Thailand ATM and Money Guide",
    seoTitle: "Thailand ATM and Money Guide | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/SuperRich_currency_exchange_in_Dusit_Central_Park_%282026%29.jpg/960px-SuperRich_currency_exchange_in_Dusit_Central_Park_%282026%29.jpg",
    excerpt: "Manage Thai baht, ATM withdrawals, dynamic currency conversion traps, card acceptance, and emergency cash backups smoothly across Thailand.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Cash Habits & Avoiding Unnecessary Exchange Losses",
    introHook: "While hotels, malls, and ride-hailing apps accept cards smoothly, Thailand's night markets, longtail boatmen, and small street eateries run heavily on crisp Thai baht banknotes. Smart cash planning cuts hidden conversion charges.",
    highlights: [
      "Always decline Dynamic Currency Conversion (DCC) at ATMs and POS terminals so your card settles in THB.",
      "Withdraw larger planned amounts less frequently rather than dozens of tiny ATM transactions.",
      "Separate two independent cards and keep emergency foreign-currency cash in a secondary pouch."
    ],
    tableOfContents: [
      { id: "cash-vs-cards", title: "Where You Need Cash vs. Cards" },
      { id: "dcc-and-fees", title: "ATMs, Conversion Choices & Bank Fees" },
      { id: "backup-money", title: "Carrying Split Funds Safely" },
      { id: "logistics-stats", title: "Money Planning Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "cash-vs-cards",
        title: "Where You Need Cash vs. Cards",
        subtitle: "Thai Baht (THB) Day-to-Day Reality",
        body: "Across Thailand's cities and islands, convenience stores, hotels, and major restaurants take cards—often with minimum-spend thresholds. However, island piers, national park counters, tuk-tuks, laundry shops, and night-market hawker stalls expect physical THB notes (for pre-flight THB cash exchange tips, see our [Money Exchange Guide](/money-exchange-guide-for-indian-travellers))."
      },
      {
        type: "bullet-list",
        id: "dcc-and-fees",
        title: "ATM Withdrawal & Exchange Best Practices",
        badge: "Money Checklist",
        items: [
          "Decline Dynamic Currency Conversion (DCC): When an ATM or card terminal asks to charge you in INR/USD 'with guaranteed rate', choose 'Without Conversion' (THB) so your issuer processes at network rates.",
          "Check Both Sides of Fees: Thai ATMs typically display a local operator surcharge on-screen before confirming—plus your own bank may apply foreign-exchange or cash-withdrawal fees depending on card terms.",
          "Use Bank-Attached ATMs: Prefer machines physically attached to major bank branches during business hours over isolated beach-alley ATMs."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "BREAK BIG NOTES EARLY",
        body: "ATMs commonly dispense 1,000 THB bills that small tuk-tuks and market stalls struggle to change. Use legitimate convenience stores or cafés early in the day to break large bills into 100 and 20 THB notes."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Small island shops and boat piers operate smoothly when you carry neatly folded 20, 50, and 100 THB notes."
      },
      {
        type: "text",
        id: "backup-money",
        title: "Carrying Split Funds Safely",
        subtitle: "Redundancy Prevents Ruined Trip Days",
        body: "Never keep your entire cash stash and both bank cards in a single pocket. Carry one primary card plus day-cash exchanged via [Orient Exchange](https://www.orientexchange.in) or licensed Bangkok city booths like [SuperRich Thailand](https://www.superrichthailand.com), and store your backup zero-forex card ([Scapia](https://www.scapia.cards/) / [Niyo](https://goniyo.com/)) locked securely in your hotel room safe."
      }
    ],
    quickStats: {
      estimatedBudget: "Confirm live ATM & forex markups with your issuer before travel",
      idealDuration: "Carry 2–3 days of small THB cash reserve at all times",
      bestMonths: "Year-round; confirm holiday bank hours during Songkran",
      routeAccess: "Major bank ATMs & licensed changers like [SuperRich Thailand](https://www.superrichthailand.com) or [Orient Exchange](https://www.orientexchange.in)",
      keyGear: "Two separate debit/forex cards, flat money belt or inner pouch"
    },
    closingQuestion: "Have you ever accidentally clicked 'Charge in Home Currency' at an overseas ATM and noticed the spread afterward?"
  },

  // 6
  {
    id: "thailand-ferry-booking-guide",
    rootSlug: true,
    title: "How to Book Ferries in Thailand Without Missing a Connection",
    seoTitle: "How to Book Ferries in Thailand Without Missing a Connection | Lens & Latitude",
    tag: "Itineraries",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Bangkok%2C_Chao_Phraya_Express_Boat_%286223565866%29.jpg/960px-Bangkok%2C_Chao_Phraya_Express_Boat_%286223565866%29.jpg",
    excerpt: "Plan Thailand ferry connections reliably around pier check-ins, weather delays, luggage rules, and direct vs. combined bus-ferry tickets.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Mastering Pier Timing & Island Transit Buffers",
    introHook: "Missing the afternoon island ferry usually means either paying steeply for a private charter or losing a night of prepaid hotel room. Understanding pier check-in windows, weather pauses, and combined transfer tickets keeps transit smooth.",
    highlights: [
      "Arrive at major piers 45–60 minutes early to exchange digital vouchers for physical boarding stickers.",
      "Compare direct pier-to-pier tickets against combined airport/van + ferry bundles carefully.",
      "Always build a same-day buffer before catching an international or domestic evening flight."
    ],
    tableOfContents: [
      { id: "ticket-types", title: "Direct Ferry vs. Combined Van-and-Ferry Tickets" },
      { id: "sample-routes", title: "Sample Routes & Dated Schedule Reminders" },
      { id: "pier-rules", title: "Check-In Windows, Luggage & Weather Cancellations" },
      { id: "logistics-stats", title: "Ferry Logistics Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "ticket-types",
        title: "Direct Ferry vs. Combined Van-and-Ferry Tickets",
        subtitle: "Understand Every Leg Before Checkout",
        body: "Across Thailand's Andaman and Gulf piers, operators sell either pier-only crossings (where you arrange your own [Grab](https://www.grab.com), [Bolt](https://bolt.eu), or taxi to Rassada, Ao Nang, or Ao Thammachat pier) or joint van-plus-ferry packages. Joint tickets simplify solo logistics, while direct pier tickets offer tighter control over departure timing."
      },
      {
        type: "bullet-list",
        id: "sample-routes",
        title: "Sample Crossing Patterns (Verify Live Schedules Before Booking)",
        badge: `Reference Box (${CHECKED_DATE})`,
        items: [
          "Phuket (Rassada Pier) – Koh Phi Phi (Tonsai Pier): Typically ~2 hours by large passenger ferry or ~60 mins by speedboat; seasonal frequencies shift between dry and monsoon months.",
          "Trat Mainland (Ao Thammachat Pier) – Koh Chang: Roll-on car/passenger ferries run frequent daytime crossings (~30–45 mins), stopping around early evening.",
          "Cancellation Policy Check: Book directly through established ferry operators or platforms like [12Go Asia](https://12go.asia) and confirm refund/rebooking terms for rough-sea cancellations."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "NEVER FLY THE SAME MORNING AS AN ISLAND CROSSING",
        body: "Sudden wind squalls or pier congestion can delay boats by 1–3 hours. Sleep on the mainland the night before an early morning flight rather than trusting a razor-thin ferry-to-airport transfer."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Calm morning waters make early boat crossings noticeably smoother than windy mid-afternoon departures."
      },
      {
        type: "text",
        id: "pier-rules",
        title: "Check-In Windows, Luggage & Boarding Tags",
        subtitle: "Smooth Pier Handling",
        body: "Keep sensitive camera backpacks on your lap or beside you rather than letting deckhands stack hard suitcases on top of soft packs. Confirm weight or extra-baggage rules when traveling with oversized tripod cases or dive bags."
      }
    ],
    quickStats: {
      estimatedBudget: "Confirm current pier fares & pier entrance/park fees with operators",
      idealDuration: "Check in 45–60 minutes before scheduled sailing",
      bestMonths: "Nov–Apr (Andaman calm) | Check monsoon timetables May–Oct",
      routeAccess: "Rassada Pier (Phuket), Ao Nang/Klong Jilad (Krabi), Ao Thammachat (Trat)",
      keyGear: "Waterproof backpack cover, doctor-advised motion-sickness remedies, offline ticket QR"
    },
    closingQuestion: "Do you prefer larger stable passenger ferries or faster speedboats when crossing between islands?"
  },

  // 7
  {
    id: "thailand-island-hopping-guide",
    rootSlug: true,
    title: "Thailand Island-Hopping Guide for First-Time Visitors",
    seoTitle: "Thailand Island-Hopping Guide for First-Time Visitors | Lens & Latitude",
    tag: "Itineraries",
    read: "7 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Isla_Phi_Phi_Lay%2C_Tailandia%2C_2013-08-19%2C_DD_04.JPG/960px-Isla_Phi_Phi_Lay%2C_Tailandia%2C_2013-08-19%2C_DD_04.JPG",
    excerpt: "Design a balanced 7-day Thailand island-hopping itinerary by comparing Andaman vs. Gulf seasons, rest days, weather backups, and reef etiquette.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Pick One Coastline, Not Every Island on the Map",
    introHook: "First-time visitors often waste three full days crisscrossing between the Andaman Sea and the Gulf of Thailand. Focusing on a single coast matched to your travel month rewards you with calmer water, slower mornings, and better coastal light.",
    highlights: [
      "Compare the Andaman Coast (Phuket, Krabi, Phi Phi, Lanta) vs. the Gulf Coast (Samui, Phangan, Tao) by seasonal rain.",
      "Follow a sample 7-day island plan built with rest afternoons and an indoor weather backup.",
      "Practice marine-park conservation: never step on coral, use reef-safe sun protection, and carry a refillable bottle."
    ],
    tableOfContents: [
      { id: "andaman-vs-gulf", title: "Andaman Sea vs. Gulf of Thailand by Season" },
      { id: "seven-day-sample", title: "Sample 7-Day Single-Region Plan" },
      { id: "marine-stewardship", title: "Marine-Park Rules & Responsible Island Travel" },
      { id: "logistics-stats", title: "Island-Hopping Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "andaman-vs-gulf",
        title: "Andaman Sea vs. Gulf of Thailand by Season",
        subtitle: "Two Coasts, Different Monsoon Clocks",
        body: `As highlighted on ${TAT_OFFICIAL}, Thailand's two coasts operate on offset weather rhythms. The Andaman side (Phuket, Krabi, Koh Lanta) is driest roughly November through April, while the lower Gulf islands (Koh Samui, Koh Phangan, Koh Tao) often stay sunnier through mid-year months like June–August.`
      },
      {
        type: "bullet-list",
        id: "seven-day-sample",
        title: "Sample 7-Day Andaman Pace (With Weather Buffers)",
        badge: "Slow Island Blueprint",
        items: [
          "Day 1–2 (Base Arrival — Phuket Old Town or Kata): Overcome jet lag, shoot Sino-Portuguese shophouses at dusk, and arrange boat gear.",
          "Day 3–4 (Koh Phi Phi or Koh Yao Noi): Catch an early ferry, hike a viewpoint at sunrise, and keep one afternoon completely unscheduled.",
          "Day 5–6 (Krabi / Railay / Hong Islands): Transfer to Ao Nang or Krabi Town for limestone karst boat excursions.",
          "Day 7 (Mainland Buffer): Return for local markets and food stalls prior to departure—plus verify marine park closures beforehand."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "WEATHER FALLBACK PLAN",
        body: "If sea swells cancel boat tours, switch to inland cafés, heritage districts (Old Phuket Town or Krabi Town riverfront), cooking classes, or covered markets instead of risking unsafe crossings."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Limestone karsts sheltered by emerald bays reward patient morning boat departures."
      },
      {
        type: "text",
        id: "marine-stewardship",
        title: "Marine-Park Rules & Responsible Island Travel",
        subtitle: "Protecting Coral Reefs & National Parks",
        body: "Always follow National Park Ranger safety briefings, keep fins off living coral heads, never feed wild fish or monkeys, and check official seasonal closures (such as periodic reef recovery closures) right before departure."
      }
    ],
    quickStats: {
      estimatedBudget: "Varies by boat charter vs public ferry & seasonal hotel rates",
      idealDuration: "6 to 8 Days on one coastline",
      bestMonths: "Nov–Apr (Andaman) | Feb–Sep (Lower Gulf; verify exact month conditions)",
      routeAccess: "Fly directly to HKT, KBV, or USM to minimize overland bus fatigue",
      keyGear: "Refillable water bottle, reef-safe sunscreen, dry bag, water shoes"
    },
    closingQuestion: "Are you drawn more to Krabi and Phi Phi's dramatic limestone cliffs or Koh Tao's calmer diving bays?"
  },

  // 8
  {
    id: "thailand-temple-etiquette-for-visitors",
    rootSlug: true,
    title: "Thailand Temple Etiquette for Visitors",
    seoTitle: "Thailand Temple Etiquette for Visitors | Lens & Latitude",
    tag: "Photography",
    read: "5 Min Read",
    date: CHECKED_DATE,
    img: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
    excerpt: "Respectful Thailand temple etiquette and photography guidance covering modest clothing, footwear signs, silent zones, and local staff rules.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Entering Active Sacred Spaces With Respect",
    introHook: "Thailand's temples (wats) are living places of community prayer and monastic study rather than theme-park sets. Observing local cues, modest dress, and quiet photography etiquette ensures every visit feels welcome.",
    highlights: [
      "Cover shoulders, chests, and knees respectfully—do not rely on tight activewear or transparent wraps.",
      "Follow posted local signs and temple staff instructions, as specific sanctuaries maintain stricter rules.",
      "Photograph respectfully: disable camera flashes inside shrines, keep walkways clear, and ask before framing worshippers."
    ],
    tableOfContents: [
      { id: "dress-and-shoes", title: "Dress Code, Footwear & Silent Conduct" },
      { id: "staff-and-signs", title: "Why Rules Vary by Temple" },
      { id: "temple-photography", title: "Respectful Photography Boundaries" },
      { id: "logistics-stats", title: "Temple Visit Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "dress-and-shoes",
        title: "Dress Code, Footwear & Silent Conduct",
        subtitle: "Simple Everyday Courtesies",
        body: `As outlined in visitor etiquette guidance from ${TAT_OFFICIAL}, wear loose trousers or long skirts covering the knees alongside sleeved tops covering shoulders. Remove shoes wherever shoes are lined neatly outside ordination halls, step over—not on—wooden door thresholds, and lower your voice.`
      },
      {
        type: "bullet-list",
        id: "staff-and-signs",
        title: "Essential Temple Courtesies to Remember",
        badge: "Respect Checklist",
        items: [
          "Follow Local Staff & Posted Signs: Major royal complexes (such as Wat Phra Kaew) enforce stricter dress checks than quiet neighborhood temples—always defer to on-site attendants.",
          "Sacred Objects & Statues: Never climb onto temple walls, stupas, or Buddha pedestals, and never touch ceremonial drums or offerings without explicit invitation.",
          "Seated Posture: When sitting inside a prayer hall, tuck your feet politely behind or to the side rather than pointing soles toward Buddha images or monks."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "RESPECTFUL TEMPLE PHOTOGRAPHY",
        body: "Turn off shutter beep sounds and never use flash inside dim muraled halls. Keep aisles open for worshippers, avoid blocking prayer cushions with tripods, and ask verbal or eye-contact permission before photographing monks or devotees."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Morning courtyard light at Thai wats offers serene architectural framing before mid-day tour groups arrive."
      },
      {
        type: "text",
        id: "temple-photography",
        title: "Mindful Framing Over Viral Shots",
        subtitle: "Leave Only Quiet Footprints",
        body: "If a signboard reads 'No Photography' inside a sacred chapel, keep your camera inside your bag without exception. Spending five quiet minutes observing incense smoke and morning chants enriches your documentary storytelling far more than rushing ten hurried snaps."
      }
    ],
    quickStats: {
      estimatedBudget: "Free to modest local entrance fees at major historic wats",
      idealDuration: "45–90 minutes per temple complex (best at early opening)",
      bestMonths: "Year-round; early mornings avoid mid-day heat",
      routeAccess: "Wear easy slip-on shoes for repeated entry/exit",
      keyGear: "Breathable modest linen shirt/trousers, slip-on sandals, small silent prime lens"
    },
    closingQuestion: "What quiet temple ritual or architectural detail left the strongest impression on your travels?"
  },

  // 9
  {
    id: "thailand-night-markets-guide",
    rootSlug: true,
    title: "Thailand Night Markets: How to Explore Responsibly",
    seoTitle: "Thailand Night Markets: How to Explore Responsibly | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Yaowarat_at_night_%2832455695783%29.jpg/960px-Yaowarat_at_night_%2832455695783%29.jpg",
    excerpt: "Practical guide to Thailand night markets covering opening-day checks, cash bills, street food turnover, polite bargaining, and crowd-aware photography.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "How to Navigate Night Markets Smoothly",
    introHook: "Night markets bring Thai street cooking, local crafts, and evening community life together once tropical heat cools down. Arriving early with small cash notes and checking current market days prevents wasted taxi rides.",
    highlights: [
      "Always verify whether a market operates nightly, weekends-only, or weekly via current official local listings.",
      "Choose lively food stalls with high turnover and freshly cooked ingredients prepared right before you.",
      "Ask vendors politely before photographing close-up portraits or steaming woks, and keep walking aisles clear."
    ],
    tableOfContents: [
      { id: "timing-and-cash", title: "Arrival Timing, Transport & Small Cash" },
      { id: "hygiene-etiquette", title: "Food Turnover, Bargaining & Toilets" },
      { id: "market-photography", title: "Market Photography & Crowd Awareness" },
      { id: "logistics-stats", title: "Night Market Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "timing-and-cash",
        title: "Arrival Timing, Transport & Small Cash",
        subtitle: "First-Hour Calm vs. Peak Crowds",
        body: "Before heading out to evening walking streets or night markets, verify the specific opening days—some famous markets operate strictly on Fridays, Saturdays, or Sundays rather than every night. Arriving right around dusk (5:30–6:30 PM) lets you eat comfortably and scout layouts before lanes pack tight."
      },
      {
        type: "bullet-list",
        id: "hygiene-etiquette",
        title: "Practical Night Market Essentials",
        badge: "Evening Field Notes",
        items: [
          "High-Turnover Stalls: Pick vendors where food is cooked fresh to order over high heat and local diners are lining up.",
          "Polite Bargaining: Food prices are almost always fixed as posted; gentle, friendly negotiation belongs only to non-food craft/souvenir stalls when buying multiple items.",
          "Toilets & Tissues: Public market restrooms typically charge a tiny coin fee (5–10 THB); carry pocket tissues and hand sanitizer."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "CROWD & BAG AWARENESS",
        body: "Keep your cross-body sling or camera bag zipped in front of your torso in dense weekend walking streets, and step to the side of lanes when pausing to check [Google Maps](https://maps.google.com) or swap lenses."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Warm vendor lanterns and colorful market canopies shine brightest during blue hour shortly after sunset."
      },
      {
        type: "text",
        id: "market-photography",
        title: "Photography Courtesy Around Vendors",
        subtitle: "Engage First, Shoot Second",
        body: "Supporting a vendor by purchasing a skewer or mango dessert first—and flashing a polite smile before raising your camera—builds genuine warmth. Respect anyone who gestures 'no photo' and keep flash off so you don't startle cooks handling hot oil."
      }
    ],
    quickStats: {
      estimatedBudget: "200–500 THB per evening for varied street dishes & drinks (Example)",
      idealDuration: "1.5 to 2.5 Hours after sunset",
      bestMonths: "Year-round; dry evenings offer best outdoor seating",
      routeAccess: "Verify exact open days (nightly vs weekend walking streets) before riding",
      keyGear: "Small 20/50/100 THB notes, hand sanitizer, compact fast prime lens (f/1.8–f/2.8)"
    },
    closingQuestion: "Do you prefer bustling city night markets or slower coastal weekend walking streets?"
  },

  // 10
  {
    id: "thailand-foods-first-time-visitors-should-try",
    rootSlug: true,
    title: "Thai Foods First-Time Visitors Should Try",
    seoTitle: "Thai Foods First-Time Visitors Should Try | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Pad_Thai_with_Pork_-_Unithai.jpg/960px-Pad_Thai_with_Pork_-_Unithai.jpg",
    excerpt: "Explore essential Thai dishes for first-time travellers—from pad thai and som tam to regional southern curries—plus spice levels and allergy phrases.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Understanding Balance: Sweet, Sour, Salty & Heat",
    introHook: "Thai cooking shines in how individual dishes balance bright lime juice, palm sugar, fermented fish or soy sauces, aromatic herbs, and fresh chilies. Knowing what to order—and how to communicate spice and dietary needs—opens up every neighborhood kitchen.",
    highlights: [
      "Explore classic benchmarks alongside regional specialties from central, northern, and southern Thailand.",
      "Learn clear spice ordering habits and how to ask directly about peanuts, shellfish, or shrimp paste.",
      "Prioritize busy, clean neighborhood vendors and stay hydrated with water or fresh coconuts in hot weather."
    ],
    tableOfContents: [
      { id: "essential-dishes", title: "Six Landmark Dishes in Context" },
      { id: "spice-and-allergens", title: "Managing Spice Levels & Food Allergens" },
      { id: "smart-eating-habits", title: "Choosing Stalls & Staying Hydrated" },
      { id: "logistics-stats", title: "Culinary Exploration Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "essential-dishes",
        title: "Six Landmark Dishes in Context",
        subtitle: "Flavors Across Thailand's Regions",
        body: "Thai cooking shifts dramatically by geography—Bangkok street carts champion wok-tossed sweet-sour-spicy balance, Chiang Mai leans toward savory turmeric and herbal broths, and southern beaches fire up punchy coastal coconut curries."
      },
      {
        type: "bullet-list",
        title: "Dishes Worth Tasting on Your First Trip",
        badge: "Tasting Guide",
        items: [
          "Pad Thai: Tamarind-glazed rice noodles stir-fried hot with egg, tofu or prawns, bean sprouts, and crushed peanuts—squeeze fresh lime before eating.",
          "Tom Yum Goong: Fragrant lemongrass, galangal, and kaffir lime leaf broth available clear ('nam sai') or creamy ('nam khon').",
          "Gaeng Keow Wan (Green Curry): Herbaceous green chili paste simmered gently with coconut milk, Thai eggplant, and sweet basil.",
          "Som Tam (Green Papaya Salad): Shredded crisp green papaya pounded in a mortar with lime, garlic, cherry tomatoes, and optional chilies.",
          "Khao Niao Mamuang (Mango Sticky Rice): Warm salted coconut sticky rice paired with ripe sweet mango—best during peak mango season.",
          "Regional Specialties: Try northern Khao Soi coconut curry noodles in Chiang Mai or southern Massaman & crispy roti in Phuket/Krabi."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "ALLERGY & DIETARY CLARITY",
        body: "Fish sauce, oyster sauce, shrimp paste, and crushed peanuts appear widely even in mild vegetable dishes. If you have severe allergies or eat strictly vegetarian/vegan, carry a translated Thai dietary card showing the exact ingredients you must avoid."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Inspect wok cleanliness and opt for stalls cooking fresh batches directly in front of waiting diners."
      },
      {
        type: "text",
        id: "spice-and-allergens",
        title: "Ordering Spice Comfortably",
        subtitle: "Start Mild, Adjust Table-Side",
        body: "Most restaurants provide a table caddy with dried chili flakes, chili vinegar, sugar, and fish sauce. Asking for 'mai phet' (no chili) or 'phet nit noi' (a little spicy) lets you add heat gradually rather than overwhelming your palate on day one."
      },
      {
        type: "text",
        id: "smart-eating-habits",
        title: "Hydration & Street Safety",
        subtitle: "Staying Energized in Tropical Heat",
        body: "Pair spicy lunches with bottled water or chilled coconut water, keep small bills handy, and choose lively neighborhood eateries frequented by local workers and families rather than relying blindly on generic 'best in Thailand' lists."
      }
    ],
    quickStats: {
      estimatedBudget: "60–150 THB street meal | 200–450 THB sit-down dining (Example)",
      idealDuration: "Explore local morning markets + one relaxed dinner neighborhood",
      bestMonths: "Year-round; April–May brings peak sweet mango harvests",
      routeAccess: "Neighborhood shophouses, morning wet markets & evening food streets",
      keyGear: "Translated Thai allergy/dietary card, wet wipes, electrolyte sachets"
    },
    closingQuestion: "Which regional Thai dish is at the top of your list—Chiang Mai's Khao Soi or southern grilled seafood?"
  },

  // 11
  {
    id: "krabi-travel-guide",
    rootSlug: true,
    title: "Krabi Travel Guide: Beaches, Town and Limestone Landscapes",
    seoTitle: "Krabi Travel Guide: Beaches, Town and Limestone Landscapes | Lens & Latitude",
    tag: "Itineraries",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Railay.jpg/960px-Railay.jpg",
    excerpt: "Balanced Krabi travel guide comparing Krabi Town, Ao Nang, and Railay Beach with sunrise/sunset photo spots, day plans, and rainy-day backups.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Choosing the Right Krabi Base for Your Pace",
    introHook: "Towering vertical limestone karsts meet mangrove rivers across Krabi province, giving photographers dramatic silhouettes from nearly every shoreline. Picking the right home base saves hours of road and boat transit.",
    highlights: [
      "Compare staying in lively Ao Nang, boat-access Railay peninsula, or relaxed, food-rich Krabi Town.",
      "Pair morning beach walks or Tiger Cave steps with golden-hour longtail silhouettes along Ao Nang and Phra Nang.",
      "Keep a wet-weather fallback plan featuring riverfront coffee roasters, Krabi Town markets, or hot springs."
    ],
    tableOfContents: [
      { id: "choosing-base", title: "Krabi Town vs. Ao Nang vs. Railay" },
      { id: "practical-day-plan", title: "Balanced Day Plan & Photography Light" },
      { id: "weather-backup", title: "Piers, Park Access & Rainy-Day Fallbacks" },
      { id: "logistics-stats", title: "Krabi Planning Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "choosing-base",
        title: "Krabi Town vs. Ao Nang vs. Railay",
        subtitle: "Match Your Neighborhood to Your Travel Style",
        body: `Visitor insights on ${TAT_OFFICIAL} highlight how varied Krabi's bases feel. Ao Nang sits steps away from longtail boat ticket desks for beach hopping, Railay Beach delivers cliff-framed sunrise serenity accessible only by water, and Krabi Town offers authentic markets and significantly quieter, lower-priced stays.`
      },
      {
        type: "bullet-list",
        id: "practical-day-plan",
        title: "Sample Unhurried Krabi Day Plan",
        badge: "Field Pacing",
        items: [
          "Sunrise: Climb the 1,260 steps at Tiger Cave Temple (Wat Tham Suea) early before heat builds—or walk peaceful Railay East mangroves at dawn.",
          "Mid-Day Rest: Escape harsh overhead light inside shady cafés around Krabi Town or Ao Nang.",
          "Late Afternoon / Sunset: Take a short longtail ride to Phra Nang Cave Beach for warm golden side-light on towering sea stacks.",
          "Evening: Stroll Krabi Weekend Night Market (when open Fri–Sun) or sample fresh grilled fish in Ao Nang."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "CONFIRM PIERS & PARK ACCESS LOCALLY",
        body: "Boat departures to Railay and nearby islands operate from multiple piers (Ao Nang Beachfront, Noppharat Thara, and Klong Jilad). Confirm exact pier boarding locations, tide effects, and park fees through official local desks the afternoon before."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Wooden longtail prows framed against Krabi's steep karst walls create classic Andaman compositions at golden hour."
      },
      {
        type: "text",
        id: "weather-backup",
        title: "Rainy-Day Backup Options",
        subtitle: "When Sea Swells Pause Boats",
        body: "If afternoon rain rolls off the Andaman Sea, pivot inland to explore Khao Khanab Nam river caves (short river crossing), sit through a Thai cooking workshop, or relax at neighborhood cafés around Maharaj Road in Krabi Town."
      }
    ],
    quickStats: {
      estimatedBudget: "Moderate; Krabi Town offers lower hotel/food costs than beachfront Railay",
      idealDuration: "3 to 4 Days",
      bestMonths: "November through April for clear skies & calm boat landings",
      routeAccess: "Fly to Krabi Airport (KBV), 30–40 min airport bus/taxi to Ao Nang or Town",
      keyGear: "Waterproof camera sling, grippy sandals for wet boat landings, polariser filter"
    },
    closingQuestion: "Would you stay on car-free Railay peninsula or keep your base flexible in Ao Nang or Krabi Town?"
  },

  // 12
  {
    id: "krabi-island-hopping-guide",
    rootSlug: true,
    title: "Krabi Island-Hopping Guide: Routes, Costs and Responsible Travel",
    seoTitle: "Krabi Island-Hopping Guide: Routes, Costs and Responsible Travel | Lens & Latitude",
    tag: "Itineraries",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
    excerpt: "Compare Krabi's Four-Island and Hong Islands boat routes, national park fees, seasickness prep, and responsible reef practices without rigid schedules.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Planning Krabi's Coastal Loops Sensibly",
    introHook: "From Krabi's shoreline, short boat excursions loop past sandbars, hidden lagoons, and dramatic limestone caves. Separating operator boat tickets from official National Park fees helps you budget clearly and choose the least crowded water route.",
    highlights: [
      "Compare the classic Four-Island route (Koh Poda, Chicken Island, Tup, Phra Nang) with the quieter Hong Islands loop.",
      "Always separate boat operator charter pricing from official Thai National Park entrance fees collected in cash.",
      "Pack for wet landings, tide changes, and reef conservation—confirm marine park rules immediately before departure."
    ],
    tableOfContents: [
      { id: "route-comparison", title: "Four-Island vs. Hong Islands Route" },
      { id: "pricing-and-parks", title: "Operator Tickets vs. National Park Fees" },
      { id: "marine-etiquette", title: "Weather, Seasickness & Marine Stewardship" },
      { id: "logistics-stats", title: "Krabi Boat Trips Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "route-comparison",
        title: "Four-Island vs. Hong Islands Route",
        subtitle: "Two Distinct Coastal Experiences",
        body: `Within the coastal areas promoted by ${TAT_OFFICIAL}, the Four-Island loop sits closer to Ao Nang and showcases dramatic sandbars connecting islets at low tide, while the Hong Islands loop ventures northwest toward emerald sheltered lagoons and a sweeping cliff-top panoramic viewpoint.`
      },
      {
        type: "bullet-list",
        id: "pricing-and-parks",
        title: "What Is Typically Included vs. Separate Fees",
        badge: `Dated Reference (${CHECKED_DATE})`,
        items: [
          "Operator Package: Usually includes boat transport (shared longtail, private longtail, or group speedboat), life jackets, drinking water, and basic snorkel masks.",
          "Separate National Park Fees: Foreign-visitor entry fees for Hat Noppharat Thara–Mu Ko Phi Phi and Than Bok Khorani National Parks are collected directly by park rangers—carry clean THB cash.",
          "Dated Sample Plan: Depart around 7:30–8:00 AM ahead of large speedboat convoys, spend 60–90 mins per cove, and return before mid-afternoon squalls."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "VERIFY PROTECTED AREA RULES & TIDES",
        body: "National Park conservation rules, maximum daily visitor caps, and temporary island closures update periodically. Confirm current access directly with park offices or official tourism notices the day before sailing."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Calm morning lagoons inside the Hong Islands reward travellers who book early longtail crossings."
      },
      {
        type: "text",
        id: "marine-etiquette",
        title: "Seasickness & Reef Care",
        subtitle: "Travel Light, Tread Softly",
        body: "Take motion-sickness medication 45 minutes before boarding if swells are forecast, store cameras in a sealed dry bag for waist-deep beach landings, and never touch corals, starfish, or feed fish."
      }
    ],
    quickStats: {
      estimatedBudget: "Shared longtails cost significantly less than speedboats; park fees extra in cash",
      idealDuration: "1 Full Morning/Day per island loop (avoid stacking consecutive boat days)",
      bestMonths: "November – April (calmest Andaman visibility)",
      routeAccess: "Depart from Ao Nang Beachfront or Noppharat Thara Pier",
      keyGear: "15L dry bag, reef-safe sunscreen, water shoes, spare lens cloth"
    },
    closingQuestion: "Would you charter an early morning longtail for Hong Islands' lagoon or walk the low-tide sandbar at Koh Tup?"
  },

  // 13
  {
    id: "koh-samui-travel-guide",
    rootSlug: true,
    title: "Koh Samui Travel Guide for a Slower Island Trip",
    seoTitle: "Koh Samui Travel Guide for a Slower Island Trip | Lens & Latitude",
    tag: "Itineraries",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Koh_Samui_Lipa_Noi2.jpg/960px-Koh_Samui_Lipa_Noi2.jpg",
    excerpt: "Slow Koh Samui travel guide covering how to choose the right beach neighborhood, morning light viewpoints, dining, and rainy-day alternatives.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Choosing Your Corner of Koh Samui",
    introHook: "Koh Samui feels completely different depending on which cove you sleep beside—bustling Chaweng nightlife contrasts sharply with sleepy coconut groves around Lipa Noi or Bophut's wooden shophouses. Picking a well-matched base turns the island into an unhurried sanctuary.",
    highlights: [
      "Choose your area intentionally: Bophut/Fisherman's Village for walkable cafés, Choeng Mon for quiet families, or Lamai/Lipa Noi for stillness.",
      "Capture soft dawn light on east-facing beaches and warm golden-hour reflections on west-facing shores.",
      "Check current Surat Thani mainland ferry connections or direct flights before locking dates."
    ],
    tableOfContents: [
      { id: "neighborhood-match", title: "How to Choose Your Samui Base" },
      { id: "light-and-pace", title: "Morning Light, Viewpoints & Walking Conditions" },
      { id: "rain-and-ferry", title: "Rainy-Day Alternatives & Current Logistics" },
      { id: "logistics-stats", title: "Koh Samui Planning Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "neighborhood-match",
        title: "How to Choose Your Samui Base",
        subtitle: "Avoid Mismatched Beach Neighborhoods",
        body: `Across guides published by ${TAT_OFFICIAL}, Koh Samui rewards travellers who match neighborhood rhythm to their trip goals. Bophut's Fisherman's Village charms slow travellers and photographers with walkable seaside lanes, Choeng Mon offers calm swimming bays, while Lipa Noi and Taling Ngam trade buzz for glowing sunset skies.`
      },
      {
        type: "bullet-list",
        id: "light-and-pace",
        title: "Slow-Travel Notes on Traffic, Light & Walking",
        badge: "First-Hand Observations",
        items: [
          "Coast Road Traffic: Samui's main ring road narrows near hills and steep bends—walk local village zones or use metered ride services rather than rushing cross-island on tight schedules.",
          "Light Direction: Shoot sunrise along eastern coves (Chaweng Noi, Lamai, Choeng Mon) and save western shores (Lipa Noi, Nathon) for sunset silhouette frames.",
          "Sidewalks & Heat: Expect uneven coastal pavements; schedule outdoor temple or viewpoint climbs before 9:30 AM."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "RAINY-DAY & TRANSFER CHECK",
        body: "Keep hotel and Surat Thani ferry (Donsak Pier) bookings current before travel—peak holiday crossings fill quickly, and tropical showers make indoor cooking studios, covered night markets, or cliffside cafés welcome breaks."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Quiet palm-fringed bays along Koh Samui's less-crowded shores offer tranquil early morning walks."
      },
      {
        type: "text",
        id: "rain-and-ferry",
        title: "Day Trips Beyond the Beach",
        subtitle: "Mu Ko Ang Thong & Island Kitchens",
        body: "On calm days, join a responsible boat excursion out to Mu Ko Ang Thong National Marine Park's emerald lagoons, or stay grounded exploring southern Thai coconut curries and Fisherman's Village evening stalls."
      }
    ],
    quickStats: {
      estimatedBudget: "Moderate to higher resort rates; roadside eateries remain affordable (Example)",
      idealDuration: "3 to 5 Days",
      bestMonths: "February through August often bring drier Gulf skies (avoid heavy Nov–Dec monsoon)",
      routeAccess: "Fly to USM (Samui Airport) or fly to Surat Thani (URT) + coach/ferry from Donsak",
      keyGear: "Polarizer filter for coastal glare, lightweight linen shirts, waterproof pouch"
    },
    closingQuestion: "Do you prefer waking up to eastern sunrise bays or winding down on Koh Samui's quiet western sunset coast?"
  },

  // 14
  {
    id: "koh-chang-travel-guide",
    rootSlug: true,
    title: "Koh Chang Travel Guide: Forest, Beaches and Ferry Planning",
    seoTitle: "Koh Chang Travel Guide: Forest, Beaches and Ferry Planning | Lens & Latitude",
    tag: "Itineraries",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Ko_Chang%2C_Ko_Chang_District%2C_Trat%2C_Thailand_-_panoramio_%2822%29.jpg/960px-Ko_Chang%2C_Ko_Chang_District%2C_Trat%2C_Thailand_-_panoramio_%2822%29.jpg",
    excerpt: "Slow-paced Koh Chang travel guide covering mainland-to-Trat ferry transfers, beach zones, waterfall hikes, and mountain road safety.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Lush Jungle Peaks Meeting Quiet Gulf Bays",
    introHook: "Protected inside Mu Ko Chang National Park, Thailand's second-largest island trades towering resort strips for jungle-draped mountains and easygoing beaches. Reaching it takes a simple overland ride to Trat followed by a scenic mainland ferry.",
    highlights: [
      "Transfer smoothly from Bangkok (Ekkamai) or Trat Airport to Ao Thammachat Pier before last afternoon ferries sail.",
      "Compare west-coast bases: White Sand Beach for conveniences, Klong Prao for palm lagoons, and Kai Bae or Lonely Beach for chill cafés.",
      "Ride steep switchback mountain curves cautiously—never ride scooters without full licence, helmet, IDP, and insurance."
    ],
    tableOfContents: [
      { id: "mainland-transfer", title: "Mainland to Island Ferry Planning" },
      { id: "beach-zones", title: "Choosing Your Beach Area & 3-Day Plan" },
      { id: "road-safety", title: "Mountain Roads, Waterfalls & Scooter Safety" },
      { id: "logistics-stats", title: "Koh Chang Planning Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "mainland-transfer",
        title: "Mainland to Island Ferry Planning",
        subtitle: "Trat Pier Timing & Overland Connections",
        body: `Within eastern Thailand destinations detailed by ${TAT_OFFICIAL}, Koh Chang sits a short crossing from Trat province. Travellers connect via 5-hour buses/vans from Bangkok's Ekkamai terminal or 50-minute flights to Trat Airport (TDX), followed by shuttle vans onto the Ao Thammachat car ferry.`
      },
      {
        type: "bullet-list",
        id: "beach-zones",
        title: "Sample 2-to-3-Day Slow Island Itinerary",
        badge: "Green Island Route",
        items: [
          "Day 1 (Arrival & Sunset): Cross Ao Thammachat Pier, settle near Klong Prao or Kai Bae Beach, and walk flat sand coves at dusk.",
          "Day 2 (Waterfall & Fishing Village): Visit Klong Plu Waterfall early (wear grippy sandals), stop at Kai Bae Viewpoint, and dine on fresh seafood at Bang Bao stilt village pier.",
          "Day 3 (Quiet East Coast or Kayaking): Paddle calm mangrove estuaries near Salak Khok or linger in jungle cafés before heading back on an early-afternoon mainland ferry."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "STEEP SWITCHBACK & SCOOTER SAFETY",
        body: "Koh Chang's coastal road between White Sand Beach, Kai Bae, and Bang Bao climbs sharp hairpin grades that turn slick in rain. Never rent a scooter unless you hold a legal motorcycle licence, matching IDP, proper helmet, and valid insurance—otherwise use local white songthaew shared trucks."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Calm western coves along Klong Prao and Kai Bae stay peaceful well into late morning."
      },
      {
        type: "text",
        id: "road-safety",
        title: "Verify Ferry & Waterfall Access Before Sailing",
        subtitle: "Seasonal Checks",
        body: "Confirm active ferry departure hours and National Park trail conditions before departing Bangkok or Trat, especially between June and October when heavy showers can trigger brief slippery-trail closures."
      }
    ],
    quickStats: {
      estimatedBudget: "Budget to comfortable; lower nightly room rates than Phuket/Samui (Example)",
      idealDuration: "3 to 4 Days",
      bestMonths: "November through April (dry skies & smooth ferry crossings)",
      routeAccess: "Bangkok (BKK/Ekkamai) to Trat pier or flight to Trat Airport (TDX)",
      keyGear: "Grippy walking sandals, insect repellent, dry bag, cash for songthaews & park fees"
    },
    closingQuestion: "Would you base yourself near quiet Klong Prao palms or walkable Kai Bae cafés on Koh Chang?"
  },

  // 15
  {
    id: "ayutthaya-day-trip-from-bangkok",
    rootSlug: true,
    title: "Ayutthaya Day Trip from Bangkok: A Practical Plan",
    seoTitle: "Ayutthaya Day Trip from Bangkok: A Practical Plan | Lens & Latitude",
    tag: "Itineraries",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Templo_Mahathat%2C_Ayutthaya%2C_Tailandia%2C_2013-08-23%2C_DD_06.jpg/960px-Templo_Mahathat%2C_Ayutthaya%2C_Tailandia%2C_2013-08-23%2C_DD_06.jpg",
    excerpt: "Plan an unhurried Ayutthaya day trip from Bangkok by train or private transfer, with pacing tips, modest temple attire, and official heritage context.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Experiencing Ancient Siam Without Checklist Fatigue",
    introHook: "Just north of Bangkok, the UNESCO World Heritage ruins of Ayutthaya preserve brick prangs, riverside chedis, and centuries-old monastic history. Pacing four landmark temples deliberately beats racing through twelve ruins under harsh noon sun.",
    highlights: [
      "Compare morning Thai Railway departures from Krung Thep Aphiwat (or Hua Lamphong) vs. direct car/organized transfers.",
      "Arrive early with breathable modest clothing, closed walking shoes or sandals, drinking water, and sun protection.",
      "Verify current temple opening times, local entrance tickets, and return train schedules ahead of travel."
    ],
    tableOfContents: [
      { id: "route-options", title: "Train vs. Road Transfer from Bangkok" },
      { id: "paced-itinerary", title: "A Paced Heritage Route (Without Overpacking)" },
      { id: "prep-and-etiquette", title: "Heat, Footwear & Heritage Etiquette" },
      { id: "logistics-stats", title: "Ayutthaya Day Trip Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "route-options",
        title: "Train vs. Road Transfer from Bangkok",
        subtitle: "Two Practical Ways North",
        body: `Guided by official heritage routes on ${TAT_OFFICIAL}, travellers choose either scenic early trains north (~60–90 mins depending on express vs commuter service) or flexible door-to-door car/van transfers (~75–90 mins outside rush hour). Trains drop you near the river ferry crossing straight into the historical island.`
      },
      {
        type: "bullet-list",
        id: "paced-itinerary",
        title: "Practical Four-Stop Heritage Pacing",
        badge: "Slow Culture Route",
        items: [
          "Early Morning — Wat Mahathat: Walk calm shaded courtyards shortly after gates open; stay respectful near the iconic sandstone Buddha head embraced by banyan roots.",
          "Late Morning — Wat Ratchaburana & Chao Sam Phraya Museum: Step inside museum halls during rising heat to understand authentic Ayutthaya kingdom history.",
          "Mid-Day Break: Rest at a shaded riverside noodle shop or coffee house along U Thong Road.",
          "Golden Hour — Wat Chaiwatthanaram: Save this majestic riverfront Khmer-style complex for warm late-afternoon light before heading back to Bangkok."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "GETTING BETWEEN RUINS",
        body: "Ayutthaya's historical park covers a broad island; walking between distant temples in 35°C heat drains energy fast. Agree clearly on hourly tuk-tuk hire rates before setting off, or stick to bicycle paths only if comfortable with local traffic."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Arriving shortly after temple opening lets brick silhouettes catch low morning sun without tour bus crowds."
      },
      {
        type: "text",
        id: "prep-and-etiquette",
        title: "Respectful Clothing & Opening Checks",
        subtitle: "Active Sacred Heritage",
        body: "Even in open-air historical parks, temples remain sacred heritage grounds—cover knees and shoulders, avoid climbing brick ruins, carry plenty of water, and check current ticket hours directly on arrival."
      }
    ],
    quickStats: {
      estimatedBudget: "Train fares + modest per-temple entry tickets + agreed local tuk-tuk",
      idealDuration: "1 Full Day (leave Bangkok ~7:00 AM, return after dusk)",
      bestMonths: "November through February (cooler morning breezes)",
      routeAccess: "State Railway of Thailand north line or private car via Highway 32",
      keyGear: "Wide sun hat, 1L refillable bottle, modest breathable linen, comfortable walking shoes"
    },
    closingQuestion: "Would you take the morning commuter train to Ayutthaya for slow exploration or book a riverfront sunset ride?"
  },

  // 16
  {
    id: "chiang-mai-temple-and-cafe-guide",
    rootSlug: true,
    title: "Chiang Mai Temple and Café Guide",
    seoTitle: "Chiang Mai Temple and Café Guide | Lens & Latitude",
    tag: "Photography",
    read: "5 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Wat_Chedi_Luang_Assembly_Hall%2C_Chiang_Mai%2C_Thailand_-_Diliff.jpg/960px-Wat_Chedi_Luang_Assembly_Hall%2C_Chiang_Mai%2C_Thailand_-_Diliff.jpg",
    excerpt: "Slow walkable Chiang Mai Old City route linking quiet morning temples, shady specialty coffee stops, evening food courts, and respectful photography.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Linking Ancient Lanna Courtyards & Slow Coffee Culture",
    introHook: "Inside Chiang Mai's ancient brick moat, serene Lanna teak temples sit mere blocks away from Northern Thai specialty coffee roasters. Walking a thoughtful loop keeps the day unhurried without chasing bloated internet directories that turn stale quickly.",
    highlights: [
      "Walk a compact Old City loop pairing sunrise wats with shaded mid-day café stops.",
      "Observe modest temple dress and refrain from photographing people or coffee guests uninvited.",
      "Confirm seasonal festival dates (such as Yi Peng / Loy Krathong) and smoke-season advisories before booking."
    ],
    tableOfContents: [
      { id: "walkable-route", title: "A Slow Walkable Old City & Nimman Pacing" },
      { id: "etiquette-and-heat", title: "Temple Courtesy, Heat & Photography Boundaries" },
      { id: "festival-and-timing", title: "Confirming Local Dates & Seasonal Windows" },
      { id: "logistics-stats", title: "Chiang Mai Planning Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "walkable-route",
        title: "A Slow Walkable Old City & Café Pacing",
        subtitle: "Depth Over Directory Lists",
        body: `Chiang Mai's Old City moat frames compact lanes highlighted by ${TAT_OFFICIAL}, making it easy to pair sacred Lanna monuments like Wat Chedi Luang and Wat Phra Singh with nearby shady northern-bean coffee roasteries rather than rushing across sprawling traffic corridors.`
      },
      {
        type: "bullet-list",
        id: "etiquette-and-heat",
        title: "Field Pacing for Temples & Cafés",
        badge: "Walking Loop",
        items: [
          "7:30 AM — Morning Temple Light: Begin at Wat Phra Singh or quieter Wat Chiang Man when saffron robes cross warm teak courtyards.",
          "10:30 AM — Mid-Morning Coffee Pause: Step into a shaded Old City roastery featuring locally grown Chiang Rai / Doi Chang arabica beans; note your visit date in field logs.",
          "Afternoon Heat Break: Pause indoors during peak sun before strolling toward Wat Phan Tao's carved wooden pavilion.",
          "Evening Food Stop: Dine at local Khao Soi kitchens or verified evening night-bazaar lanes."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "RESPECTFUL STREET & CAFÉ PHOTOGRAPHY",
        body: "Avoid turning small cafés into impromptu portrait studios that block baristas or neighboring laptops, and always keep silent shutter/modest dress active inside active wats."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Carved teak eaves and golden Lanna stupas glow warmly during Chiang Mai's crisp morning hours."
      },
      {
        type: "text",
        id: "festival-and-timing",
        title: "Seasonal & Festival Verification",
        subtitle: "Plan Around Air Quality & Lunar Dates",
        body: "Confirm exact lunar calendar dates before traveling for Yi Peng or Songkran, and check seasonal agricultural burning forecasts (typically Feb–April) so mountain visibility matches your photography plans."
      }
    ],
    quickStats: {
      estimatedBudget: "Low daily walk-and-café costs compared to southern islands (Example)",
      idealDuration: "2 to 4 Days in Old City / Nimman",
      bestMonths: "November through January (cool evenings & clear mountain light)",
      routeAccess: "Direct domestic flights to CNX or overnight sleeper train from Bangkok",
      keyGear: "35mm street prime lens, breathable walking shoes, slip-on sandals, sun umbrella"
    },
    closingQuestion: "Do you prefer starting Chiang Mai mornings inside quiet teak temples or hunting single-origin northern Thai roasts?"
  },

  // 17
  {
    id: "thailand-travel-mistakes-to-avoid",
    rootSlug: true,
    title: "Thailand Travel Mistakes to Avoid",
    seoTitle: "Thailand Travel Mistakes to Avoid | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Wat_Pho%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_16.jpg/960px-Wat_Pho%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_16.jpg",
    excerpt: "Actionable Thailand travel mistakes to avoid—from outdated visa assumptions and forgotten TDAC steps to tight ferry transfers and illegal scooter rides.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Distinguishing Costly Mistakes From Personal Preferences",
    introHook: "Choosing Bangkok over Phuket is a travel preference; forgetting arrival forms, underestimating island pier buffers, or riding a scooter uninsured is a preventable mistake. Tightening nine practical habits keeps your trip effortless.",
    highlights: [
      "Verify live entry notices on the [Thai Embassy](https://newdelhi.thaiembassy.org/en/page/visa) and [TDAC Immigration](https://tdac.immigration.go.th) portals before every flight.",
      "Leave flexible room nights and generous boat-to-airport buffers instead of locking rigid back-to-back chains.",
      "Never ride scooters without an International Driving Permit (motorcycle class), helmet, and matching insurance."
    ],
    tableOfContents: [
      { id: "entry-and-transit-errors", title: "Entry, TDAC & Transit Timing Mistakes" },
      { id: "money-and-safety-errors", title: "Cash, Heat, Scooter & Tour-Seller Pitfalls" },
      { id: "cultural-respect-errors", title: "Temple & Cultural Etiquette Mistakes" },
      { id: "logistics-stats", title: "Trip Prevention Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "entry-and-transit-errors",
        title: "Entry, TDAC & Transit Timing Mistakes",
        subtitle: "Check Official Rules Before Leaving Home",
        body: `Assuming rules stay static leads to denied boarding, border stress, or unexpected legal fines. Confirm current visa conditions via ${THAI_EMBASSY_VISA}, submit your free pre-arrival declaration on the [Official TDAC Portal](https://tdac.immigration.go.th) (manual at ${THAI_TDAC}), and verify official advisories via ${TAT_OFFICIAL}.`
      },
      {
        type: "bullet-list",
        id: "money-and-safety-errors",
        title: "Key Travel & Legal Pitfalls to Cross Off Your List",
        badge: "Action Checklist",
        items: [
          "1. Assuming entry rules never change: Re-check [Thai Embassy](https://newdelhi.thaiembassy.org/en/page/visa) & [TDAC](https://tdac.immigration.go.th) guidance 72 hours pre-flight.",
          "2. Bringing e-cigarettes or vapes into Thailand: Vaping devices, e-liquids, and possession or import of e-cigarettes are illegal in Thailand and risk steep fines or detention—leave them at home.",
          "3. Carrying cannabis across borders or breaking local rules: Thailand tightly regulates cannabis to medical rules and strictly bans importing/exporting any cannabis or narcotic products across borders—severe penalties apply.",
          "4. Disrespecting royal symbols or sacred images: Under Thai law, show deep respect toward depictions of the Thai Royal Family (even on Thai banknotes) and Buddhist relics.",
          "5. Riding scooters illegally: A car-only license is invalid; riding without a valid home motorcycle license, matching Class-A IDP, and helmet voids [travel insurance](/thailand-travel-insurance-guide) and invites heavy police fines.",
          "6. Underestimating transfers & ferry-to-flight risks: Leave generous piers-to-airport buffers and never catch an international flight the same morning as a coastal boat crossing.",
          "7. Trusting unverified pier or jet-ski touts: Book tours and ferries through established platforms like [12Go Asia](https://12go.asia) or [Klook](https://www.klook.com) and inspect rental equipment thoroughly on video.",
          "8. Carrying zero THB cash & ignoring heat: Street stalls, piers, and national park gates require physical THB notes—hydrating steadily keeps daytime outings safe."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "LOCAL LAWS, VAPE BAN & TOUR CREDENTIALS",
        body: "Do not pack vapes/e-cigarettes in checked or cabin luggage, never carry restricted medications without original prescriptions, and walk away from street booths offering cut-rate speedboat or National Park trips with vague pier terms."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Leaving an open afternoon in your coastal itinerary turns sudden weather shifts into effortless café or beach walks."
      },
      {
        type: "text",
        id: "cultural-respect-errors",
        title: "Keep Flexibility in Your Schedule",
        subtitle: "Slow Travel Prevents Burnout",
        body: "Trying to cram Bangkok, Chiang Mai, Phuket, and Krabi into six days guarantees airport fatigue. Pick one or two regions max, carry split payment cards, and savor the spaces between landmarks."
      }
    ],
    quickStats: {
      estimatedBudget: "Avoiding emergency rebookings & medical claims saves thousands in unexpected spend",
      idealDuration: "Build 15–20% time buffer around flights & island ferries",
      bestMonths: "Check seasonal coastal weather prior to locking non-refundable stays",
      routeAccess: "Verify official airport/pier links before payment",
      keyGear: "Motorcycle IDP (if riding legally), spare cash pouch, offline ticket confirmations"
    },
    closingQuestion: "Which of these common trip mistakes did you learn the hard way on an earlier journey?"
  },

  // 18
  {
    id: "thailand-for-first-time-solo-travellers",
    rootSlug: true,
    title: "Thailand for First-Time Solo Travellers",
    seoTitle: "Thailand for First-Time Solo Travellers | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Wat_Phra_That_Doi_Suthep%2C_Golden_Buddha%2C_Doi_Suthep%2C_Thailand.jpg/960px-Wat_Phra_That_Doi_Suthep%2C_Golden_Buddha%2C_Doi_Suthep%2C_Thailand.jpg",
    excerpt: "Practical Thailand solo travel guide covering first-night arrival planning, safe transport, split funds, social stays, and solo camera gear safety.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Confident, Practical Solo Travel Across Thailand",
    introHook: "Thailand's warm hospitality, reliable [Grab](https://www.grab.com)/rail networks, and lively café culture make it one of Asia's most welcoming solo destinations. Good arrival habits and quiet situational awareness keep solo logistics calm rather than stressful.",
    highlights: [
      "Pre-book your first 2 nights near well-lit transit hubs and arrange verified airport pickup for late landings.",
      "Protect camera gear during solo shoots by using low-key cross-body bags and staying clear of isolated dusk alleys.",
      "Split payment cards, share your itinerary with someone at home, and verify local emergency numbers on official Thai pages."
    ],
    tableOfContents: [
      { id: "first-night-plan", title: "Manageable Routes & Arrival-Night Prep" },
      { id: "solo-safety-habits", title: "Transport, Stays, Money & Check-In Habits" },
      { id: "solo-photo-safety", title: "Carrying Camera Equipment Alone" },
      { id: "logistics-stats", title: "Solo Travel Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "first-night-plan",
        title: "Manageable Routes & Arrival-Night Prep",
        subtitle: "Start Smooth on Day One",
        body: `Pick a clean, straightforward solo corridor—such as Bangkok + Chiang Mai, or Phuket + Krabi—using destination resources from ${TAT_OFFICIAL}. Reserve your first two nights ahead on [Booking.com](https://www.booking.com) or [Agoda](https://www.agoda.com), read recent guest reviews focusing on lighting and front-desk hours, and keep your phone charged for airport navigation.`
      },
      {
        type: "bullet-list",
        id: "solo-safety-habits",
        title: "Practical Solo Travel Framework",
        badge: "Solo Checklist",
        items: [
          "Reputable Transport: Prefer Airport Rail Link, [BTS Skytrain](https://www.bts.co.th/eng/index.html)/MRT trains, [Grab](https://www.grab.com), or [Bolt](https://bolt.eu) where license plates and fares stay logged in-app.",
          "Social Yet Restful Stays: Choose boutique guesthouses or private rooms inside social hostels so you can meet travellers at breakfast while sleeping securely.",
          "Split Money & Share Plans: Store a backup bank card and emergency cash separate from your day wallet, and share accommodation check-ins with family back home.",
          "Verify Emergency Contacts: Confirm official Tourist Police (e.g., 1155) and embassy helplines on current government pages prior to departure."
        ]
      },
      {
        type: "callout",
        calloutType: "gear",
        title: "SOLO PHOTOGRAPHY GEAR SECURITY",
        body: "Skip flashy camera-branded backpacks when shooting alone. Use an understated padded sling bag kept zipped forward on your hip, anchor wrist/cross-body straps before leaning near piers or traffic, and avoid leaving gear unattended at beach loungers while swimming."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Solo mornings offer complete creative freedom to linger for sunrise light without rushing travel companions."
      },
      {
        type: "text",
        id: "solo-photo-safety",
        title: "Trusting Instincts Without Paranoia",
        subtitle: "Steady Habits Equal Calm Trips",
        body: "Watch drinks in nightlife zones, politely decline pushy touts near major landmarks, and keep local hotel business cards in your pocket so you can always ride back directly even if phone battery drops."
      }
    ],
    quickStats: {
      estimatedBudget: "Moderate solo budgets; single private rooms add slight stay cost vs split twins",
      idealDuration: "7 to 14 Days",
      bestMonths: "November – March for effortless outdoor transit",
      routeAccess: "Major airports into [BTS Skytrain](https://www.bts.co.th/eng/index.html) / MRT / [Grab](https://www.grab.com)-connected city hubs",
      keyGear: "Cross-body camera sling, 10,000mAh power bank, doorstop/lock check, split cards"
    },
    closingQuestion: "What is your number-one comfort habit when touching down alone in a new country?"
  },

  // 19
  {
    id: "thailand-rainy-season-travel-guide",
    rootSlug: true,
    title: "Thailand in the Rainy Season: What to Expect",
    seoTitle: "Thailand in the Rainy Season: What to Expect | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Monsoon_%2836877269620%29.jpg/960px-Monsoon_%2836877269620%29.jpg",
    excerpt: "Realistic Thailand green-season guide explaining regional monsoon timing, brief tropical downpours vs. dry mornings, gear waterproofing, and lush landscapes.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "The Reality Behind Thailand's Green Season",
    introHook: "Visiting Thailand during the rainy season rarely means non-stop storms from dawn till midnight—most days bring warm sunshine punctuated by dramatic 1-to-2-hour tropical bursts. Because coasts experience rain at different months, regional planning matters.",
    highlights: [
      "Separate regional patterns: Andaman storms peak differently than lower Gulf islands like Koh Samui or Koh Tao.",
      "Embrace flexible bookings, lush emerald rice fields, lower hotel tariffs, and dramatic post-rain skies.",
      "Waterproof camera gear properly and keep ferry-disruption buffer days after checking [Thai Meteorological Department](https://www.tmd.go.th) forecasts."
    ],
    tableOfContents: [
      { id: "regional-patterns", title: "Why Rainy Season Differs by Coast & Region" },
      { id: "gear-and-flexibility", title: "Waterproofing Gear, Footwear & Flexible Stays" },
      { id: "green-season-upside", title: "Photography Light & Indoor Alternatives" },
      { id: "logistics-stats", title: "Green-Season Travel Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "regional-patterns",
        title: "Why Rainy Season Differs by Coast & Region",
        subtitle: "Check Official Meteorological Forecasts by Province",
        body: "Don't treat Thailand under one single calendar block. Southwest monsoons bring heavier afternoon showers to Phuket, Krabi, and Bangkok roughly May–October, while the lower Gulf (Samui, Phangan, Tao) peaks noticeably later around October–December. Always verify live provincial forecasts via the [Thai Meteorological Department (tmd.go.th)](https://www.tmd.go.th) before departing."
      },
      {
        type: "bullet-list",
        id: "gear-and-flexibility",
        title: "Smart Green-Season Preparation",
        badge: "Monsoon Readiness",
        items: [
          "Flexible Booking Terms: Choose free-cancellation hotel rates so you can pivot provinces if a tropical depression stalls offshore.",
          "Boat Disruption Buffers: Rough seas can suspend small-island ferries temporarily—stay on mainland hubs or larger islands with airports.",
          "Camera Moisture Care: Pack silica gel pouches inside sealed camera dry bags to prevent lens fogging when stepping from chilled AC rooms into humid air.",
          "Quick-Dry Footwear: Swap suede sneakers for breathable water-friendly sandals and quick-dry socks."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "THE PHOTOGRAPHER'S REWARD",
        body: "Post-shower golden hours turn temple courtyards into mirror-like puddles, wash haze out of northern mountains, and deliver dramatic bruised-indigo storm clouds over emerald Andaman cliffs with zero peak-season crowds."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Moody monsoon skies and misty limestone ridges transform popular coastal viewpoints into serene scenes."
      },
      {
        type: "text",
        id: "green-season-upside",
        title: "Indoor Backup Ideas",
        subtitle: "Make Rainy Afternoons Part of the Rhythm",
        body: "When an intense afternoon cloudburst passes through, step into traditional markets, regional heritage museums, Thai massage studios, or specialty coffee houses—by evening the streets cool down comfortably for night dining."
      }
    ],
    quickStats: {
      estimatedBudget: "Often 25–45% lower hotel rates than peak Dec–Jan high season (Example)",
      idealDuration: "7 to 10 Days with 1–2 weather buffer days",
      bestMonths: "May–Sep (Northern lush hills & Gulf sun) | Verify live coastal forecast",
      routeAccess: "Prefer cities/islands with direct airports when storms peak",
      keyGear: "Silica packets, lightweight rain shell, dry bag, water-draining sandals"
    },
    closingQuestion: "Would you travel to Thailand during green season for calmer beaches and lush scenery?"
  },

  // 20
  {
    id: "thailand-beach-photography-guide",
    rootSlug: true,
    title: "Thailand Beach Photography Guide",
    seoTitle: "Thailand Beach Photography Guide | Lens & Latitude",
    tag: "Photography",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Sunset_at_Promthep_cape%2C_Phuket_island%2C_Thailand_%2833471076460%29.jpg/960px-Sunset_at_Promthep_cape%2C_Phuket_island%2C_Thailand_%2833471076460%29.jpg",
    excerpt: "Field workflow for Thailand beach photography: shielding lenses from salt spray, exposing bright surf, foreground framing, consent, and sensor care.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Capturing Coastal Light Without Destroying Your Gear",
    introHook: "Salt spray, blowing silica sand, and harsh tropical contrast can challenge even seasoned coastal photographers. Pairing disciplined dawn light timing with simple salt-protection habits produces crisp shoreline images on phones and cameras alike.",
    highlights: [
      "Protect lenses and bodies from sticky salt mist and fine beach sand with UV filters and dry microfiber pouches.",
      "Shoot during early dawn or late golden hour and underexpose slightly to preserve bright sky and surf highlights.",
      "Use natural shoreline foregrounds and ask clear consent before including beachgoers or boatmen closely."
    ],
    tableOfContents: [
      { id: "salt-and-sand-care", title: "Protecting Cameras & Phones from Salt & Sand" },
      { id: "exposure-and-light", title: "Exposing Bright Water & Composing Foregrounds" },
      { id: "consent-and-cleanup", title: "People, Ethics & Post-Beach Cleaning" },
      { id: "logistics-stats", title: "Coastal Photography Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "salt-and-sand-care",
        title: "Protecting Cameras & Phones from Salt & Sand",
        subtitle: "Compact Field Workflow",
        body: "Across Thailand's tropical coastlines, humidity and salt mist coat lenses within minutes of sunrise walks. Fit a protective clear/circular polarizer filter before stepping onto the sand, avoid swapping lenses on windy shorelines, and pack gear inside zip-sealed dry bags during wet boat hops."
      },
      {
        type: "bullet-list",
        id: "exposure-and-light",
        title: "Exposure, Timing & Composition Tips",
        badge: "Field Workflow",
        items: [
          "Soft Golden Windows: Arrive 25 minutes before sunrise or 45 minutes before sunset; harsh 1:00 PM light washes out turquoise water unless framed straight down from cliffs.",
          "Protect Highlights: Dial -0.3 to -0.7 EV exposure compensation (or tap down highlights on smartphones) to hold texture inside breaking white surf.",
          "Coastal Foregrounds: Anchor wide angles with wet tidal reflections, curving coconut palm trunks, or resting longtail boat prows.",
          "Drone & National Park Rules: Never fly a drone over Thai National Parks without specific park approval or anywhere in Thailand without mandatory CAAT and NBTC registration.",
          "Ethical Portraits: Include identifiable people in your frame only after smiling and obtaining clear consent; avoid intrusive telephoto candids of sunbathers."
        ]
      },
      {
        type: "callout",
        calloutType: "gear",
        title: "POST-BEACH MAINTENANCE & TRANSPARENCY",
        body: "Back in your room, blow off loose grit with a rocket air blower before wiping exterior metal gently with a barely damp microfiber cloth—never wipe dry salt crystals across glass. Also back up RAW files nightly and note clearly whenever images are heavily graded or composited."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Dialing exposure down slightly preserves deep emerald shadows beneath sunlit tropical cliff faces."
      },
      {
        type: "text",
        id: "consent-and-cleanup",
        title: "Keep It Light & Intentional",
        subtitle: "Phone + One Versatile Zoom or Prime",
        body: "You don't need a heavy tripod kit to make striking beach stories—a sealed weather-resistant 24–70mm or modern smartphone RAW mode keeps you nimble enough to wade safely onto tidal sandbars."
      }
    ],
    quickStats: {
      estimatedBudget: "Zero added cost beyond a reliable CPL filter & rocket blower",
      idealDuration: "90-minute dawn & dusk beach sessions",
      bestMonths: "November – April (clear horizons & calm morning water reflections)",
      routeAccess: "Walk shorelines early before boat engines stir tidal silt",
      keyGear: "CPL filter, rocket blower, dry bag, sealed spare battery pouch, lens cloth"
    },
    closingQuestion: "Do you prefer shooting shoreline panoramas with a wide 24mm lens or framing close coastal details?"
  },

  // 21
  {
    id: "how-to-get-from-bangkok-to-koh-chang",
    rootSlug: true,
    title: "How to Get from Bangkok to Koh Chang: Buses, Flights, Ferries & Costs",
    seoTitle: "How to Get from Bangkok to Koh Chang: Bus, Flight & Ferry",
    tag: "Itineraries",
    read: "6 Min Read",
    date: "Nov 16, 2026",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Ferry_to_Koh_Chang_%283693074459%29.jpg/960px-Ferry_to_Koh_Chang_%283693074459%29.jpg",
    excerpt: "Step-by-step guide on how to get from Bangkok to Koh Chang by bus, minivan, Suvarnabhumi transfer, Trat flight (TDX), and Ao Thammachat ferry with real fares.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Comparing Every Route from Bangkok to Koh Chang",
    introHook: "Traveling from Bangkok to Koh Chang covers roughly 315 kilometers southeast to Trat Province before a 30-to-45-minute car ferry crosses to the island. Whether you board an affordable public coach from Ekkamai, catch a direct van from Suvarnabhumi Airport, or fly into Trat (TDX), timing the final pier connection is the key to an effortless arrival.",
    highlights: [
      "Direct Bus 999 coaches from Bangkok's Ekkamai Terminal and Suvarnabhumi Airport (BKK) drop passengers directly at the Trat ferry piers for budget-friendly fares.",
      "Flying into Trat Airport (TDX) cuts transit time in half (~3 hours door-to-door), provided you pair the flight with a scheduled airport-to-hotel van.",
      "Most roll-on mainland ferries at Ao Thammachat Pier stop sailing around 18:30–19:00, so avoid leaving Bangkok after midday."
    ],
    tableOfContents: [
      { id: "route-comparison", title: "Bangkok to Koh Chang Route Options Compared" },
      { id: "bus-van-routes", title: "Option 1: Bus & Minivan from Ekkamai, Mo Chit & Suvarnabhumi" },
      { id: "flight-and-private", title: "Option 2: Flights to Trat (TDX) & Private Car Transfers" },
      { id: "ferry-piers-island", title: "Ferry Piers (Ao Thammachat vs. Centrepoint) & Island Songthaews" },
      { id: "timing-return-tips", title: "Cutoff Times, Luggage Rules & Smooth Return Planning" },
      { id: "logistics-stats", title: "Bangkok to Koh Chang Quick Stats" }
    ],
    sections: [
      {
        type: "text",
        id: "route-comparison",
        title: "Bangkok to Koh Chang Route Options Compared",
        subtitle: "Pick the Best Transfer for Your Budget & Flight Arrival Time",
        body: `Koh Chang has no airport of its own, so every journey passes through coastal Trat Province on Thailand's eastern Gulf mainland. Travel resources published by ${TAT_OFFICIAL} and local operators break transfers into four straightforward options depending on whether you are starting from downtown Bangkok, landing at Suvarnabhumi (BKK), or prioritizing speed over cost.`
      },
      {
        type: "bullet-list",
        id: "bus-van-routes",
        title: "Option 1: Direct Buses & Airport Shuttle Vans (Best Value)",
        badge: "Overland Transit",
        items: [
          "Ekkamai (Eastern Bus Terminal) Coach 999 / Cherdchai Tour: Reach Ekkamai [BTS Skytrain](https://www.bts.co.th/eng/index.html) Station (Exit 2) and walk 2 minutes to the terminal. Direct morning [Transport Co. (Bus 999)](https://home.transport.co.th/) departures (typically ~07:45 and ~09:45, verify live window schedules) run straight to Laem Ngop / Centrepoint or Ao Thammachat Pier in ~5 to 5.5 hours.",
          "Suvarnabhumi Airport (BKK) Direct Bus & Van (Level 1, Gate 8): Ideal if landing early morning. Official [Transport Co. (Bus 392)](https://home.transport.co.th/) and joint operators run combined bus-plus-ferry-plus-hotel transfers directly from BKK airport in roughly 5 to 6 hours without heading into central Bangkok traffic.",
          "Mo Chit 2 (Northern Bus Terminal) & Khao San Joint Vans: Frequent coaches and 12-seat minivans depart throughout the morning, though travellers carrying large backpacks or hard camera cases usually prefer full-size coaches over tighter minivans.",
          "Online Combinable Operators ([12Go Asia](https://12go.asia) / Joint Ferry-Coach Counters): Sell all-in-one tickets covering AC coach, ferry crossing, and hotel drop-off on Koh Chang's west-coast beaches."
        ]
      },
      {
        type: "bullet-list",
        id: "flight-and-private",
        title: "Option 2: Flying to Trat (TDX) or Booking a Private Car",
        badge: "Fastest & Door-to-Door",
        items: [
          "Fly Bangkok (BKK) to Trat Airport (TDX): [Bangkok Airways](https://www.bangkokair.com) operates short 55-minute flights directly into tiny Trat Airport. From TDX, shared shuttle minivans wait outside arrivals to carry passengers onto the ferry and straight to Koh Chang west-coast hotels in ~90 minutes total.",
          "Private Taxi / SUV from Bangkok or BKK Airport: Best for families, photography crews with tripods, or groups of 3–4 travelers splitting costs. Travel takes 4 to 4.5 hours on Highway 344/3 straight onto the ferry ramp, letting you stop for coffee or reach the pier on your own schedule.",
          "Budget Comparison (Observed Sample Ranges): Public bus + ferry typically totals ~320–450 THB (~₹800–₹1,100); combined airport bus-ferry-hotel packages run ~600–900 THB; private sedans average ~3,800–5,000 THB per car plus ferry fees; TDX flights typically cost ~2,500–4,500+ THB one-way depending on season."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "DON'T MISS THE LAST MAINLAND FERRY",
        body: "Mainland vehicle and passenger ferries from Trat to Koh Chang typically run their final departures between 18:30 and 19:00. If your flight lands in Bangkok after 12:30 PM, don't gamble on same-day overland transit—spend a relaxed night in Bangkok or Trat Town and cross on the first morning boat."
      },
      {
        type: "image",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&h=900&q=80&fm=webp",
        imageCaption: "Arriving at Trat's Ao Thammachat Pier before mid-afternoon guarantees smooth open-deck crossings onto Koh Chang."
      },
      {
        type: "text",
        id: "ferry-piers-island",
        title: "Ferry Piers (Ao Thammachat vs. Centrepoint) & Island Songthaews",
        subtitle: "What Happens Once You Reach Trat & Step Off the Boat",
        body: "Two main piers connect Trat mainland with northern Koh Chang: Ao Thammachat Pier (the faster ~30-minute roll-on ferry, sailing roughly every 45 minutes into Ao Sapparot Pier) and Centrepoint Pier (about 45–60 minutes crossing). Once your ferry docks on Koh Chang, white shared pickup taxis (songthaews) line the pier exit with fixed per-person fares based on zone—expect roughly 50–80 THB to White Sand Beach, 80–100 THB to Klong Prao or Kai Bae, and 120–150 THB down to Lonely Beach or Bang Bao."
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "CONTINUE PLANNING YOUR KOH CHANG & FERRY LOGISTICS",
        body: "Pair this route plan with our full [Koh Chang Travel Guide](/koh-chang-travel-guide) for beach bases and waterfall trails, review pier rules inside the [Thailand Ferry Booking Guide](/thailand-ferry-booking-guide), or fit the island into our [7-Day Bangkok, Pattaya & Koh Chang Circuit](/blog/thailand-bangkok-pattaya-koh-chang). Always check live bus schedules via [Thailand Transport Co. (Bus 999)](https://home.transport.co.th/) before morning departures."
      },
      {
        type: "text",
        id: "timing-return-tips",
        title: "Cutoff Times, Luggage Rules & Smooth Return Planning",
        subtitle: "Stress-Free Return Transfers Back to Bangkok",
        body: "On your return journey to Bangkok, book an afternoon coach or shared hotel-pickup van departing Koh Chang before 11:00 AM if you have a same-night departure from Suvarnabhumi (BKK) or Don Mueang (DMK). Better yet, keep a one-night Bangkok buffer before international flights so weekend highway traffic near Chonburi or monsoon ferry delays never jeopardize check-in."
      }
    ],
    quickStats: {
      estimatedBudget: "320–450 THB (Public Bus + Ferry) | 600–900 THB (Airport Bundle) | 3,800–5,000 THB (Private Car)",
      idealDuration: "5.5 to 7 Hours door-to-door overland | ~3 Hours via Trat Airport (TDX) flight",
      bestMonths: "November – April (Smooth sea crossings & minimal highway rain delays)",
      routeAccess: "Ekkamai Terminal / Suvarnabhumi (BKK) Gate 8 / TDX Airport → Ao Thammachat Pier → Koh Chang",
      keyGear: "Small Thai Baht cash notes for ferry & songthaew, light sweater for chilled AC coaches, dry bag cover"
    },
    closingQuestion: "Which way do you prefer reaching Koh Chang from Bangkok—the morning Ekkamai coach, direct Suvarnabhumi van, or the quick hop into Trat Airport?"
  }
];
