import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowLeftRight,
  Calendar,
  MapPin,
  Building,
  Compass,
  Receipt,
  Plane,
  Waves,
  Sparkles,
  UtensilsCrossed,
  Bus,
  Shield,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Wallet,
  Smartphone,
  ExternalLink,
} from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { TripUtilityBar } from "./TripUtilityBar";
import { DestinationBlogLinkCard } from "./DestinationBlogLinkCard";
import { formatInlineText, renderFormattedPointers } from "../utils/formatText";

/** Fixed conversion rate specified for this expedition: 1 THB = ₹2.78 INR */
const THB_TO_INR_RATE = 2.78;

function thbToInr(thb: number): number {
  return Math.round(thb * THB_TO_INR_RATE);
}

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

interface DayPhase {
  dayNumber: number;
  dateStr: string;
  title: string;
  location: string;
  stay: string;
  stayUrl: string;
  stayStatus: string;
  transferNote: string;
  narrative: string;
  foodNote: string;
  tags: string[];
  icon: React.ComponentType<any>;
}

interface StayItem {
  dates: string;
  nights: string;
  hotel: string;
  url: string;
  details: string;
  costInr: number;
  status: string;
}

interface TransferActivityItem {
  date: string;
  label: string;
  url?: string;
  detail: string;
  costInr: number;
  perPersonLabel: string;
  icon: React.ComponentType<any>;
}

interface DiningSpot {
  day: string;
  name: string;
  url: string;
  location: string;
  note: string;
}

interface ExpenseCategory {
  category: string;
  note: string;
  amountInr: number;
  icon: React.ComponentType<any>;
}

