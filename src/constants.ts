import { 
  User, 
  MapPin, 
  BookOpen, 
  ShoppingBag, 
  Mail, 
  Instagram, 
  Youtube, 
  Camera, 
  Tag, 
  Clock, 
  Sparkles, 
  ShoppingCart, 
  Download, 
  Globe
} from "lucide-react";

/**
 * NAV_ITEMS:
 * Primary navigation links for header and quick jump links.
 */
export const NAV_ITEMS = [
  { name: "About", href: "#about", icon: User },
  { name: "Destinations", href: "#directory", icon: MapPin },
  { name: "Gallery", href: "#gallery", icon: Camera },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Shop", href: "/shop", icon: ShoppingBag },
  { name: "Contact", href: "/contact", icon: Mail },
];

/**
 * SOCIAL_LINKS:
 * Social media platform links for Khilesh Sammal's personal channels.
 */
export const SOCIAL_LINKS = [
  { icon: Instagram, href: "https://www.instagram.com/mr.khilesh__", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/c/KhileshSammalVlogs2125", label: "YouTube" },
  { icon: Camera, href: "#", label: "Photography" },
];

/**
 * TRIPS:
 * Destination catalog featuring both Indian and International expeditions.
 */
export const TRIPS = [
  { id: 14, category: "international", title: "Thailand Expedition - Dec 2026", subtitle: "Bangkok, Koh Chang & Pattaya (Dec 8–15)", img: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/thailand-2026" },
  { id: 8, category: "international", title: "Vietnam Expedition - July 2026", subtitle: "Saigon, Hanoi, Ha Long & Ninh Binh (2 Persons)", img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/vietnam" },
  { id: 4, category: "india", title: "Kerala & Kanyakumari - 2025", subtitle: "Varkala, Trivandrum & Kanyakumari", img: "https://images.unsplash.com/photo-1695180289266-9dbe35c73a66?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/kerala" },
  { id: 2, category: "international", title: "The Malaysia Expedition - 2025", subtitle: "Kuala Lumpur & Langkawi (Jul 2025)", img: "https://images.unsplash.com/photo-1580496297468-1e05179cfd81?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/malaysia" },
  { id: 3, category: "india", title: "Amritsar Grace - 2025", subtitle: "Punjab Heritage Trail", img: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/amritsar" },
  { id: 6, category: "india", title: "Rishikesh - 2025", subtitle: "Uttarakhand & Mussoorie", img: "https://images.unsplash.com/photo-1716573260891-23ad993e8833?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/rishikesh" },
  { id: 15, category: "india", title: "Delhi Heritage & Food Trail - 2025", subtitle: "Akshardham, Qutub Minar, Bangla Sahib & CP", img: "/assets/aistudio/delhi_akshardham.jpg", link: "/destination/delhi" },
  { id: 5, category: "india", title: "Patal Bhuvaneshwar - 2025", subtitle: "Uttarakhand Cave Loop", img: "https://images.unsplash.com/photo-1714744715493-ad89b7ff503e?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/patal-bhuvaneshwar" },
  { id: 9, category: "india", title: "Nainital Heights - 2025", subtitle: "Kumaon Lakes Circuit", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/blog/nainital-heights-2025" },
  { id: 1, category: "international", title: "Thailand Diaries - 2025", subtitle: "Phuket & Phi Phi (Apr 2025)", img: "https://images.unsplash.com/photo-1681459878397-14dc6d270fe4?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/thailand" },
  { id: 7, category: "india", title: "The Jagannath Puri to Sea Expedition - 2024", subtitle: "Puri & Goa Dual-Coast Loop (Jul 2024)", img: "https://images.unsplash.com/photo-1621847468516-1ed5d0df56fe?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/goa" },
  { id: 12, category: "international", title: "Philippines Expedition", subtitle: "Tropical Archipelagos", img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/philippines" },
  { id: 11, category: "india", title: "Andaman Islands", subtitle: "Emerald Archipelago", img: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/andaman" },
  { id: 10, category: "india", title: "Mulki Expedition", subtitle: "Karnataka Surfing Haven", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/mulki" },
  { id: 13, category: "international", title: "Nepal Heights", subtitle: "Himalayan Sanctuary", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80&fm=webp", link: "/destination/nepal" },
];

/**
 * TRIP_ID_TO_VIEW_MAP:
 * Centralized mapping from trip ID to internal view route, removing duplicate if/else logic across components.
 */
export const TRIP_ID_TO_VIEW_MAP: Record<number, string> = {
  1: "thailand-diaries",
  2: "malaysia-expedition",
  3: "amritsar-expedition",
  4: "kerala-expedition",
  5: "patal-bhuvaneshwar-expedition",
  6: "rishikesh-expedition",
  7: "goa-expedition",
  8: "vietnam-expedition",
  10: "mulki-expedition",
  11: "andaman-expedition",
  12: "philippines-expedition",
  13: "nepal-expedition",
  14: "thailand-2026-expedition",
  15: "delhi-expedition",
};

/**
 * TRIP_ID_TO_BLOG_ID_MAP:
 * Mapping from trip ID to specific journal blog post ID.
 */
export const TRIP_ID_TO_BLOG_ID_MAP: Record<number, string> = {
  9: "nainital-heights-2025",
};


/**
 * BLOG_POSTS:
 * Featured travel articles displayed on the homepage preview grid.
 */
export const BLOG_POSTS = [
  { 
    title: "How to pack for a 30-day Solo Trip across SE Asia", 
    tag: "Travel Tips", 
    read: "5 Min Read", 
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80&fm=webp" 
  },
  { 
    title: "My 2026 Pocket Kit: Shooting Slow Travel on iPhone 16 Pro", 
    tag: "Photography", 
    read: "8 Min Read", 
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80&fm=webp" 
  },
];

/**
 * SHOP_ITEMS:
 * Highlighted travel products rendered in the homepage travel shop section.
 */
export const SHOP_ITEMS = [
  { name: "Lightroom Presets", price: "₹1,499", img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80&fm=webp", icon: Download, btn: "Get Access" },
  { name: "The Slow-Travel Field Journal", price: "₹999", img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80&fm=webp", icon: Download, btn: "View Details" },
  { name: "Expedition Budget & Expense Ledger", price: "₹299", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80&fm=webp", icon: Download, btn: "Get Access" },
  { name: "Ultra-Light 7kg Packing Blueprint", price: "₹199", img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80&fm=webp", icon: Download, btn: "Get Access" },
];

/**
 * FAQS:
 * Reorganized Travel Frequently Asked Questions with categorical grouping for enhanced navigation.
 */
export const FAQS = [
  { 
    category: "Platform & Philosophy",
    q: "What is Lens & Latitude about?", 
    a: "Lens & Latitude is a travel and photo site by Khilesh Sammal. We share real trip logs, honest costs, and step-by-step route plans across India and Southeast Asia. Every story focuses on slow travel, local food, clear tips, and natural street photos from real roads." 
  },
  { 
    category: "Platform & Philosophy",
    q: "Personally visited destinations?", 
    a: "Yes. Khilesh Sammal has visited every city, trail, cave, and beach shown on Lens & Latitude in person. Each route map, bus fare, hotel note, and photo comes straight from first-hand road time. You get true ground notes rather than copied facts or stock trips." 
  },
  { 
    category: "Platform & Philosophy",
    q: "Self-funded or sponsored?", 
    a: "Yes, almost all trips on Lens & Latitude are self-paid from personal work savings. When a hotel, brand, or board hosts part of a trip, that post states it clearly at the top. Honest trip notes, real flaws, and fair prices always stay independent." 
  },
  { 
    category: "Photography & Gear",
    q: "Photography gear?", 
    a: "Khilesh Sammal shoots every trip photo and short clip on an iPhone 16 Pro and iPhone 16. No heavy DSLR body or extra lens kit goes in the pack. Using just a pocket phone proves that strong light, framing, and timing beat bulky gear on long roads." 
  },
  { 
    category: "Photography & Gear",
    q: "Do you edit your photos?", 
    a: "Yes, each travel photo gets light color and tone edits for clean contrast while staying true to life. We adjust sky warmth, shadow depth, and street skin tones using custom Lightroom presets. Skies, buildings, or crowds are never faked with heavy swaps or AI fills." 
  },
  { 
    category: "Travel & Planning",
    q: "Suitable for beginners?", 
    a: "Yes, every route plan is built in plain steps for first-time solo travellers and weekend riders. You will find train times, shared cab fares, visa steps, and daily cash totals in Indian rupees. Simple tips help new travellers skip common traps and travel on a smart budget." 
  },
  { 
    category: "Travel & Planning",
    q: "Frequency of updates?", 
    a: "New trip notes, photo sets, and gear guides go live right after each real road trip ends. Rather than rush weekly posts, Khilesh takes time to check train links, hotel stays, and rupee budgets after returning home. Expect fresh field guides each travel season." 
  },
  { 
    category: "Copyright & Collaborations",
    q: "Usage with credit?", 
    a: "All travel photos, route texts, and film presets on Lens & Latitude are protected under full copyright. Blogs or students may share one small web photo with a clear backlink and credit to Khilesh Sammal. Print runs, ads, or paid brand campaigns require signed email rights first." 
  },
  { 
    category: "Copyright & Collaborations",
    q: "Affiliate commissions?", 
    a: "Yes, some gear links and booking links on the site are affiliate links that pay a small fee when used. That share helps pay server costs and costs you zero extra rupees at checkout. Only gear carried on real trips and trusted bags ever make this list." 
  },
  { 
    category: "Copyright & Collaborations",
    q: "Collaboration requests?", 
    a: "Yes, Lens & Latitude welcomes tourism boards, boutique stays, outdoor brands, and camera makers for real story work. Partners can write to khileshsammal.business@gmail.com or open the Contact page to plan a trip campaign. Every joint project keeps honest storytelling and clear reader value at its core." 
  },
  { 
    category: "Travel Preparation",
    q: "How should I handle currency exchange and payments abroad?", 
    a: "Avoid airport exchange counters for large sums since their rates carry the widest markup. Carry a small amount of local cash for first transfers, exchange the rest at reputed city counters (like SuperRich in Bangkok or gold shops in Vietnam), and keep a zero-forex debit or credit card as backup. Always choose to pay in the local currency rather than INR when a card terminal offers conversion, and carry small notes for street food, buses, and tuk-tuks." 
  },
  { 
    category: "Travel Preparation",
    q: "What visa and entry rules should I check before flying?", 
    a: "Entry rules vary by destination and change often, so always verify official government portals before booking. Make sure your passport has at least 6 months of validity and 2 blank pages, keep a confirmed return or onward ticket, and carry proof of accommodation and funds. For Southeast Asia, remember required digital arrival forms—such as the Thailand Digital Arrival Card (TDAC) and Malaysia Digital Arrival Card (MDAC)—and apply for Vietnam e-Visas at least 7–10 working days before departure." 
  },
  { 
    category: "Travel Preparation",
    q: "Should I buy a local SIM or an eSIM before landing?", 
    a: "If your phone supports eSIM, installing a regional data plan before you fly lets you land with maps, ride-hailing apps, and hotel pins working right away. For heavier daily data or local phone numbers, buying a tourist SIM inside the city (or at official airport kiosks) is usually cheaper. Keep your home SIM active only for incoming bank OTPs with data roaming switched off." 
  },
  { 
    category: "Travel Preparation",
    q: "Do I need travel insurance and medical coverage for Asia trips?", 
    a: "Yes—always carry travel insurance that covers emergency medical care, hospital evacuation, flight delays, and baggage loss. If you plan to rent a scooter, hike at altitude, or snorkel offshore, verify that those activities are explicitly covered and carry a valid driving license plus an International Driving Permit (IDP) for scooters. Save offline PDF copies of your policy, passport, and visas on your phone and in cloud email." 
  },
  { 
    category: "Photography & Gear",
    q: "What photography gear and drone rules should travellers follow?", 
    a: "Pack camera bodies, drones, and lithium batteries in your cabin bag—airlines prohibit loose power banks and spare batteries in checked luggage. Power banks over 100Wh (roughly 27,000mAh) typically need airline approval, and many heritage temples, museums, and indoor sites ban tripods, flash, or drones. Always ask permission before photographing locals up close, dress modestly in sacred spaces, and register drones ahead of time where countries require permits (Thailand, Vietnam, and Malaysia all enforce strict drone rules)." 
  },
  { 
    category: "Photography & Gear",
    q: "How do I back up photos and protect gear on rainy or coastal trips?", 
    a: "Carry a lightweight dry bag or zip-lock pouch for phone and camera protection during boat transfers, ferry crossings, and monsoon downpours. Back up photos every night to cloud storage over hotel Wi-Fi or onto a small SSD/OTG drive so a lost phone never wipes a whole trip. Bring a universal travel adapter, a compact 10,000–20,000mAh power bank, and a microfiber cloth for sea spray and lens fog." 
  },
  { 
    category: "Travel Preparation",
    q: "How do I pack under 7kg for budget flights?", 
    a: "Low-cost carriers across India and Southeast Asia weigh carry-on bags strictly at the gate, so aim for a 30–40L soft backpack rather than a heavy hard-shell trolley. Pack 4–5 quick-dry tops, 2 lightweight bottoms, one versatile jacket or rain shell, and wear your bulkiest shoes on the flight. Keep toiletries under 100ml in a clear zip bag and skip extra gadgets you will not use every day." 
  },
];

/**
 * CONTACT_SOCIALS:
 * Direct social channels for social footer triggers and field dispatches.
 */
export const CONTACT_SOCIALS = [
  { 
    name: "Instagram", 
    handle: "@mr.khilesh__", 
    href: "https://www.instagram.com/mr.khilesh__", 
    icon: Instagram,
    badge: "Daily Dispatches",
    subtitle: "Visual Field Journal",
    description: "Raw travel compositions, behind-the-lens moments, and real-time field photography reels across Asia.",
    tags: ["#TravelPhotography", "#FieldNotes", "#SlowTravel"],
    previewImg: "https://images.unsplash.com/photo-1681459878397-14dc6d270fe4?auto=format&fit=crop&w=800&q=80&fm=webp",
    cta: "Follow on Instagram"
  },
  { 
    name: "YouTube", 
    handle: "Khilesh Sammal Vlogs", 
    href: "https://www.youtube.com/c/KhileshSammalVlogs2125", 
    icon: Youtube,
    badge: "4K Cinematics",
    subtitle: "Documentary Travel Vlogs",
    description: "In-depth expedition films, walking journeys, realistic budget breakdowns, and slow-travel itinerary guides.",
    tags: ["#TravelVlogs", "#4KExpeditions", "#Itineraries"],
    previewImg: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80&fm=webp",
    cta: "Subscribe on YouTube"
  },
];

