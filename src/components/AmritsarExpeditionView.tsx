import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Info, 
  Plus, 
  Building, 
  Train, 
  Receipt, 
  Sun,
  Coffee,
  Moon,
  UtensilsCrossed,
  Instagram,
  Youtube,
  Compass,
  Milestone,
  ExternalLink
} from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { TripUtilityBar } from "./TripUtilityBar";
import { DestinationBlogLinkCard } from "./DestinationBlogLinkCard";
import { formatInlineText } from "../utils/formatText";

interface DayItinerary {
  day: number;
  date: string;
  city: string;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
}

interface DirectoryHotel {
  name: string;
  url: string;
  location: string;
  feature: string;
}

interface DirectoryStop {
  name: string;
  url: string;
  location: string;
  cuisine: string;
}

interface LedgerCategory {
  category: string;
  cost: string;
  detail: string;
  icon: React.ComponentType<any>;
}

interface LogEntry {
  item: string;
  cost: string;
  sub: string;
}

const ITINERARY_DATA: DayItinerary[] = [
  { 
    day: 0, 
    date: "Day 0: Overnight Transit", 
    city: "Delhi to Amritsar", 
    theme: "Night Train", 
    morning: "Standard prep and packing in Delhi. Ensuring travel documents and bookings are ready.", 
    afternoon: "Rest at home, charge devices, and organize luggage for the rapid-packed expedition.", 
    evening: "10:00 PM Board overnight express train ([IRCTC](https://www.irctc.co.in/) 3AC/Sleeper) from Delhi to Amritsar. Save overnight hotel expenses!" 
  },
  { 
    day: 1, 
    date: "Day 1: Arrival & Transition", 
    city: "Amritsar Hub", 
    theme: "Acclimatization & Scooty Trail", 
    morning: "Morning arrival at Amritsar Junction. Cab to [Ramada by Wyndham Amritsar](https://www.google.com/maps/search/?api=1&query=Ramada+by+Wyndham+Amritsar) and early check-in (twin-sharing).", 
    afternoon: "Rest at hotel, refresh, and recover from the overnight train journey.", 
    evening: "05:00 PM Pick up the rental scooty (₹600/day, 2-day hire). Head out for a legendary peda lassi at [Ahuja Milk Bhandar](https://www.google.com/maps/search/?api=1&query=Ahuja+Milk+Bhandar+Amritsar), followed by slow-cooked Punjabi dinner at [Bharawan Da Dhaba](https://www.google.com/maps/search/?api=1&query=Bharawan+Da+Dhaba+Amritsar)." 
  },
  { 
    day: 2, 
    date: "Day 2: Sacred Parikrama", 
    city: "The Golden Temple Walk", 
    theme: "Divine Immersion & Heritage", 
    morning: "05:30 AM Early morning parikrama and holy prayers at the [Golden Temple (Sri Harmandir Sahib)](https://www.google.com/maps/search/?api=1&query=Golden+Temple+Amritsar). Authentic Amritsari Kulcha breakfast at [Bhai Kulwant Singh Kulchawale](https://www.google.com/maps/search/?api=1&query=Bhai+Kulwant+Singh+Kulchawale+Amritsar).", 
    afternoon: "Midday walking tour of [Jallianwala Bagh](https://www.google.com/maps/search/?api=1&query=Jallianwala+Bagh+Amritsar) (historic memorial park). Cool off with heavy malai lassi at [Gianni Zail Singh Lassi](https://www.google.com/maps/search/?api=1&query=Gianni+Zail+Singh+Lassi+Amritsar).", 
    evening: "Witness the breathtaking Night Illumination at the [Golden Temple](https://www.google.com/maps/search/?api=1&query=Golden+Temple+Amritsar). Partake in the spiritual community Langar experience for dinner." 
  },
  { 
    day: 3, 
    date: "Day 3: Border Beat Run", 
    city: "Attari-Wagah Border Run", 
    theme: "Patriotic Resonance & Bazars", 
    morning: "Explore local markets of Katra Jaimal Singh for authentic Phulkari work and souvenirs. Brunch at [Kulcha Land](https://www.google.com/maps/search/?api=1&query=Kulcha+Land+Amritsar) or Ram Kulcha.", 
    afternoon: "03:00 PM EXACT: Ride the rental scooty to the [Attari-Wagah Border](https://www.google.com/maps/search/?api=1&query=Attari+Wagah+Border+Amritsar) to beat the traffic, arriving by 05:00 PM to secure prime seats.", 
    evening: "Witness the high-octane Beating Retreat Ceremony at the border. Ride back to the city at night for a second peaceful illumination viewing at the Golden Temple, return scooty keys, and dine at [Kesar Da Dhaba](https://www.google.com/maps/search/?api=1&query=Kesar+Da+Dhaba+Amritsar)." 
  },
  { 
    day: 4, 
    date: "Day 4: Gobindgarh Fort", 
    city: "Amritsar to Delhi", 
    theme: "Historic Citadels & Sleeper Bus", 
    morning: "Relaxed breakfast. Pack bags and check out of the hotel by 12:00 PM (Midday).", 
    afternoon: "Spend the afternoon exploring [Gobindgarh Fort](https://www.google.com/maps/search/?api=1&query=Gobindgarh+Fort+Amritsar), experiencing the regional light, sound, and historical show.", 
    evening: "Dinner near the station. 09:30 PM Board the overnight Volvo AC Sleeper bus ([RedBus](https://www.redbus.in/)) back to Delhi, concluding the high-efficiency loop." 
  }
];

