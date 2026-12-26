import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Building, 
  Compass, 
  Receipt, 
  Plane,
  Waves,
  Sparkles,
  UtensilsCrossed,
  Ship,
  Coffee,
  Ticket,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { TripUtilityBar } from "./TripUtilityBar";
import { DestinationBlogLinkCard } from "./DestinationBlogLinkCard";
import { formatInlineText, renderFormattedPointers } from "../utils/formatText";

interface PhaseItinerary {
  dayNumber: number;
  dateStr: string;
  title: string;
  location: string;
  stay: string;
  stayUrl?: string;
  stayStatus: string;
  narrative: string;
  tags: string[];
  icon: React.ComponentType<any>;
}

interface BudgetLedgerItem {
  category: string;
  cost: string;
  detail: string;
  isBooked?: boolean;
  icon: React.ComponentType<any>;
}

const ITINERARY_DATA: PhaseItinerary[] = [
  {
    dayNumber: 0,
    dateStr: "JUL 17 (NIGHT)",
    title: "Delhi Departure to Saigon",
    location: "Delhi IGI Terminal 3 ➔ Flight to SGN",
    stay: "In-Flight Transit",
    stayStatus: "Flight Confirmed",
    narrative: "Reach IGI Airport Terminal 3 by 9:00 PM on July 17 after securing your [Vietnam National E-Visa](https://evisa.gov.vn/) and checking flights via [Skyscanner](https://www.skyscanner.co.in/). 12:05 AM (Jul 18) flight departs Delhi (DEL) to Ho Chi Minh City (SGN) for an early morning arrival in Southern Vietnam.",
    tags: ["DEL Terminal 3", "12:05 AM Flight", "Delhi to Saigon"],
    icon: Plane
  },
  {
    dayNumber: 1,
    dateStr: "JUL 18",
    title: "Ho Chi Minh City (Saigon) Arrival",
    location: "Ho Chi Minh City (District 1)",
    stay: "Bay View Hotel, District 1",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Bay+View+Hotel+District+1+Ho+Chi+Minh+City",
    stayStatus: "₹4,500",
    narrative: "Land at Tan Son Nhat Airport (SGN), take a [Grab](https://www.grab.com/) cab to [Bay View Hotel District 1](https://www.google.com/maps/search/?api=1&query=Bay+View+Hotel+District+1+Ho+Chi+Minh+City) to drop off bags. Spend the afternoon visiting local cafes, central malls, and historical hubs like [War Remnants Museum](https://www.google.com/maps/search/?api=1&query=War+Remnants+Museum+Ho+Chi+Minh+City) or [Independence Palace](https://www.google.com/maps/search/?api=1&query=Independence+Palace+Ho+Chi+Minh+City). In the evening, explore [Ben Thanh Night Market](https://www.google.com/maps/search/?api=1&query=Ben+Thanh+Market+Ho+Chi+Minh+City) and enjoy dinner at [Oasis Cafe](https://www.google.com/maps/search/?api=1&query=Oasis+Cafe+Ho+Chi+Minh+City).",
    tags: ["SGN Airport Grab", "District 1", "War Remnants Museum", "Ben Thanh Market", "Oasis Cafe", "City Tour Bus (₹600)"],
    icon: MapPin
  },
  {
    dayNumber: 2,
    dateStr: "JUL 19",
    title: "Saigon ➔ Hanoi Transit & Old Quarter",
    location: "Ho Chi Minh City ➔ Hanoi Old Quarter",
    stay: "Hanoi Sail Hotel",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Hanoi+Sail+Hotel+Old+Quarter+Hanoi",
    stayStatus: "₹2,800",
    narrative: "Catch a 4:00 AM early domestic flight ([Skyscanner](https://www.skyscanner.co.in/)) to Hanoi (HAN). Book a [Grab](https://www.grab.com/) to [Hanoi Sail Hotel](https://www.google.com/maps/search/?api=1&query=Hanoi+Sail+Hotel+Old+Quarter+Hanoi) in the heart of the Old Quarter. Take a short rest, then stroll around [Hoan Kiem Lake](https://www.google.com/maps/search/?api=1&query=Hoan+Kiem+Lake+Hanoi) and visit [Ngoc Son Temple](https://www.google.com/maps/search/?api=1&query=Ngoc+Son+Temple+Hanoi). Enjoy traditional Bun Cha for dinner and explore the lively Hanoi Weekend Night Market.",
    tags: ["4 AM Flight to HAN", "Old Quarter", "Hoan Kiem Lake", "Bun Cha Dinner", "Hanoi Night Market"],
    icon: Plane
  },
  {
    dayNumber: 3,
    dateStr: "JUL 20",
    title: "Hanoi Cultural Immersion & Train Street",
    location: "Hanoi Capital Region",
    stay: "Hanoi Sail Hotel",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Hanoi+Sail+Hotel+Old+Quarter+Hanoi",
    stayStatus: "₹2,800",
    narrative: "Start the morning at the historical [Temple of Literature](https://www.google.com/maps/search/?api=1&query=Temple+of+Literature+Hanoi), followed by coffee and crispy baguettes at the famous [Banh Mi 25](https://www.google.com/maps/search/?api=1&query=Banh+Mi+25+Hanoi). Finalize booking for the Ha Long Bay cruise. In the evening, experience [Hanoi Train Street](https://www.google.com/maps/search/?api=1&query=Hanoi+Train+Street) coffee, attend the Mega Grand World show, and conclude with an authentic Indian dinner at [Maazi Indian Restaurant](https://www.google.com/maps/search/?api=1&query=Maazi+Indian+Restaurant+Old+Quarter+Hanoi).",
    tags: ["Temple of Literature", "Banh Mi 25", "Train Street Coffee", "Mega Grand World", "Maazi Indian Dinner"],
    icon: Coffee
  },
  {
    dayNumber: 4,
    dateStr: "JUL 21",
    title: "Ha Long Bay Overnight Cruise",
    location: "Hanoi ➔ Ha Long Bay (Lan Ha / Bai Tu Long)",
    stay: "Aurora Cruise Ship (Overnight)",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Ha+Long+Bay+Overnight+Cruise",
    stayStatus: "Included in Cruise Package",
    narrative: "8:00 AM hotel pickup for limousine bus to Ha Long Bay. Board the [Aurora Cruise Ship](https://www.google.com/maps/search/?api=1&query=Ha+Long+Bay+Overnight+Cruise) at noon. Spend the afternoon kayaking through limestone karst arches, swimming in turquoise waters, and exploring hidden rock caverns. Enjoy a sunset party and gourmet seafood dinner on the open deck under the stars.",
    tags: ["Aurora Cruise Ship", "Limousine Pickup", "Karst Kayaking", "Cave Exploration", "Deck Sunset Party"],
    icon: Ship
  },
  {
    dayNumber: 5,
    dateStr: "JUL 22",
    title: "Ha Long Bay Shore Stay & Poem Mountain Hike",
    location: "Ha Long Bay ➔ Bai Chay Beach",
    stay: "Muong Thanh Grand Bai Chay",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Muong+Thanh+Grand+Bai+Chay+Ha+Long",
    stayStatus: "₹3,400",
    narrative: "Wake up for sunrise Tai Chi and breakfast on the cruise deck. Disembark at 11:30 AM and check into [Muong Thanh Grand Bai Chay](https://www.google.com/maps/search/?api=1&query=Muong+Thanh+Grand+Bai+Chay+Ha+Long) hotel. Hike [Bai Tho Mountain (Poem Mountain)](https://www.google.com/maps/search/?api=1&query=Bai+Tho+Mountain+Ha+Long) for an incredible high-angle view over Ha Long Bay. Spend the evening exploring Bai Chay Beach and dinner at [Vannakam Indian Food](https://www.google.com/maps/search/?api=1&query=Vannakam+Indian+Food+Ha+Long).",
    tags: ["Sunrise Tai Chi", "Disembark 11:30 AM", "Bai Tho Mountain Hike", "Bai Chay Beach", "Vannakam Indian Food"],
    icon: Waves
  },
  {
    dayNumber: 6,
    dateStr: "JUL 23",
    title: "Ha Long Bay ➔ Ninh Binh Lotus Ponds",
    location: "Ha Long ➔ Ninh Binh (Tam Coc)",
    stay: "Tam Coc Marine Villa",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh",
    stayStatus: "₹3,000",
    narrative: "Board a 9:00 AM Limousine Bus from Ha Long to Ninh Binh (~3.5 hrs transit). Check into [Tam Coc Marine Villa](https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh) homestay. Rent a bicycle to ride through local village paths and admire the massive lotus ponds in peak July bloom. Conclude the day with a relaxed dinner at [Saffron Indian Restaurant](https://www.google.com/maps/search/?api=1&query=Saffron+Indian+Restaurant+Tam+Coc+Ninh+Binh).",
    tags: ["Limousine Bus (~3.5 hrs)", "Tam Coc Marine Villa", "Bicycle Rental", "Peak Lotus Bloom", "Saffron Indian Restaurant"],
    icon: Compass
  },
  {
    dayNumber: 7,
    dateStr: "JUL 24",
    title: "Ninh Binh: Trang An Grottoes & Mua Cave Peak",
    location: "Ninh Binh (Hang Mua & Trang An)",
    stay: "Tam Coc Marine Villa",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh",
    stayStatus: "₹3,000",
    narrative: "Begin early at [Mua Cave (Hang Mua)](https://www.google.com/maps/search/?api=1&query=Mua+Cave+Ninh+Binh), climbing 500 stone steps to reach the legendary 'Lying Dragon' peak viewpoint over Tam Coc. In the afternoon, take a sampan boat tour through the UNESCO World Heritage [Trang An Grottoes](https://www.google.com/maps/search/?api=1&query=Trang+An+Grottoes+Ninh+Binh) and cycle around Hoa Lu Ancient City before returning to [Tam Coc Marine Villa](https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh). Enjoy dinner at [Saffron Indian Restaurant](https://www.google.com/maps/search/?api=1&query=Saffron+Indian+Restaurant+Tam+Coc+Ninh+Binh).",
    tags: ["Mua Cave 500 Steps", "Lying Dragon Peak", "Trang An Boat Tour", "Hoa Lu Ancient City", "Saffron Indian"],
    icon: Sparkles
  },
  {
    dayNumber: 8,
    dateStr: "JUL 25",
    title: "Ninh Binh ➔ Hanoi Airport ➔ Delhi Return",
    location: "Ninh Binh ➔ HAN Airport ➔ Delhi IGI",
    stay: "Radisson Blu, IGI Delhi (Transit)",
    stayUrl: "https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Plaza+Delhi+Airport",
    stayStatus: "₹8,000",
    narrative: "Enjoy a relaxed morning in Ninh Binh. At 12:00 PM, take a Limousine Bus directly to [Noi Bai International Airport (HAN)](https://www.google.com/maps/search/?api=1&query=Noi+Bai+International+Airport+Hanoi). Board the 7:40 PM flight back to Delhi ([Skyscanner](https://www.skyscanner.co.in/)). Land at IGI Airport late night and check into [Radisson Blu Plaza Delhi Airport](https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Plaza+Delhi+Airport) for a comfortable transit recovery.",
    tags: ["12 PM Limousine Bus", "7:40 PM HAN Flight", "Delhi Arrival", "Radisson Blu IGI"],
    icon: Plane
  }
];