const ITINERARY_DATA: DayPhase[] = [
  {
    dayNumber: 1,
    dateStr: "DEC 8",
    title: "Arrival in Bangkok & Khaosan Road Evening",
    location: "Kolkata (CCU) ➔ Bangkok",
    stay: "The Royal River Hotel",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=The+Royal+River+Hotel+Bangkok",
    stayStatus: "₹7,700 total (2 Nights • Breakfast included)",
    transferNote:
      "Round-trip Flight booked via [Skyscanner](https://www.skyscanner.co.in/): ₹20,000/person (₹40,000 for 2) • [Agoda Thailand eSIM](https://www.agoda.com/) ₹400/person (10 days, 2 GB/day) • [Policybazaar Insurance](https://www.policybazaar.com/travel-insurance/) ₹850/person",
    narrative:
      "Depart CCU for Bangkok with active [Agoda Thailand eSIM](https://www.agoda.com/) (₹400/person, 10 days, 2 GB/day data) and [Policybazaar Travel Insurance](https://www.policybazaar.com/travel-insurance/) (₹850/person), and check into [The Royal River Hotel](https://www.google.com/maps/search/?api=1&query=The+Royal+River+Hotel+Bangkok) (Dec 8–10, breakfast included). Spend the evening exploring [Khaosan Road Walking Street](https://www.google.com/maps/search/?api=1&query=Khaosan+Road+Bangkok) and unwind with a Thai massage (₹834/person • ₹1,668 for 2).",
    foodNote:
      "[Delight Indian Restaurant @ Khaosan](https://www.google.com/maps/search/?api=1&query=Delight+Indian+Restaurant+Khaosan+Road+Bangkok) (Dec 8)",
    tags: [
      "CCU → Bangkok",
      "The Royal River Hotel",
      "Walking Street / Khaosan Road",
      "Agoda eSIM (2GB/day)",
      "Delight Indian Restaurant",
    ],
    icon: Plane,
  },
  {
    dayNumber: 2,
    dateStr: "DEC 9",
    title: "Chao Phraya Ferry to ICONSIAM & Terminal 21",
    location: "Bangkok",
    stay: "The Royal River Hotel",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=The+Royal+River+Hotel+Bangkok",
    stayStatus: "₹7,700 total (2 Nights • Breakfast included)",
    transferNote: "Nearby Chao Phraya River Ferry",
    narrative:
      "Enjoy breakfast at [The Royal River Hotel](https://www.google.com/maps/search/?api=1&query=The+Royal+River+Hotel+Bangkok), then take the nearby river ferry to [ICONSIAM](https://www.google.com/maps/search/?api=1&query=ICONSIAM+Bangkok) along the Chao Phraya. Continue to [Terminal 21 Asok](https://www.google.com/maps/search/?api=1&query=Terminal+21+Asok+Bangkok) for city exploration while keeping dinner within ₹1,390–₹1,668/night.",
    foodNote:
      "[McDonald's Bangkok](https://www.google.com/maps/search/?api=1&query=McDonald%27s+ICONSIAM+Bangkok) & dinner budget ₹1,390–₹1,668/night",
    tags: [
      "ICONSIAM (Nearby Ferry)",
      "Terminal 21",
      "McDonald's",
      "Bangkok Night 2",
    ],
    icon: MapPin,
  },
  {
    dayNumber: 3,
    dateStr: "DEC 10",
    title: "Koh Chang Arrival & Day 1 Scooty Explore",
    location: "Mo Chit Terminal ➔ Ao Koh Chang Pier ➔ Koh Chang",
    stay: "Koh Chang Thai Garden Hill Resort",
    stayUrl:
      "https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort",
    stayStatus: "₹8,350 total (3 Nights • Mountain view, breakfast included)",
    transferNote:
      "[12Go Van + Ferry](https://12go.asia/) from Mo Chit (9:00 AM–4:00 PM) ₹2,600/person (₹5,200 total) • Tuk-tuk ₹167",
    narrative:
      "Transfer from [Mo Chit Bus Terminal](https://www.google.com/maps/search/?api=1&query=Mo+Chit+Bus+Terminal+Bangkok) via Van + Ferry to Ao Koh Chang Pier (9:00 AM–4:00 PM; ₹2,600 per person booked on [12Go](https://12go.asia/)), followed by a tuk-tuk to the resort (₹167). Check into [Koh Chang Thai Garden Hill Resort](https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort) and rent a scooty on Day 1 from the stay (₹556/day) to explore your first night on the island.",
    foodNote:
      "[Taste of India White Sand Beach](https://www.google.com/maps/search/?api=1&query=Taste+of+India+White+Sand+Beach+Koh+Chang) (Dec 10)",
    tags: [
      "12Go Van + Ferry ₹2,600/person",
      "Tuk-Tuk ₹167",
      "Day 1 Scooty Rental ₹556",
      "Taste of India White Sand Beach",
    ],
    icon: Bus,
  },
  {
    dayNumber: 4,
    dateStr: "DEC 11",
    title: "3/4 Island Snorkeling Day Trip (No Scooty)",
    location: "Koh Chang Archipelago",
    stay: "Koh Chang Thai Garden Hill Resort",
    stayUrl:
      "https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort",
    stayStatus: "₹8,350 total (3 Nights • Mountain view, breakfast included)",
    transferNote: "Full-Day Snorkeling Boat Tour (Day 2 Day Trip)",
    narrative:
      "After mountain-view breakfast at [Koh Chang Thai Garden Hill Resort](https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort), spend your 2nd day on the full-day [Koh Chang 3/4 Island Snorkeling Tour](https://www.google.com/maps/search/?api=1&query=Koh+Chang+Snorkeling+Tour+Bang+Bao) (₹4,170 for 2 people). No scooty rental needed on Day 2 due to the boat excursion—return in the evening for an Italian dinner near the resort.",
    foodNote:
      "[Bella Ciao Pizza & Steak](https://maps.app.goo.gl/9uJxhdDey8Ponr7g6) (near stay, Dec 11)",
    tags: [
      "3/4 Island Snorkeling Tour",
      "₹4,170 (2 People)",
      "Day 2 Boat Excursion",
      "Bella Ciao Pizza & Steak",
    ],
    icon: Waves,
  },
  {
    dayNumber: 5,
    dateStr: "DEC 12",
    title: "Day 3 Scooty Rental: Bang Bao & Coconut Beach",
    location: "Koh Chang (Bang Bao & Coconut Beach)",
    stay: "Koh Chang Thai Garden Hill Resort",
    stayUrl:
      "https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort",
    stayStatus: "₹8,350 total (3 Nights • Mountain view, breakfast included)",
    transferNote: "Day 3 Scooty Rental from stay (₹556/day)",
    narrative:
      "Rent a scooty again on your 3rd day in Koh Chang (₹556/day) for a relaxed local beach explore—riding down to [Bang Bao Pier](https://www.google.com/maps/search/?api=1&query=Bang+Bao+Pier+Koh+Chang) and [Coconut Beach (Klong Prao)](https://www.google.com/maps/search/?api=1&query=Klong+Prao+Beach+Koh+Chang) before wrapping up your final island night at [Maharaja Kitchen Koh Chang](https://www.google.com/maps/search/?api=1&query=Maharaja+Kitchen+Koh+Chang).",
    foodNote:
      "[Maharaja Kitchen Koh Chang](https://www.google.com/maps/search/?api=1&query=Maharaja+Kitchen+Koh+Chang) (Dec 12)",
    tags: [
      "Day 3 Scooty Rental ₹556",
      "Bang Bao",
      "Coconut Beach",
      "Maharaja Kitchen Koh Chang",
    ],
    icon: Compass,
  },
  {
    dayNumber: 6,
    dateStr: "DEC 13",
    title: "Koh Chang to Pattaya Transfer & Walking Street",
    location: "Koh Chang ➔ Pattaya",
    stay: "XQ Pattaya Hotel",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=XQ+Pattaya+Hotel",
    stayStatus: "₹3,570 (City view, breakfast included • MMT – Booked)",
    transferNote: "Ferry + Van/Bus (~7 hrs) – ₹4,170 for 2 people (booked locally)",
    narrative:
      "Take the Koh Chang → Pattaya hotel transfer via locally booked Ferry + Van/Bus (~7 hrs, ₹4,170 for 2 people). Check into [XQ Pattaya Hotel](https://www.google.com/maps/search/?api=1&query=XQ+Pattaya+Hotel) (city view, breakfast included — MMT Booked) and spend the evening walking [Walking Street Pattaya](https://www.google.com/maps/search/?api=1&query=Walking+Street+Pattaya), Soi 6, and the beachfront.",
    foodNote:
      "[Taj Restaurant Pattaya](https://www.google.com/maps/search/?api=1&query=Taj+Restaurant+Pattaya) (North & South Indian)",
    tags: [
      "Ferry + Van ₹4,170 (2 pax)",
      "XQ Pattaya Hotel (MMT Booked)",
      "Walking Street & Soi 6",
      "Taj Restaurant",
    ],
    icon: Sparkles,
  },
  {
    dayNumber: 7,
    dateStr: "DEC 14",
    title: "Pattaya to Bangkok, Siam Paragon & MBK Center",
    location: "Pattaya ➔ Bangkok (Silom)",
    stay: "Silom Heritage Hotel",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Silom+Heritage+Hotel+Bangkok",
    stayStatus: "₹2,730 (Near ICONSIAM • Confirmed)",
    transferNote: "Pattaya → Bangkok Van/Bus – ₹400/person (₹801 total for 2)",
    narrative:
      "Board the Van/Bus from Pattaya to Bangkok (₹400/person • ₹801 for 2) and check into [Silom Heritage Hotel](https://www.google.com/maps/search/?api=1&query=Silom+Heritage+Hotel+Bangkok) near [ICONSIAM](https://www.google.com/maps/search/?api=1&query=ICONSIAM+Bangkok) (₹2,730). Spend the afternoon and evening shopping at [Siam Paragon](https://www.google.com/maps/search/?api=1&query=Siam+Paragon+Bangkok) and [MBK Center](https://www.google.com/maps/search/?api=1&query=MBK+Center+Bangkok) before dinner.",
    foodNote:
      "[Ariya Indian Food Bangkok](https://www.google.com/maps/search/?api=1&query=Ariya+Indian+Food+Bangkok)",
    tags: [
      "Van/Bus ₹801 (2 pax)",
      "Silom Heritage Hotel",
      "Siam Paragon & MBK Center",
      "Ariya Indian Food Bangkok",
    ],
    icon: Building,
  },
  {
    dayNumber: 8,
    dateStr: "DEC 15",
    title: "Return Flights from Bangkok (BKK) to Kolkata / Delhi",
    location: "Bangkok (BKK) ✈ Kolkata (CCU) / Delhi",
    stay: "Departure Day",
    stayUrl: "https://www.airindia.com/",
    stayStatus: "Return Flights Confirmed",
    transferNote:
      "7:00 AM BKK → CCU ([Skyscanner](https://www.skyscanner.co.in/)) | [Air India](https://www.airindia.com/) BKK → Delhi",
    narrative:
      "Check out early from [Silom Heritage Hotel](https://www.google.com/maps/search/?api=1&query=Silom+Heritage+Hotel+Bangkok) and depart [Suvarnabhumi Airport (BKK)](https://www.google.com/maps/search/?api=1&query=Suvarnabhumi+Airport+Bangkok) on the 7:00 AM BKK → CCU flight and [Air India](https://www.airindia.com/) BKK → Delhi return flight (compare fares on [Skyscanner](https://www.skyscanner.co.in/)).",
    foodNote: "Airport morning transit",
    tags: [
      "7:00 AM BKK → CCU",
      "Air India BKK → Delhi",
      "Dec 15 Return",
    ],
    icon: Plane,
  },
];