const DIRECTORY_DATA = {
  hotels: [
    { name: "Ramada by Wyndham Amritsar", url: "https://www.google.com/maps/search/?api=1&query=Ramada+by+Wyndham+Amritsar", location: "Near Golden Temple / Town Hall", feature: "Premium Comfort, Rooftop Pool (₹3,000/night for 2 people)" },
    { name: "Hotel Heritage Inn", url: "https://www.google.com/maps/search/?api=1&query=Hotel+Heritage+Inn+Amritsar", location: "Near Golden Temple", feature: "Walking Distance, Heritage Vibe" }
  ] as DirectoryHotel[],
  stops: [
    { name: "Kesar Da Dhaba", url: "https://www.google.com/maps/search/?api=1&query=Kesar+Da+Dhaba+Amritsar", location: "Chowk Passian", cuisine: "Legendary slow-cooked dal makhani in pure ghee" },
    { name: "Bharawan Da Dhaba", url: "https://www.google.com/maps/search/?api=1&query=Bharawan+Da+Dhaba+Amritsar", location: "Town Hall", cuisine: "Traditional Punjabi thalis & soft paneer" },
    { name: "Gianni Zail Singh Lassi", url: "https://www.google.com/maps/search/?api=1&query=Gianni+Zail+Singh+Lassi+Amritsar", location: "Patel Chowk", cuisine: "Malai/peda heavy lassi in tall brass glasses" },
    { name: "Ahuja Milk Bhandar", url: "https://www.google.com/maps/search/?api=1&query=Ahuja+Milk+Bhandar+Amritsar", location: "Dhab Khatikan", cuisine: "Famous peda lassi and thick kulfi" },
    { name: "Bhai Kulwant Singh Kulchawale", url: "https://www.google.com/maps/search/?api=1&query=Bhai+Kulwant+Singh+Kulchawale+Amritsar", location: "Golden Temple Outer", cuisine: "Wood-fired Amritsari Kulchas with spicy chole" },
    { name: "Kulcha Land", url: "https://www.google.com/maps/search/?api=1&query=Kulcha+Land+Amritsar", location: "Ranjit Avenue", cuisine: "Crisp multi-layered butter-loaded kulchas" }
  ] as DirectoryStop[]
};