const BUDGET_LEDGER: BudgetLedgerItem[] = [
  { category: "International & Domestic Flights", cost: "₹33,500", detail: "DEL ↔ SGN/HAN & SGN-HAN Connection via [Skyscanner](https://www.skyscanner.co.in/) (2 Persons)", icon: Plane },
  { category: "Ha Long Bay Aurora Cruise", cost: "₹24,000", detail: "Overnight Luxury Cruise, Kayaking, Cave Tour & All Meals (2 Persons)", icon: Ship },
  { category: "Hotels & Stays (7 Nights)", cost: "₹27,500", detail: "[Bay View](https://www.google.com/maps/search/?api=1&query=Bay+View+Hotel+District+1+Ho+Chi+Minh+City) (₹4.5k), [Hanoi Sail](https://www.google.com/maps/search/?api=1&query=Hanoi+Sail+Hotel+Old+Quarter+Hanoi) (₹5.6k), [Muong Thanh](https://www.google.com/maps/search/?api=1&query=Muong+Thanh+Grand+Bai+Chay+Ha+Long) (₹3.4k), [Tam Coc Marine Villa](https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh) (₹6k) & [Radisson Blu](https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Plaza+Delhi+Airport) (₹8k)", icon: Building },
  { category: "Food & Dining", cost: "₹20,000", detail: "[Banh Mi 25](https://www.google.com/maps/search/?api=1&query=Banh+Mi+25+Hanoi), [Maazi](https://www.google.com/maps/search/?api=1&query=Maazi+Indian+Restaurant+Old+Quarter+Hanoi), Vannakam, [Saffron](https://www.google.com/maps/search/?api=1&query=Saffron+Indian+Restaurant+Tam+Coc+Ninh+Binh), [Oasis Cafe](https://www.google.com/maps/search/?api=1&query=Oasis+Cafe+Ho+Chi+Minh+City) & Street Food (2 Persons)", icon: UtensilsCrossed },
  { category: "Internal Transport", cost: "₹10,000", detail: "[Grab](https://www.grab.com/) cabs, Hanoi/Ha Long/Ninh Binh Limousine Buses & City Tour Buses (2 Persons)", icon: Compass },
  { category: "Activities & Boat Entry", cost: "₹20,000", detail: "Trang An Boat Tour, Hang Mua Entry, City Tour Bus tickets (2 Persons)", icon: Ticket },
  { category: "Shopping & Souvenirs", cost: "₹10,000", detail: "Local night markets, traditional crafts, silk & coffee beans (2 Persons)", icon: Coffee },
  { category: "Visa & Travel Insurance", cost: "₹5,000", detail: "Official [Vietnam E-Visa](https://evisa.gov.vn/) approval (₹2,500 x 2 Persons) • Compare plans via [Policybazaar](https://www.policybazaar.com/travel-insurance/)", icon: Receipt },
];