const STAYS_BREAKDOWN: StayItem[] = [
  {
    dates: "Dec 8–10",
    nights: "2 Nights • Bangkok",
    hotel: "The Royal River Hotel",
    url: "https://www.google.com/maps/search/?api=1&query=The+Royal+River+Hotel+Bangkok",
    details: "Breakfast included",
    costInr: 7700,
    status: "Confirmed",
  },
  {
    dates: "Dec 10–13",
    nights: "3 Nights • Koh Chang",
    hotel: "Koh Chang Thai Garden Hill Resort",
    url: "https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort",
    details: "Mountain view, breakfast included",
    costInr: 8350,
    status: "Confirmed",
  },
  {
    dates: "Dec 13–14",
    nights: "1 Night • Pattaya",
    hotel: "XQ Pattaya Hotel",
    url: "https://www.google.com/maps/search/?api=1&query=XQ+Pattaya+Hotel",
    details: "City view, breakfast included (MMT)",
    costInr: 3570,
    status: "MMT – Booked",
  },
  {
    dates: "Dec 14–15",
    nights: "1 Night • Bangkok",
    hotel: "Silom Heritage Hotel",
    url: "https://www.google.com/maps/search/?api=1&query=Silom+Heritage+Hotel+Bangkok",
    details: "Near ICONSIAM",
    costInr: 2730,
    status: "Confirmed",
  },
];

const TRANSFERS_AND_ACTIVITIES: TransferActivityItem[] = [
  {
    date: "Dec 8 & 15",
    label: "Round-Trip Flights (Skyscanner & Air India)",
    url: "https://www.skyscanner.co.in/",
    detail: "7:00 AM BKK → CCU & [Air India](https://www.airindia.com/) BKK → Delhi return booked via [Skyscanner](https://www.skyscanner.co.in/)",
    costInr: 40000,
    perPersonLabel: "₹20,000 / person",
    icon: Plane,
  },
  {
    date: "Pre-Trip",
    label: "Travel Insurance (Policybazaar)",
    url: "https://www.policybazaar.com/travel-insurance/",
    detail: "International travel & medical coverage for 2 persons via [Policybazaar](https://www.policybazaar.com/travel-insurance/)",
    costInr: 1700,
    perPersonLabel: "₹850 / person",
    icon: Shield,
  },
  {
    date: "Dec 8–17",
    label: "Agoda Thailand eSIM (10 Days)",
    url: "https://www.agoda.com/",
    detail: "10 days validity • 2 GB/day high-speed Thailand mobile data booked via [Agoda](https://www.agoda.com/)",
    costInr: 800,
    perPersonLabel: "₹400 / person",
    icon: Smartphone,
  },
  {
    date: "Dec 8",
    label: "Thai Massage (Bangkok)",
    url: "https://www.google.com/maps/search/?api=1&query=Khaosan+Road+Thai+Massage+Bangkok",
    detail: "Khaosan Road / Walking Street evening relaxation",
    costInr: thbToInr(600),
    perPersonLabel: "₹834 / person",
    icon: Sparkles,
  },
  {
    date: "Dec 10",
    label: "12Go Van + Ferry & Tuk-Tuk",
    url: "https://12go.asia/",
    detail: "Mo Chit → Ao Koh Chang Pier ([12Go](https://12go.asia/), 9:00 AM–4:00 PM) + Tuk-tuk to resort",
    costInr: 5200 + thbToInr(60),
    perPersonLabel: "₹2,600 / person + ₹167 tuk-tuk",
    icon: Bus,
  },
  {
    date: "Dec 10 & 12",
    label: "Scooty Rental (Day 1 & Day 3)",
    detail: "2 days total @ ₹556/day from stay; Day 2 was snorkeling boat trip",
    costInr: thbToInr(400),
    perPersonLabel: "₹556 / day",
    icon: Compass,
  },
  {
    date: "Dec 11",
    label: "3/4 Island Snorkeling Tour",
    url: "https://www.google.com/maps/search/?api=1&query=Koh+Chang+Snorkeling+Tour+Bang+Bao",
    detail: "Full-day Koh Chang boat trip for 2 persons",
    costInr: thbToInr(1500),
    perPersonLabel: "₹2,085 / person",
    icon: Waves,
  },
  {
    date: "Dec 13",
    label: "Koh Chang → Pattaya Transfer",
    detail: "Locally booked Ferry + Van/Bus (~7 hrs) for 2 persons",
    costInr: thbToInr(1500),
    perPersonLabel: "₹2,085 / person",
    icon: Bus,
  },
  {
    date: "Dec 14",
    label: "Pattaya → Bangkok Van/Bus",
    url: "https://12go.asia/",
    detail: "Direct intercity coach transfer back to Bangkok",
    costInr: thbToInr(288),
    perPersonLabel: "₹400 / person",
    icon: Bus,
  },
];