const LEDGER_CATEGORIES: LedgerCategory[] = [
  { category: "Transits (Train & Bus)", cost: "₹3,300", detail: "Overnight [IRCTC 3AC Train](https://www.irctc.co.in/) + Return Volvo Bus ([RedBus](https://www.redbus.in/))", icon: Train },
  { category: "Accommodations", cost: "₹4,500", detail: "3 Nights at [Ramada by Wyndham Amritsar](https://www.google.com/maps/search/?api=1&query=Ramada+by+Wyndham+Amritsar) (twin-sharing split)", icon: Building },
  { category: "Local Transport & Fuel", cost: "₹1,200", detail: "2 Days scooty hire (₹600/day split) + fuel", icon: Compass },
  { category: "Food Trails & Activities", cost: "₹6,000", detail: "[Kesar Da Dhaba](https://www.google.com/maps/search/?api=1&query=Kesar+Da+Dhaba+Amritsar), Kulchas, Lassis, Fort entrance & Phulkari shopping", icon: Info },
];

const LOG_ENTRIES: LogEntry[] = [
  { item: "Train Ticket (3AC)", cost: "₹1,500", sub: "Delhi to Amritsar Overnight Express booking via [IRCTC](https://www.irctc.co.in/)" },
  { item: "Volvo AC Sleeper Bus", cost: "₹1,800", sub: "Amritsar to Delhi Multi-axle Sleeper via [RedBus](https://www.redbus.in/)" },
  { item: "Ramada by Wyndham Amritsar", cost: "₹4,500", sub: "3 Nights Stay at [Ramada Amritsar](https://www.google.com/maps/search/?api=1&query=Ramada+by+Wyndham+Amritsar) (₹3,000/night twin-sharing split)" },
  { item: "Scooty Rental", cost: "₹600", sub: "2 Days hire (split 50% from ₹1,200 total)" },
  { item: "Scooty Fuel", cost: "₹600", sub: "Petrol for local runs, Katra Jaimal, and Wagah border" },
  { item: "Gianni & Ahuja Lassi Trails", cost: "₹400", sub: "Frequent peda and malai lassis at [Gianni](https://www.google.com/maps/search/?api=1&query=Gianni+Zail+Singh+Lassi+Amritsar) & [Ahuja](https://www.google.com/maps/search/?api=1&query=Ahuja+Milk+Bhandar+Amritsar)" },
  { item: "Dhaba Dinners (Kesar & Bharawan)", cost: "₹2,500", sub: "Slow-cooked thalis at [Kesar Da Dhaba](https://www.google.com/maps/search/?api=1&query=Kesar+Da+Dhaba+Amritsar) & [Bharawan](https://www.google.com/maps/search/?api=1&query=Bharawan+Da+Dhaba+Amritsar)" },
  { item: "Bhai Kulwant & Kulcha Land", cost: "₹800", sub: "Multiple loaded butter kulcha breakfasts at [Kulcha Land](https://www.google.com/maps/search/?api=1&query=Kulcha+Land+Amritsar)" },
  { item: "Gobindgarh Fort & Shows", cost: "₹800", sub: "[Gobindgarh Fort](https://www.google.com/maps/search/?api=1&query=Gobindgarh+Fort+Amritsar) full heritage access + 7D Light & Sound show" },
  { item: "Souvenirs & Phulkari Work", cost: "₹1,500", sub: "Shopping in local Katra Jaimal Singh bazars" },
];

interface AmritsarExpeditionViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