const STAYS_BREAKDOWN = [
  { date: "Jul 18", hotel: "Bay View Hotel (District 1, Saigon)", url: "https://www.google.com/maps/search/?api=1&query=Bay+View+Hotel+District+1+Ho+Chi+Minh+City", cost: "₹4,500", status: "Confirmed" },
  { date: "Jul 19", hotel: "Hanoi Sail (Old Quarter, Hanoi)", url: "https://www.google.com/maps/search/?api=1&query=Hanoi+Sail+Hotel+Old+Quarter+Hanoi", cost: "₹2,800", status: "Confirmed" },
  { date: "Jul 20", hotel: "Hanoi Sail (Old Quarter, Hanoi)", url: "https://www.google.com/maps/search/?api=1&query=Hanoi+Sail+Hotel+Old+Quarter+Hanoi", cost: "₹2,800", status: "Confirmed" },
  { date: "Jul 21", hotel: "Aurora Cruise Ship (Ha Long Bay)", url: "https://www.google.com/maps/search/?api=1&query=Ha+Long+Bay+Overnight+Cruise", cost: "Included in Cruise", status: "Confirmed" },
  { date: "Jul 22", hotel: "Muong Thanh Grand Bai Chay (Ha Long)", url: "https://www.google.com/maps/search/?api=1&query=Muong+Thanh+Grand+Bai+Chay+Ha+Long", cost: "₹3,400", status: "Confirmed" },
  { date: "Jul 23", hotel: "Tam Coc Marine Villa (Ninh Binh)", url: "https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh", cost: "₹3,000", status: "Confirmed" },
  { date: "Jul 24", hotel: "Tam Coc Marine Villa (Ninh Binh)", url: "https://www.google.com/maps/search/?api=1&query=Tam+Coc+Marine+Villa+Ninh+Binh", cost: "₹3,000", status: "Confirmed" },
  { date: "Jul 25", hotel: "Radisson Blu (IGI Airport Delhi)", url: "https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Plaza+Delhi+Airport", cost: "₹8,000", status: "Confirmed" },
];