const DINING_HIGHLIGHTS: DiningSpot[] = [
  {
    day: "Dec 8 • Bangkok",
    name: "Delight Indian Restaurant @ Khaosan",
    url: "https://www.google.com/maps/search/?api=1&query=Delight+Indian+Restaurant+Khaosan+Road+Bangkok",
    location: "Khaosan Road, Bangkok",
    note: "First evening Indian dinner after Walking Street & Thai massage.",
  },
  {
    day: "Dec 9 • Bangkok",
    name: "McDonald's",
    url: "https://www.google.com/maps/search/?api=1&query=McDonald%27s+ICONSIAM+Bangkok",
    location: "ICONSIAM / Terminal 21",
    note: "Quick casual stop between Chao Phraya river ferry & mall visits.",
  },
  {
    day: "Dec 10 • Koh Chang",
    name: "Taste of India White Sand Beach",
    url: "https://www.google.com/maps/search/?api=1&query=Taste+of+India+White+Sand+Beach+Koh+Chang",
    location: "White Sand Beach, Koh Chang",
    note: "Day 1 island dinner after resort check-in and evening scooty ride.",
  },
  {
    day: "Dec 11 • Koh Chang",
    name: "Bella Ciao Pizza & Steak",
    url: "https://maps.app.goo.gl/9uJxhdDey8Ponr7g6",
    location: "Near Thai Garden Hill Resort",
    note: "Italian pizza & steak dinner near the stay after the snorkeling day trip.",
  },
  {
    day: "Dec 12 • Koh Chang",
    name: "Maharaja Kitchen Koh Chang",
    url: "https://www.google.com/maps/search/?api=1&query=Maharaja+Kitchen+Koh+Chang",
    location: "Koh Chang",
    note: "Day 3 island dinner after riding to Bang Bao & Coconut Beach.",
  },
  {
    day: "Dec 13 • Pattaya",
    name: "Taj Restaurant (North & South Indian)",
    url: "https://www.google.com/maps/search/?api=1&query=Taj+Restaurant+Pattaya",
    location: "Pattaya",
    note: "North & South Indian dining alongside Walking Street & Soi 6 walk.",
  },
  {
    day: "Dec 14 • Bangkok",
    name: "Ariya Indian Food Bangkok",
    url: "https://www.google.com/maps/search/?api=1&query=Ariya+Indian+Food+Bangkok",
    location: "Bangkok (Silom / Central)",
    note: "Final Thailand dinner after Siam Paragon & MBK Center shopping.",
  },
];

// Totals computed deterministically at 1 THB = ₹2.78 INR (for 2 Persons)
const TOTAL_FLIGHTS_INR = 40000;
const TOTAL_INSURANCE_INR = 1700;
const TOTAL_ESIM_INR = 800; // ₹400 per person x 2 (Agoda eSIM: 10 days, 2 GB/day)
const TOTAL_STAYS_INR = STAYS_BREAKDOWN.reduce((sum, s) => sum + s.costInr, 0); // 22,350
const TOTAL_TRANSFERS_INR = 5200 + thbToInr(60) + thbToInr(1500) + thbToInr(288); // 10,338
const TOTAL_ACTIVITIES_INR = thbToInr(600) + thbToInr(400) + thbToInr(1500); // 6,950
const DINNER_LOW_INR = thbToInr(500 * 7); // 9,730 (3,500 THB)
const DINNER_HIGH_INR = thbToInr(600 * 7); // 11,676 (4,200 THB)
const DINNER_AVG_INR = Math.round((DINNER_LOW_INR + DINNER_HIGH_INR) / 2); // 10,703

const GRAND_TOTAL_2PAX_AVG =
  TOTAL_FLIGHTS_INR +
  TOTAL_INSURANCE_INR +
  TOTAL_ESIM_INR +
  TOTAL_STAYS_INR +
  TOTAL_TRANSFERS_INR +
  TOTAL_ACTIVITIES_INR +
  DINNER_AVG_INR; // ₹92,841

const GRAND_TOTAL_2PAX_LOW =
  TOTAL_FLIGHTS_INR +
  TOTAL_INSURANCE_INR +
  TOTAL_ESIM_INR +
  TOTAL_STAYS_INR +
  TOTAL_TRANSFERS_INR +
  TOTAL_ACTIVITIES_INR +
  DINNER_LOW_INR; // ₹91,868

const GRAND_TOTAL_2PAX_HIGH =
  TOTAL_FLIGHTS_INR +
  TOTAL_INSURANCE_INR +
  TOTAL_ESIM_INR +
  TOTAL_STAYS_INR +
  TOTAL_TRANSFERS_INR +
  TOTAL_ACTIVITIES_INR +
  DINNER_HIGH_INR; // ₹93,814