export const AmritsarExpeditionView = memo(({ onBackToHome, onOpenBlog }: AmritsarExpeditionViewProps) => {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(1);

  const activeDay = useMemo(() => ITINERARY_DATA[activeDayIdx], [activeDayIdx]);

  return (
    <div className="min-h-screen bg-bg text-text-main relative overflow-hidden font-sans selection:bg-accent selection:text-black pt-24 pb-32 transition-colors duration-300">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        
        {/* Navigation back Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-center gap-4 mb-16 pb-6 border-b border-border-main"
        >
          <button 
            type="button"
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 group text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Journeys
          </button>
          
          <SocialShareButtons title="Amritsar Grace Expedition — Lens & Latitude" variant="minimal" />
        </motion.div>

        {/* Hero Banner Section */}
        <div className="relative rounded-[2.5rem] overflow-hidden mb-24 aspect-[16/8] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark">
          <img 
            src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&q=80&w=2000&fm=webp" 
            width={2000}
            height={900}
            alt="Sri Harmandir Sahib (The Golden Temple) illuminated against the twilight sky in Amritsar, Punjab" 
            title="Sri Harmandir Sahib (Golden Temple) at Twilight — Amritsar Travel Guide"
            className="w-full h-full object-cover brightness-[0.75]"
            loading="eager"
          decoding="async"
          fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-8 bg-amber-400/60"></div>
              <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-amber-400 font-ui">
                Series 03 • February 2025
              </span>
              <div className="h-[1px] w-8 bg-amber-400/60"></div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold font-serif text-white tracking-tight leading-tight md:leading-none mb-5 md:mb-6">
              Amritsar <br/> <span className="text-amber-100 font-normal italic">Grace</span>
            </h1>

            <p className="text-white/90 text-base md:text-lg font-light max-w-4xl leading-relaxed mb-8 font-sans">
              A high-efficiency travel blueprint and culinary trail mapping out the sacred heritage, historical memorials, and intense patriotic energy of Amritsar.
            </p>

            <div className="flex gap-12 border-t border-white/15 pt-6 w-fit">
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Total Per Person Budget</span>
                <span className="text-lg md:text-2xl font-light text-white italic font-serif">₹15,000</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15"></div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Transport</span>
                <span className="text-lg md:text-2xl font-light text-white italic font-serif">Scooty &amp; Train</span>
              </div>
            </div>
          </div>
        </div>

        {/* Itinerary Navigator Section */}
        <section id="itinerary" className="mb-32 destination-itinerary-section">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-serif text-text-main italic mb-2">The Journey</h2>
                <p className="text-text-dim text-[10px] font-bold uppercase tracking-widest font-ui">5 Days of High-efficiency Trails</p>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                {ITINERARY_DATA.map((item, idx) => {
                  const isActive = idx === activeDayIdx;
                  return (
                    <button
                      type="button"
                      key={item.day}
                      onClick={() => setActiveDayIdx(idx)}
                      className={`w-full text-left p-5 rounded-2xl transition-all flex items-center justify-between border cursor-pointer ${
                        isActive 
                          ? "bg-accent border-accent text-black shadow-lg translate-x-1" 
                          : "bg-card-bg border-border-main text-text-dim hover:border-accent/50 hover:text-text-main"
                      }`}
                    >
                      <div>
                        <span className={`text-[9px] font-bold uppercase tracking-widest block mb-1 ${
                          isActive ? "text-black/80" : "text-accent"
                        }`}>
                          Day 0{item.day}
                        </span>
                        <span className="font-bold text-sm md:text-base font-sans block leading-tight">
                          {item.city}
                        </span>
                      </div>
                      <Plus size={14} className={isActive ? "opacity-100" : "opacity-40"} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeDay.day}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card-bg border border-border-main p-8 md:p-14 rounded-[2.5rem] min-h-[520px] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-12 pb-6 border-b border-border-main">
                      <div>
                        <h3 className="text-2xl md:text-4xl font-serif text-text-main italic mb-2 leading-snug">
                          {activeDay.theme}
                        </h3>
                        <div className="flex items-center gap-1.5 text-accent text-[10px] font-bold uppercase tracking-widest font-ui">
                          <Calendar size={12} />
                          {activeDay.date}
                        </div>
                      </div>
                      <div className="h-12 w-12 rounded-xl bg-bg border border-border-main flex items-center justify-center text-lg font-bold italic text-accent font-serif">
                        {activeDay.day}
                      </div>
                    </div>

                    <div className="space-y-8">
                      {/* Morning */}
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all">
                          <Sun size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-text-dim font-ui">Morning block</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.morning)}
                          </p>
                        </div>
                      </div>

                      {/* Midday */}
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all">
                          <Coffee size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-text-dim font-ui">Midday block</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.afternoon)}
                          </p>
                        </div>
                      </div>

                      {/* Evening */}
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all">
                          <Moon size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-text-dim font-ui">Evening block</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.evening)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-border-main flex items-center justify-between">
                    <span className="text-text-dim text-[10px] font-bold tracking-[0.2em] uppercase font-ui flex items-center gap-1.5">
                      <MapPin size={12} className="text-accent" /> {activeDay.city}
                    </span>
                    {activeDay.day === 3 && (
                      <span className="bg-red-500/10 text-red-500 px-3.5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border border-red-500/25 font-ui flex items-center gap-1.5">
                        <Milestone size={10} /> Wagah 03:00 PM Run
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* Directory Stay & Cuisine Section */}
        <section id="directory" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-serif italic text-text-main">Directory</h2>
            <div className="h-[1px] flex-grow bg-border-main"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Hotels */}
            <div className="bg-card-bg border border-border-main p-8 md:p-10 rounded-[2.5rem]">
              <div className="flex items-center gap-3 mb-10 text-accent">
                <Building size={20} />
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] font-ui">Accommodations</h3>
              </div>
              <div className="space-y-8">
                {DIRECTORY_DATA.hotels.map((h, i) => (
                  <div key={i} className="group">
                    <h4 className="text-xl font-semibold text-text-main group-hover:text-accent transition-colors mb-1 font-sans">
                      <a
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        {h.name}
                        <ExternalLink size={14} className="text-accent shrink-0" />
                      </a>
                    </h4>
                    <div className="flex justify-between items-center gap-4 text-xs">
                      <span className="text-text-dim font-medium uppercase tracking-widest font-ui">{h.location}</span>
                      <span className="text-accent italic font-serif text-right">{h.feature}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Culinary Trail Stop */}
            <div className="bg-card-bg border border-border-main p-8 md:p-10 rounded-[2.5rem]">
              <div className="flex items-center gap-3 mb-10 text-accent">
                <UtensilsCrossed size={20} />
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] font-ui">Amritsar Culinary Stops</h3>
              </div>
              <div className="space-y-8 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
                {DIRECTORY_DATA.stops.map((r, i) => (
                  <div key={i} className="group border-b border-border-main pb-3 last:border-b-0">
                    <h4 className="text-lg font-semibold text-text-main group-hover:text-accent transition-colors mb-1 font-sans">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        {r.name}
                        <ExternalLink size={13} className="text-accent shrink-0" />
                      </a>
                    </h4>
                    <div className="flex flex-col gap-1 text-xs md:text-sm">
                      <span className="text-text-dim font-medium uppercase tracking-wider text-[10px] font-ui">{r.location}</span>
                      <span className="text-text-dim italic font-sans leading-relaxed">{r.cuisine}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Financial Section - The Ledger */}
        <section id="ledger" className="mb-32">
          <div className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-16 overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-12 md:gap-16">
              
              {/* Category Breakdown */}
              <div className="lg:col-span-6">
                <h2 className="text-4xl md:text-5xl font-serif italic text-text-main mb-6">The Ledger</h2>
                <p className="text-text-dim leading-relaxed mb-10 text-sm md:text-base">
                  A highly structured per-person budget of <span className="text-text-main font-semibold">₹15,000</span> representing efficiency and value by leveraging sleeper transits.
                </p>
                
                <div className="space-y-6">
                  {LEDGER_CATEGORIES.map((c, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-bg border border-border-main text-accent group-hover:bg-accent group-hover:text-black transition-colors duration-300">
                            <c.icon size={16} />
                          </div>
                          <span className="text-text-main uppercase tracking-widest text-xs font-bold font-ui">
                            {c.category}
                          </span>
                        </div>
                        <span className="text-lg font-semibold text-accent font-serif italic">
                          {c.cost}
                        </span>
                      </div>
                      <p className="text-xs text-text-dim ml-11 font-medium italic">
                        {formatInlineText(c.detail)}
                      </p>
                      <div className="h-[1px] w-full bg-border-main mt-4" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Log Ledger Panel */}
              <div className="lg:col-span-6">
                <div className="bg-bg rounded-[2rem] p-8 border border-border-main h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-8 border-b border-border-main pb-4">
                      <div className="flex items-center gap-2">
                        <Receipt size={18} className="text-accent" />
                        <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-text-main font-ui">
                          Itemized Ground Outlay
                        </h4>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] text-text-dim block uppercase font-bold font-ui">Estimated Total</span>
                        <span className="text-sm font-bold text-accent font-mono">₹15,000 / Person</span>
                      </div>
                    </div>

                    <div className="space-y-5 max-h-[380px] overflow-y-auto pr-2 scrollbar-thin">
                      {LOG_ENTRIES.map((l, i) => (
                        <div key={i} className="border-b border-border-main pb-4 last:border-b-0">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-text-main font-semibold text-xs md:text-sm">
                              {l.item}
                            </span>
                            <span className="text-accent font-mono text-xs md:text-sm font-bold">
                              {l.cost}
                            </span>
                          </div>
                          <p className="text-[11px] text-text-dim font-medium italic">
                            {formatInlineText(l.sub)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border-main flex justify-between items-end">
                    <div>
                      <p className="text-accent text-[9px] tracking-[0.3em] uppercase font-bold mb-1.5 font-ui">
                        Budget Status
                      </p>
                      <p className="text-3xl font-semibold italic text-text-main tracking-tighter font-serif">
                        ₹15,000 <span className="text-sm text-text-dim not-italic uppercase font-bold ml-1">INR</span>
                      </p>
                    </div>
                    
                    <div className="h-14 w-14 rounded-full border border-emerald-500/30 flex items-center justify-center relative bg-emerald-500/10">
                      <span className="text-emerald-500 font-bold text-[8px] uppercase tracking-widest font-ui">
                        Ready
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FULL BLOG ITINERARY LINK */}
        <DestinationBlogLinkCard 
          blogPostId="amritsar-grace-2025"
          destinationLabel="Amritsar, Punjab"
          onOpenBlog={onOpenBlog}
        />

        {/* CUSTOM ITINERARY PLANNER PROMO */}
        <TripUtilityBar
          tripId="amritsar-2025"
          tripTitle="Amritsar (2025)"
        />
        <TripCopyBanner destination="Amritsar (Golden Temple & Heritage)" />

        {/* Social Connection Footer Panel */}
        <section className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-5xl font-bold text-text-main font-serif italic mb-4">
                Social <br/><span className="text-accent not-italic font-normal">Handles</span>
              </h2>
              <h3 className="text-lg font-medium text-text-main mb-2 font-serif">
                Stay connected with Khilesh
              </h3>
              <p className="text-text-dim leading-relaxed text-xs md:text-sm max-w-lg font-sans">
                Follow high-definition updates, creative stories, reel insights, and cinematic travel diaries from this Amritsar trip across Instagram and YouTube.
              </p>
            </div>
            
            <div className="lg:col-span-5 w-full space-y-4">
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-accent block font-ui">
                Active Chronicles Channels
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a 
                  href="https://www.instagram.com/mr.khilesh__/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Follow Khilesh Sammal Amritsar travel reels on Instagram @mr.khilesh__"
                  className="bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-accent/50 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-amber-400 to-amber-200 p-2.5 rounded-xl text-black">
                    <Instagram size={16} />
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-text-dim group-hover:text-accent transition-colors font-ui">Instagram</span>
                    <span className="block text-text-main font-semibold text-xs">@mr.khilesh__</span>
                  </div>
                </a>
                
                <a 
                  href="https://www.youtube.com/c/KhileshSammalVlogs2125" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Watch Khilesh Sammal Amritsar travel vlogs on YouTube"
                  className="bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-accent/50 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-red-500 to-red-400 p-2.5 rounded-xl text-white">
                    <Youtube size={16} />
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-text-dim group-hover:text-red-500 transition-colors font-ui">YouTube</span>
                    <span className="block text-text-main font-semibold text-xs">Khilesh Vlogs</span>
                  </div>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Footer & Social Share */}
        <div className="mt-16 pt-8 border-t border-border-main flex flex-col sm:flex-row justify-between items-center gap-6">
          <button 
            type="button"
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 border border-border-main hover:border-accent hover:text-accent px-6 py-3 rounded-md text-xs font-bold font-ui uppercase tracking-widest text-text-main transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Journeys
          </button>
          <SocialShareButtons title="Amritsar Grace Expedition — Lens & Latitude" />
        </div>

      </div>
    </div>
  );
});

AmritsarExpeditionView.displayName = "AmritsarExpeditionView";