const DINING_HIGHLIGHTS = [
  { 
    name: "Banh Mi 25", 
    location: "Hanoi Old Quarter", 
    desc: "World-famous banh mi and iced coconut coffee and iced matcha.",
    url: "https://www.google.com/maps/search/?api=1&query=Banh+Mi+25+Hanoi"
  },
  { 
    name: "Maazi Indian Restaurant", 
    location: "Hanoi", 
    desc: "Authentic North Indian curries, garlic naans, and rich thalis.",
    url: "https://www.google.com/maps/search/?api=1&query=Maazi+Indian+Restaurant+Old+Quarter+Hanoi"
  },
  { 
    name: "Vannakam Indian Food", 
    location: "Ha Long Beach", 
    desc: "Coastal South Indian flavors, dosas, and curries by Bai Chay.",
    url: "https://www.google.com/maps/search/?api=1&query=Vannakam+Indian+Food+Ha+Long"
  },
  { 
    name: "Saffron Indian Restaurant", 
    location: "Ninh Binh (Tam Coc)", 
    desc: "Warm hospitality and flavorful Indian dining near lotus ponds.",
    url: "https://www.google.com/maps/search/?api=1&query=Saffron+Indian+Restaurant+Tam+Coc+Ninh+Binh"
  },
  { 
    name: "Oasis Cafe", 
    location: "Saigon", 
    desc: "Lush tropical ambiance for evening coffee and romantic dinners.",
    url: "https://www.google.com/maps/search/?api=1&query=Oasis+Cafe+Ho+Chi+Minh+City"
  },
  { 
    name: "7-Eleven Convenience", 
    location: "Nationwide", 
    desc: "Daily quick stops for iced milk coffee, green teas, and quick snacks.",
    url: "https://www.google.com/maps/search/?api=1&query=7-Eleven+Ho+Chi+Minh+City"
  }
];