const EXPENSE_SUMMARY_ROWS: ExpenseCategory[] = [
  {
    category: "Round-Trip Flights (2 Persons)",
    note: "₹20,000 per person round trip via [Skyscanner](https://www.skyscanner.co.in/) & [Air India](https://www.airindia.com/) (CCU / DEL ↔ BKK)",
    amountInr: TOTAL_FLIGHTS_INR,
    icon: Plane,
  },
  {
    category: "Hotels & Stays (7 Nights)",
    note: "[Royal River](https://www.google.com/maps/search/?api=1&query=The+Royal+River+Hotel+Bangkok) (₹7,700) • [Thai Garden Hill](https://www.google.com/maps/search/?api=1&query=Koh+Chang+Thai+Garden+Hill+Resort) (₹8,350) • [XQ Pattaya](https://www.google.com/maps/search/?api=1&query=XQ+Pattaya+Hotel) (₹3,570) • [Silom Heritage](https://www.google.com/maps/search/?api=1&query=Silom+Heritage+Hotel+Bangkok) (₹2,730)",
    amountInr: TOTAL_STAYS_INR,
    icon: Building,
  },
  {
    category: "Intercity Transfers & Ferry",
    note: "[12Go](https://12go.asia/) Van+Ferry (₹5,200) • Tuk-Tuk (₹167) • Koh Chang→Pattaya (₹4,170) • Pattaya→BKK (₹801)",
    amountInr: TOTAL_TRANSFERS_INR,
    icon: Bus,
  },
  {
    category: "Dinner Budget (7 Nights)",
    note: `₹1,390–₹1,668/night (Range: ${formatInr(DINNER_LOW_INR)} – ${formatInr(DINNER_HIGH_INR)})`,
    amountInr: DINNER_AVG_INR,
    icon: UtensilsCrossed,
  },
  {
    category: "Activities & Scooty Rental",
    note: "Massage (₹1,668) • Day 1 & 3 Scooty (₹1,112) • 3/4 Island Snorkeling (₹4,170)",
    amountInr: TOTAL_ACTIVITIES_INR,
    icon: Waves,
  },
  {
    category: "Agoda eSIM (2 Persons)",
    note: "₹400 per person • [Agoda Thailand eSIM](https://www.agoda.com/) (10 days, 2 GB/day data)",
    amountInr: TOTAL_ESIM_INR,
    icon: Smartphone,
  },
  {
    category: "Travel Insurance (2 Persons)",
    note: "₹850 per person international policy via [Policybazaar](https://www.policybazaar.com/travel-insurance/)",
    amountInr: TOTAL_INSURANCE_INR,
    icon: Shield,
  },
];

const CONVERTER_PRESETS_THB = [200, 300, 550, 1500, 3850];

interface ThailandDec2026ExpeditionViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

/**
 * ThailandDec2026ExpeditionView Component:
 * Complete Dec 8–15, 2026 Thailand Expedition itinerary across Bangkok, Koh Chang, and Pattaya
 * using unified INR pricing (1 THB = ₹2.78 INR), Agoda eSIM, total expense ledger, and THB/INR converter.
 */