interface VietnamExpeditionViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

/**
 * VietnamExpeditionView Component:
 * Displays the complete July 17 - 26, 2026 Vietnam Expedition itinerary, budget, hotel bookings,
 * dining highlights, and interactive day-by-day journey timeline.
 */
export const VietnamExpeditionView = memo(({ onBackToHome, onOpenBlog }: VietnamExpeditionViewProps) => {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(1);

  const activeDay = useMemo(() => ITINERARY_DATA[activeDayIdx], [activeDayIdx]);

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
          
          <SocialShareButtons title="Vietnam Expedition 2026 — Lens & Latitude" variant="minimal" />
        </motion.div>

        {/* Hero Banner Section */}
        <div className="relative rounded-3xl overflow-hidden mb-16 aspect-[16/9] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark">
          <img 
            src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2000&fm=webp" 
            width={2000}
            height={900}
            alt="Towering limestone karsts rising over the emerald waters of northern Vietnam" 
            title="Ha Long Bay & Ninh Binh Limestone Karsts — Vietnam 9-Day Expedition"
            className="w-full h-full object-cover brightness-[0.75]"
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
                July 17 – 26, 2026 • 9 Days
              </span>
              <div className="h-[1px] w-8 bg-amber-400/60" />
            </div>

            <h1 className="text-4xl md:text-7xl font-bold font-serif text-white tracking-tight leading-none mb-4">
              Vietnam <br /> <span className="text-amber-200 font-normal italic">Expedition 2026</span>
            </h1>

            <p className="text-white/90 text-base md:text-lg font-light max-w-4xl leading-relaxed mb-6">
              Delhi ➔ Ho Chi Minh City ➔ Hanoi ➔ Ha Long Bay ➔ Ninh Binh ➔ Delhi. Exploring limestone karsts, lotus blooms, night markets, and heritage bays.
            </p>

            <div className="flex flex-wrap gap-8 border-t border-white/15 pt-5 w-fit">
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Estimated Budget (2 Persons)</span>
                <span className="text-lg md:text-2xl font-bold text-white font-mono">~₹ 1,50,000 <span className="text-xs text-amber-300 font-sans font-normal">(~₹75k/person)</span></span>
              </div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Group &amp; Regions</span>
                <span className="text-xs md:text-sm text-white font-semibold font-ui">2 Pax • Saigon • Hanoi • Ha Long • Ninh Binh</span>
              </div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Flights &amp; Hotels</span>
                <span className="text-xs md:text-sm text-amber-300 font-semibold font-ui">Confirmed Itinerary</span>
              </div>
            </div>
          </div>
        </div>

        {/* Route Banner */}
        <div className="bg-card-bg border border-border-main rounded-2xl p-6 mb-16 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Compass className="text-accent shrink-0" size={24} />
            <div>
              <h2 className="text-xs uppercase tracking-widest font-bold text-accent font-ui">Master Expedition Route</h2>
              <p className="text-sm md:text-base text-text-main font-serif mt-1">
                DEL ✈ SGN ✈ HAN 🚌 Ha Long Bay 🚐 Ninh Binh 🚌 HAN ✈ DEL
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-bg border border-border-main px-4 py-2 rounded-full text-accent text-xs font-mono font-bold">
            <Calendar size={14} />
            <span>Jul 17 – 26, 2026</span>
          </div>
        </div>

        {/* Day-by-Day Interactive Section */}
        <section className="mb-20 destination-itinerary-section">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
                Journey Timeline
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-text-main">Day-by-Day Breakdown</h2>
            </div>
            
            {/* Quick Step Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveDayIdx(prev => Math.max(0, prev - 1))}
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
                onClick={() => setActiveDayIdx(prev => Math.min(ITINERARY_DATA.length - 1, prev + 1))}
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

          {/* Days selector tabs */}
          <div className="relative mb-8">
            <div className="flex gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar snap-x snap-mandatory scroll-smooth touch-pan-x">
              {ITINERARY_DATA.map((item, idx) => (
                <button
                  type="button"
                  key={item.dayNumber}
                  onClick={() => setActiveDayIdx(idx)}
                  className={`px-4 py-3 rounded-xl border text-xs font-bold font-ui shrink-0 snap-start transition-all flex flex-col items-start gap-1 cursor-pointer min-w-[110px] sm:min-w-[125px] ${
                    activeDayIdx === idx
                      ? "bg-accent text-black border-accent shadow-lg scale-[1.02]"
                      : "bg-card-bg text-text-dim border-border-main hover:border-accent/50 hover:text-text-main"
                  }`}
                >
                  <span className={`text-[9px] uppercase tracking-wider font-mono ${activeDayIdx === idx ? "text-black/80 font-extrabold" : "text-text-dim"}`}>
                    {item.dateStr}
                  </span>
                  <span className="text-sm font-extrabold">
                    {item.dayNumber === 0 ? "Departure" : `Day ${item.dayNumber}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Day Card */}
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
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-text-main font-bold">{activeDay.title}</h3>
                </div>

                <div className="bg-bg border border-border-main p-3.5 sm:p-4 rounded-xl w-full sm:w-auto text-left sm:text-right shrink-0">
                  <span className="text-[9px] text-text-dim uppercase tracking-widest block font-ui font-semibold">Accommodation</span>
                  <p className="text-xs font-bold text-text-main font-serif mt-0.5">
                    {activeDay.stayUrl ? (
                      <a
                        href={activeDay.stayUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-accent hover:underline"
                      >
                        {activeDay.stay}
                        <ExternalLink size={11} className="text-accent shrink-0" />
                      </a>
                    ) : (
                      activeDay.stay
                    )}
                  </p>
                  <span className="text-[10px] text-accent font-mono font-semibold block mt-1">{activeDay.stayStatus}</span>
                </div>
              </div>

              <p className="text-text-main text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 font-sans">
                {formatInlineText(activeDay.narrative)}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border-main">
                {activeDay.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-mono bg-bg border border-border-main text-text-main px-3 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Accommodations & Stays Breakdown Grid */}
        <section className="mb-20">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
                Accommodation Ledger (7 Nights)
              </span>
              <h2 className="text-2xl md:text-4xl font-serif text-text-main">Confirmed Hotel Stays</h2>
            </div>
            
            <div className="bg-card-bg border border-border-main rounded-2xl px-6 py-3 flex items-center gap-4 w-fit">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-accent font-bold font-ui block">Total Accommodation Cost</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-text-main">₹27,500 <span className="text-xs text-text-dim font-sans font-normal">(7 Nights)</span></span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {STAYS_BREAKDOWN.map((stay, idx) => (
              <div key={idx} className="bg-card-bg border border-border-main rounded-2xl p-5 hover:border-accent/50 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-accent">{stay.date}</span>
                  <span className="text-[10px] font-mono text-emerald-500 bg-bg px-2 py-0.5 rounded border border-border-main font-semibold">{stay.status}</span>
                </div>
                <h4 className="text-sm font-serif font-semibold text-text-main mb-2 leading-snug">
                  <a
                    href={stay.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent hover:underline"
                  >
                    {stay.hotel}
                    <ExternalLink size={12} className="text-accent shrink-0" />
                  </a>
                </h4>
                <p className="text-xs text-accent font-mono font-bold">{stay.cost}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dining & Cafes Highlights */}
        <section className="mb-20">
          <div className="mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
              Gastronomy &amp; Coffee Trails
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-text-main">Cafes &amp; Culinary Highlights</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DINING_HIGHLIGHTS.map((item, idx) => (
              <div key={idx} className="bg-card-bg border border-border-main rounded-2xl p-6 relative overflow-hidden group hover:border-accent/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-bg border border-border-main flex items-center justify-center text-accent flex-shrink-0">
                      <UtensilsCrossed size={18} />
                    </div>
                    <div>
                      <h4 className="text-base font-serif font-bold text-text-main group-hover:text-accent transition-colors">
                        <a 
                          href={item.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          title={`${item.name} — ${item.location}`}
                          className="inline-flex items-center gap-1.5 hover:underline"
                        >
                          {item.name} <ExternalLink size={13} className="text-accent flex-shrink-0" />
                        </a>
                      </h4>
                      <span className="text-[10px] uppercase tracking-wider text-accent font-mono font-semibold">{item.location}</span>
                    </div>
                  </div>
                  <p className="text-sm text-text-dim leading-relaxed font-sans mb-3">{item.desc}</p>
                </div>
                <div className="pt-3 border-t border-border-main flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-text-dim font-ui">Location / Page</span>
                  <a 
                    href={item.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title={`Explore ${item.name} in ${item.location}`}
                    className="text-[11px] text-accent font-semibold font-ui inline-flex items-center gap-1 hover:underline"
                  >
                    Explore {item.name} <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Total Estimated Budget Table */}
        <section className="mb-12">
          <div className="mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold font-ui block mb-2">
              Financial Breakdown (2 Persons)
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-text-main">Estimated Budget Ledger (~₹1,50,000 Total for 2 Persons)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUDGET_LEDGER.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="bg-card-bg border border-border-main rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-bg border border-border-main flex items-center justify-center text-accent">
                        <IconComp size={20} />
                      </div>
                    </div>
                    <h4 className="text-base font-serif font-bold text-text-main mb-1">{item.category}</h4>
                    <div className="text-sm text-text-dim leading-relaxed mb-4 min-w-0 break-words">
                      {renderFormattedPointers(item.detail, { listClassName: "space-y-1.5" })}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-border-main flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-text-dim font-ui">Allocation</span>
                    <span className="text-base font-bold font-mono text-accent">{item.cost}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FULL BLOG ITINERARY LINK */}
        <DestinationBlogLinkCard 
          blogPostId="vietnam-secrets-2025"
          destinationLabel="Vietnam Expedition"
          onOpenBlog={onOpenBlog}
        />

        {/* CUSTOM ITINERARY PLANNER PROMO */}
        <TripUtilityBar
          tripId="vietnam-2026"
          tripTitle="Vietnam (July 2026)"
          currency={{
            code: "VND",
            symbol: "₫",
            label: "Vietnamese Dong",
            rateToInr: 0.00335,
            defaultForeignAmount: 500000,
            note: "1,000 VND ≈ ₹3.35 INR",
          }}
        />
        <TripCopyBanner destination="Vietnam" />

        {/* Expedition Footer & Sharing Bar */}
        <div className="mt-16 pt-8 border-t border-border-main flex flex-col sm:flex-row justify-between items-center gap-6">
          <button 
            type="button"
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 border border-border-main hover:border-accent hover:text-accent px-6 py-3 rounded-md text-xs font-bold font-ui uppercase tracking-widest text-text-main transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Journeys
          </button>
          <SocialShareButtons title="Vietnam Expedition 2026 — Lens & Latitude" />
        </div>

      </div>
    </div>
  );
});

VietnamExpeditionView.displayName = "VietnamExpeditionView";