export const ThailandDec2026ExpeditionView = memo(
  ({ onBackToHome, onOpenBlog }: ThailandDec2026ExpeditionViewProps) => {
    const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
    const [thbInput, setThbInput] = useState<string>("550");
    const [inrInput, setInrInput] = useState<string>(() => (550 * THB_TO_INR_RATE).toFixed(2));

    const activeDay = useMemo(() => ITINERARY_DATA[activeDayIdx], [activeDayIdx]);

    const handleThbChange = (raw: string) => {
      setThbInput(raw);
      const parsed = Number(raw);
      if (raw.trim() === "" || !Number.isFinite(parsed) || parsed < 0) {
        setInrInput("");
        return;
      }
      setInrInput((parsed * THB_TO_INR_RATE).toFixed(2));
    };

    const handleInrChange = (raw: string) => {
      setInrInput(raw);
      const parsed = Number(raw);
      if (raw.trim() === "" || !Number.isFinite(parsed) || parsed < 0) {
        setThbInput("");
        return;
      }
      setThbInput((parsed / THB_TO_INR_RATE).toFixed(2));
    };

    return (
      <div className="min-h-screen bg-bg text-text-main relative overflow-hidden font-sans selection:bg-accent selection:text-black pt-24 pb-32 transition-colors duration-300">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
          {/* Navigation Back Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-between items-center gap-4 mb-12 pb-6 border-b border-border-main"
          >
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[44px] inline-flex items-center gap-2 group text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Journeys
            </button>

            <SocialShareButtons
              title="Thailand Expedition Dec 2026 — Bangkok, Koh Chang & Pattaya"
              variant="minimal"
            />
          </motion.div>

          {/* Hero Banner Section (always-dark over photography) */}
          <div className="relative rounded-3xl overflow-hidden mb-16 aspect-[16/9] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark">
            <img
              src="https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&q=80&w=2000&fm=webp"
              width={2000}
              height={900}
              alt="Tropical island bay and crystal waters along the Thailand coastal route"
              title="Thailand Dec 2026 Expedition — Bangkok, Koh Chang & Pattaya"
              className="w-full h-full object-cover brightness-[0.7]"
              loading="eager"
          decoding="async"
          fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />

            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-14">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-[1px] w-8 bg-amber-400/60" />
                <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-amber-400 font-ui">
                  Dec 8 – 15, 2026 • 7 Nights / 8 Days
                </span>
                <div className="h-[1px] w-8 bg-amber-400/60" />
              </div>

              <h1 className="text-4xl md:text-7xl font-bold font-serif text-white tracking-tight leading-none mb-4">
                Thailand <br />{" "}
                <span className="text-amber-200 font-normal italic">Expedition Dec 2026</span>
              </h1>

              <p className="text-white/90 text-base md:text-lg font-light max-w-4xl leading-relaxed mb-6">
                CCU → Bangkok → Koh Chang → Pattaya → Bangkok → Delhi / CCU. Chao Phraya river ferries,
                3/4 Island snorkeling reefs, Day 1 &amp; Day 3 scooty loops, and curated dining.
              </p>

              <div className="flex flex-wrap gap-8 border-t border-white/15 pt-5 w-fit">
                <div>
                  <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">
                    Total Expense (2 Persons)
                  </span>
                  <span className="text-lg md:text-2xl font-bold text-white font-mono">
                    {formatInr(GRAND_TOTAL_2PAX_AVG)}{" "}
                    <span className="text-xs text-amber-300 font-sans font-normal">
                      ({formatInr(Math.round(GRAND_TOTAL_2PAX_AVG / 2))}/person)
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">
                    Flights, Insurance &amp; eSIM (2 Pax)
                  </span>
                  <span className="text-xs md:text-sm text-white font-semibold font-ui">
                    Flights ₹40,000 • Insurance ₹1,700 • Agoda eSIM ₹800
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">
                    Return Flights (Dec 15)
                  </span>
                  <span className="text-xs md:text-sm text-amber-300 font-semibold font-ui">
                    7:00 AM BKK → CCU | Air India BKK → Delhi
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Route Banner */}
          <div className="bg-card-bg border border-border-main rounded-2xl p-6 mb-16 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Compass className="text-accent shrink-0" size={24} />
              <div>
                <h2 className="text-xs uppercase tracking-widest font-bold text-accent font-ui">
                  Master Expedition Route
                </h2>
                <p className="text-sm md:text-base text-text-main font-serif mt-1">
                  CCU ✈ Bangkok (2N) ➔ Koh Chang (3N) ➔ Pattaya (1N) ➔ Bangkok (1N) ✈ Delhi / CCU
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-bg border border-border-main px-4 py-2 rounded-full text-accent text-xs font-mono font-bold">
              <Calendar size={14} />
              <span>Dec 8 – 15, 2026 • 1 THB = ₹2.78</span>
            </div>
          </div>

          {/* Day-by-Day Interactive Section */}
          <section className="mb-20 destination-itinerary-section">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
                  Journey Timeline
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-text-main">
                  Day-by-Day Breakdown
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveDayIdx((prev) => Math.max(0, prev - 1))}
                  disabled={activeDayIdx === 0}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    activeDayIdx === 0
                      ? "bg-card-bg text-text-dim/50 border-border-main cursor-not-allowed"
                      : "bg-card-bg text-accent border-border-main hover:bg-accent hover:text-black"
                  }`}
                  aria-label="Previous day"
                >
                  <ChevronLeft size={16} />
                  <span className="hidden xs:inline text-[11px] font-ui">Prev Day</span>
                </button>

                <span className="text-xs font-mono font-bold text-text-dim px-2">
                  {activeDayIdx + 1} / {ITINERARY_DATA.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setActiveDayIdx((prev) => Math.min(ITINERARY_DATA.length - 1, prev + 1))
                  }
                  disabled={activeDayIdx === ITINERARY_DATA.length - 1}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    activeDayIdx === ITINERARY_DATA.length - 1
                      ? "bg-card-bg text-text-dim/50 border-border-main cursor-not-allowed"
                      : "bg-card-bg text-accent border-border-main hover:bg-accent hover:text-black"
                  }`}
                  aria-label="Next day"
                >
                  <span className="hidden xs:inline text-[11px] font-ui">Next Day</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Day selector tabs */}
            <div className="relative mb-8">
              <div className="flex gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar snap-x snap-mandatory scroll-smooth touch-pan-x">
                {ITINERARY_DATA.map((item, idx) => (
                  <button
                    key={item.dayNumber}
                    type="button"
                    onClick={() => setActiveDayIdx(idx)}
                    className={`px-4 py-3 rounded-xl border text-xs font-bold font-ui shrink-0 snap-start transition-all flex flex-col items-start gap-1 cursor-pointer min-w-[110px] sm:min-w-[125px] ${
                      activeDayIdx === idx
                        ? "bg-accent text-black border-accent shadow-lg scale-[1.02]"
                        : "bg-card-bg text-text-dim border-border-main hover:border-accent/50 hover:text-text-main"
                    }`}
                  >
                    <span
                      className={`text-[9px] uppercase tracking-wider font-mono ${
                        activeDayIdx === idx ? "text-black/80 font-extrabold" : "text-text-dim"
                      }`}
                    >
                      {item.dateStr}
                    </span>
                    <span className="text-sm font-extrabold">Day {item.dayNumber}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active Day Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDay.dayNumber}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-card-bg border border-border-main rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-border-main">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                      <span className="text-[11px] sm:text-xs font-bold font-mono text-accent bg-bg px-3 py-1 rounded-full border border-border-main">
                        {activeDay.dateStr}
                      </span>
                      <span className="text-xs text-text-dim flex items-center gap-1 font-ui">
                        <MapPin size={12} className="text-accent" />
                        {activeDay.location}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-text-main font-bold">
                      {activeDay.title}
                    </h3>
                  </div>

                  <div className="bg-bg border border-border-main p-3.5 sm:p-4 rounded-xl w-full sm:w-auto text-left sm:text-right shrink-0">
                    <span className="text-[10px] text-text-dim uppercase tracking-widest block font-ui font-semibold">
                      Accommodation
                    </span>
                    <p className="text-xs font-bold text-text-main font-serif mt-0.5">
                      <a
                        href={activeDay.stayUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-accent hover:underline"
                      >
                        {activeDay.stay}
                        <ExternalLink size={11} className="text-accent shrink-0" />
                      </a>
                    </p>
                    <span className="text-[11px] text-accent font-mono font-semibold block mt-1">
                      {activeDay.stayStatus}
                    </span>
                  </div>
                </div>

                <p className="text-text-main text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-sans">
                  {formatInlineText(activeDay.narrative)}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 sm:p-5 rounded-2xl bg-bg border border-border-main flex items-start gap-3 min-w-0">
                    <Clock size={16} className="text-accent shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] uppercase tracking-wider text-text-dim font-ui font-bold block">
                        Transit &amp; Logistics
                      </span>
                      <div className="text-xs sm:text-[13px] text-text-main font-mono mt-1.5 leading-relaxed break-words">
                        {renderFormattedPointers(activeDay.transferNote, {
                          listClassName: "space-y-1.5",
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 rounded-2xl bg-bg border border-border-main flex items-start gap-3 min-w-0">
                    <UtensilsCrossed size={16} className="text-accent shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] uppercase tracking-wider text-text-dim font-ui font-bold block">
                        Planned Food Stop
                      </span>
                      <div className="text-xs sm:text-[13px] text-text-main font-sans mt-1.5 leading-relaxed break-words">
                        {renderFormattedPointers(activeDay.foodNote, {
                          listClassName: "space-y-1.5",
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border-main">
                  {activeDay.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono bg-bg border border-border-main text-text-main px-3 py-1 rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Accommodations Breakdown Grid */}
          <section className="mb-20">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
                  Accommodation Ledger (7 Nights)
                </span>
                <h2 className="text-2xl md:text-4xl font-serif text-text-main">Hotel Stays</h2>
              </div>

              <div className="bg-card-bg border border-border-main rounded-2xl px-6 py-3 flex items-center gap-4 w-fit">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-accent font-bold font-ui block">
                    Total Accommodation Outlay
                  </span>
                  <span className="text-xl md:text-2xl font-bold font-mono text-text-main">
                    {formatInr(TOTAL_STAYS_INR)}{" "}
                    <span className="text-xs text-text-dim font-sans font-normal">(7 Nights)</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {STAYS_BREAKDOWN.map((stay, idx) => (
                <div
                  key={idx}
                  className="bg-card-bg border border-border-main rounded-2xl p-5 hover:border-accent/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-accent">{stay.dates}</span>
                      <span className="text-[10px] font-mono text-emerald-500 bg-bg px-2 py-0.5 rounded border border-border-main inline-flex items-center gap-1 font-semibold">
                        <CheckCircle2 size={10} /> {stay.status}
                      </span>
                    </div>
                    <p className="text-[11px] font-ui text-text-dim uppercase tracking-wider mb-1 font-semibold">
                      {stay.nights}
                    </p>
                    <h3 className="text-base font-serif font-semibold text-text-main mb-1.5 leading-snug">
                      <a
                        href={stay.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-accent hover:underline"
                      >
                        {stay.hotel}
                        <ExternalLink size={12} className="text-accent shrink-0" />
                      </a>
                    </h3>
                    <p className="text-xs text-text-dim mb-3">{stay.details}</p>
                  </div>
                  <p className="text-sm text-accent font-mono font-bold pt-2 border-t border-border-main">
                    {formatInr(stay.costInr)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Dining Highlights */}
          <section className="mb-20">
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
                Dinner Budget: ₹1,390–₹1,668 / Night
              </span>
              <h2 className="text-2xl md:text-4xl font-serif text-text-main">
                Restaurants &amp; Food Stops
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DINING_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card-bg border border-border-main rounded-2xl p-6 hover:border-accent/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-bg border border-border-main flex items-center justify-center text-accent shrink-0">
                        <UtensilsCrossed size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-accent font-semibold block">
                          {item.day}
                        </span>
                        <h3 className="text-base font-serif font-bold text-text-main">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent hover:underline"
                          >
                            {item.name}
                            <ExternalLink size={12} className="text-accent shrink-0" />
                          </a>
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-text-dim leading-relaxed font-sans mb-2">{item.note}</p>
                  </div>
                  <p className="text-[11px] text-text-dim font-mono pt-2 border-t border-border-main">
                    {item.location}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Flights, Transfers, eSIM & Activities (Unified INR @ 1 THB = ₹2.78) */}
          <section className="mb-20">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
                  All Costs Standardized in INR (1 THB = ₹2.78)
                </span>
                <h2 className="text-2xl md:text-4xl font-serif text-text-main">
                  Flights, Transfers, eSIM &amp; Activities
                </h2>
              </div>

              <div className="bg-card-bg border border-border-main rounded-2xl px-5 py-3 flex items-start gap-3 w-full md:w-auto">
                <Receipt size={18} className="text-accent shrink-0 mt-0.5" />
                <div className="text-xs font-mono min-w-0 flex-1">
                  <span className="text-text-dim block mb-1">Dec 15 Return Flights</span>
                  <div className="text-text-main font-bold">
                    {renderFormattedPointers(
                      "7:00 AM BKK → CCU | [Air India](https://www.airindia.com/) BKK → Delhi",
                      { listClassName: "space-y-1" }
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TRANSFERS_AND_ACTIVITIES.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-card-bg border border-border-main rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-xl bg-bg border border-border-main flex items-center justify-center text-accent">
                          <IconComp size={18} />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-accent font-semibold">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="text-sm font-serif font-bold text-text-main mb-1">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent hover:underline"
                          >
                            {item.label}
                            <ExternalLink size={12} className="text-accent shrink-0" />
                          </a>
                        ) : (
                          item.label
                        )}
                      </h3>
                      <div className="text-xs text-text-dim leading-relaxed mb-3 break-words">
                        {renderFormattedPointers(item.detail, { listClassName: "space-y-1.5" })}
                      </div>
                      <p className="text-[11px] font-mono text-text-dim mb-3">
                        {item.perPersonLabel}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border-main flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-text-dim font-ui font-semibold">
                        2 Pax Cost
                      </span>
                      <span className="text-sm font-bold font-mono text-accent">
                        {formatInr(item.costInr)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Total Expense Ledger + Interactive THB <-> INR Currency Converter */}
          <section className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Total Expense Breakdown Card */}
              <div className="lg:col-span-7 bg-card-bg border border-border-main rounded-3xl p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-main">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-1">
                      Unified Expense Ledger (INR)
                    </span>
                    <h2 className="text-2xl md:text-3xl font-serif text-text-main">
                      Total Expedition Expense
                    </h2>
                  </div>
                  <Wallet size={22} className="text-accent shrink-0" />
                </div>

                <div className="divide-y divide-border-main">
                  {EXPENSE_SUMMARY_ROWS.map((row) => {
                    const RowIcon = row.icon;
                    return (
                      <div
                        key={row.category}
                        className="py-3.5 flex items-start justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-bg border border-border-main flex items-center justify-center text-accent shrink-0 mt-0.5">
                            <RowIcon size={15} />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-sm font-serif font-bold text-text-main">
                              {row.category}
                            </h3>
                            <div className="text-xs text-text-dim font-sans leading-relaxed mt-1 break-words">
                              {renderFormattedPointers(row.note, { listClassName: "space-y-1.5" })}
                            </div>
                          </div>
                        </div>
                        <span className="text-sm md:text-base font-mono font-bold text-accent whitespace-nowrap shrink-0">
                          {formatInr(row.amountInr)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-5 border-t border-border-main grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-bg border border-border-main">
                    <span className="text-[10px] uppercase tracking-widest text-text-dim font-ui font-bold block mb-1">
                      Total Expense (2 Persons)
                    </span>
                    <p className="text-2xl md:text-3xl font-serif font-bold text-text-main tabular-nums">
                      {formatInr(GRAND_TOTAL_2PAX_AVG)}
                    </p>
                    <p className="text-[11px] font-mono text-text-dim mt-1">
                      Range: {formatInr(GRAND_TOTAL_2PAX_LOW)} – {formatInr(GRAND_TOTAL_2PAX_HIGH)}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-bg border border-border-main">
                    <span className="text-[10px] uppercase tracking-widest text-text-dim font-ui font-bold block mb-1">
                      Per Person Share
                    </span>
                    <p className="text-2xl md:text-3xl font-serif font-bold text-accent tabular-nums">
                      {formatInr(Math.round(GRAND_TOTAL_2PAX_AVG / 2))}
                    </p>
                    <p className="text-[11px] font-mono text-text-dim mt-1">
                      Range: {formatInr(Math.round(GRAND_TOTAL_2PAX_LOW / 2))} –{" "}
                      {formatInr(Math.round(GRAND_TOTAL_2PAX_HIGH / 2))}
                    </p>
                  </div>
                </div>
              </div>

              {/* Built-in THB <-> INR Currency Converter */}
              <div className="lg:col-span-5 bg-card-bg border border-border-main rounded-3xl p-6 md:p-8 space-y-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-border-main">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-1">
                      Fixed Trip Rate
                    </span>
                    <h2 className="text-xl md:text-2xl font-serif text-text-main">
                      THB ↔ INR Converter
                    </h2>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-bg border border-border-main text-xs font-mono font-bold text-accent">
                    1 THB = ₹{THB_TO_INR_RATE}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="thb-amount-input"
                      className="text-xs font-ui font-bold uppercase tracking-wider text-text-dim block"
                    >
                      Thai Baht (THB)
                    </label>
                    <input
                      id="thb-amount-input"
                      type="number"
                      min="0"
                      step="any"
                      value={thbInput}
                      onChange={(e) => handleThbChange(e.target.value)}
                      placeholder="Enter THB amount"
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-border-main text-text-main font-mono text-base font-bold focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="flex items-center justify-center text-accent">
                    <ArrowLeftRight size={18} />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inr-amount-input"
                      className="text-xs font-ui font-bold uppercase tracking-wider text-text-dim block"
                    >
                      Indian Rupee (INR)
                    </label>
                    <input
                      id="inr-amount-input"
                      type="number"
                      min="0"
                      step="any"
                      value={inrInput}
                      onChange={(e) => handleInrChange(e.target.value)}
                      placeholder="Enter INR amount"
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-border-main text-text-main font-mono text-base font-bold focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-text-dim font-ui font-bold block">
                    Quick Trip Presets (THB)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CONVERTER_PRESETS_THB.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleThbChange(String(amt))}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-colors cursor-pointer ${
                          Number(thbInput) === amt
                            ? "bg-accent text-black border-accent"
                            : "bg-bg border-border-main text-text-main hover:border-accent"
                        }`}
                      >
                        {amt.toLocaleString("en-IN")} THB (₹{thbToInr(amt).toLocaleString("en-IN")})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FULL BLOG ITINERARY LINK */}
          <DestinationBlogLinkCard
            blogPostId="phuket-expedition-guide"
            destinationLabel="Thailand Travel Guides"
            onOpenBlog={onOpenBlog}
          />

          {/* CUSTOM ITINERARY PLANNER PROMO */}
          <TripUtilityBar
            tripId="thailand-dec-2026"
            tripTitle="Thailand (Dec 2026)"
            currency={{
              code: "THB",
              symbol: "฿",
              label: "Thai Baht",
              rateToInr: 2.78,
              defaultForeignAmount: 1000,
              note: "1 THB = ₹2.78 INR (expedition rate)",
            }}
          />
          <TripCopyBanner destination="Thailand (Dec 2026)" />

          {/* Expedition Footer & Sharing Bar */}
          <div className="mt-16 pt-8 border-t border-border-main flex flex-col sm:flex-row justify-between items-center gap-6">
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[44px] inline-flex items-center gap-2 border border-border-main hover:border-accent hover:text-accent px-6 py-3 rounded-md text-xs font-bold font-ui uppercase tracking-widest text-text-main transition-all cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to Journeys
            </button>
            <SocialShareButtons title="Thailand Expedition Dec 2026 — Lens & Latitude" />
          </div>
        </div>
      </div>
    );
  }
);

ThailandDec2026ExpeditionView.displayName = "ThailandDec2026ExpeditionView";
