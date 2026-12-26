import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Info, 
  Plus, 
  Hotel, 
  Plane, 
  Landmark, 
  Mountain, 
  Zap, 
  Compass, 
  Anchor, 
  ShoppingBag, 
  Receipt, 
  Building, 
  Camera, 
  Shield,
  Instagram,
  Youtube
} from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { TripUtilityBar } from "./TripUtilityBar";
import { DestinationBlogLinkCard } from "./DestinationBlogLinkCard";
import { formatInlineText, renderFormattedPointers } from "../utils/formatText";

interface DayItinerary {
  day: number;
  date: string;
  title: string;
  city: string;
  detail: string;
}

interface DirectoryItem {
  category: string;
  title: string;
  meta: string;
  icon: React.ComponentType<any>;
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
  { day: 1, date: "Day 01", title: "Arrival & Heritage", city: "Phuket Town", detail: "Arrival at [HKT Airport](https://www.google.com/maps/search/?api=1&query=Phuket+International+Airport) ([Skyscanner Flights](https://www.skyscanner.co.in/)). Check-in at [Ramada Plaza Chao Fah](https://www.google.com/maps/search/?api=1&query=Ramada+Plaza+Chao+Fah+Phuket). Evening exploration of [Old Phuket Town](https://www.google.com/maps/search/?api=1&query=Old+Phuket+Town)'s Sino-Portuguese architecture and local markets." },
  { day: 2, date: "Day 02", title: "The Phi Phi Expedition", city: "Phi Phi Islands", detail: "Early morning speedboat transfer to [Maya Bay](https://www.google.com/maps/search/?api=1&query=Maya+Bay+Phi+Phi+Thailand). Snorkeling at Pileh Lagoon and lunch at Phi Phi Don. Return for sunset at the hotel." },
  { day: 3, date: "Day 03", title: "Culture & Neon", city: "Big Buddha & Patong", detail: "Morning visit to the iconic [Big Buddha Phuket](https://www.google.com/maps/search/?api=1&query=Big+Buddha+Phuket) and [Wat Chalong](https://www.google.com/maps/search/?api=1&query=Wat+Chalong+Phuket). Transition to the neon pulse of [Bangla Road](https://www.google.com/maps/search/?api=1&query=Bangla+Road+Patong+Phuket) for an evening of coastal energy." },
  { day: 4, date: "Day 04", title: "Phang Nga Bay", city: "James Bond Island", detail: "Canoeing through limestone sea caves and visiting [James Bond Island](https://www.google.com/maps/search/?api=1&query=James+Bond+Island+Phang+Nga+Thailand). Exploring the floating [Koh Panyee Village](https://www.google.com/maps/search/?api=1&query=Koh+Panyee+Village+Thailand)." },
  { day: 5, date: "Day 05", title: "Departure", city: "Phuket to Delhi", detail: "Final morning at leisure by the pool. Souvenir shopping at [Jungceylon Mall](https://www.google.com/maps/search/?api=1&query=Jungceylon+Shopping+Center+Patong) before heading to HKT for the return flight ([Skyscanner](https://www.skyscanner.co.in/))." }
];

const DIRECTORY_DATA: DirectoryItem[] = [
  { category: "STAY", title: "[Ramada Plaza Chao Fah](https://www.google.com/maps/search/?api=1&query=Ramada+Plaza+Chao+Fah+Phuket)", meta: "Luxury Hub", icon: Hotel },
  { category: "TRANSIT", title: "[HKT International](https://www.google.com/maps/search/?api=1&query=Phuket+International+Airport)", meta: "Entry Point", icon: Plane },
  { category: "CULTURE", title: "[Old Phuket Town](https://www.google.com/maps/search/?api=1&query=Old+Phuket+Town)", meta: "Heritage Walk", icon: Landmark },
  { category: "SPIRITUAL", title: "[The Big Buddha](https://www.google.com/maps/search/?api=1&query=Big+Buddha+Phuket)", meta: "Nagaserd Peak", icon: Mountain },
  { category: "NIGHTLIFE", title: "[Bangla Road](https://www.google.com/maps/search/?api=1&query=Bangla+Road+Patong+Phuket)", meta: "Patong Pulse", icon: Zap },
  { category: "ISLAND", title: "[Maya Bay](https://www.google.com/maps/search/?api=1&query=Maya+Bay+Phi+Phi+Thailand)", meta: "The Beach", icon: Compass },
  { category: "ISLAND", title: "[James Bond Island](https://www.google.com/maps/search/?api=1&query=James+Bond+Island+Phang+Nga+Thailand)", meta: "Phang Nga Bay", icon: Anchor },
  { category: "SHOPPING", title: "[Jungceylon Mall](https://www.google.com/maps/search/?api=1&query=Jungceylon+Shopping+Center+Patong)", meta: "Retail Therapy", icon: ShoppingBag }
];

const LEDGER_CATEGORIES: LedgerCategory[] = [
  { category: "Flights", cost: "₹35,000", detail: "Round trip connecting flights ([Skyscanner](https://www.skyscanner.co.in/)) with baggage", icon: Plane },
  { category: "Total Stay", cost: "₹9,000", detail: "[Ramada Plaza Chao Fah](https://www.google.com/maps/search/?api=1&query=Ramada+Plaza+Chao+Fah+Phuket) Luxury Stay", icon: Building },
  { category: "Activity & Gear", cost: "₹25,000", detail: "Island Tours, Spas & Rental Gear", icon: Camera },
  { category: "SIM & Insurance", cost: "₹2,500", detail: "Unlimited Data + Travel Coverage via [Policybazaar](https://www.policybazaar.com/travel-insurance/)", icon: Shield },
];

const LOG_ENTRIES: LogEntry[] = [
  { item: "Ramada Plaza Chao Fah", cost: "2,100 THB", sub: "Full Stay Accommodation ([Google Maps](https://www.google.com/maps/search/?api=1&query=Ramada+Plaza+Chao+Fah+Phuket))" },
  { item: "Island Expeditions", cost: "5,400 THB", sub: "[Maya Bay](https://www.google.com/maps/search/?api=1&query=Maya+Bay+Phi+Phi+Thailand) (2,800) & [James Bond Island](https://www.google.com/maps/search/?api=1&query=James+Bond+Island+Phang+Nga+Thailand) (2,600) • 2 Pax" },
  { item: "Wellness & Spas", cost: "3,800 THB", sub: "Full Body Spa, Patong & Ramada" },
  { item: "Culinary & Dining", cost: "4,500 THB", sub: "[Royal Kitchen](https://www.google.com/maps/search/?api=1&query=Royal+Kitchen+Phuket), [Tandoori Flames](https://www.google.com/maps/search/?api=1&query=Tandoori+Flames+Patong+Phuket), Ramada Dining" },
  { item: "Transit & Curios", cost: "2,500 THB", sub: "Local Cabs (500) & Shopping/[Jungceylon](https://www.google.com/maps/search/?api=1&query=Jungceylon+Shopping+Center+Patong) Souvenirs (2,000)" },
];

interface ThailandDiariesViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

export const ThailandDiariesView = memo(({ onBackToHome, onOpenBlog }: ThailandDiariesViewProps) => {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);

  const activeDay = useMemo(() => ITINERARY_DATA[activeDayIdx], [activeDayIdx]);

  return (
    <div className="min-h-screen bg-bg text-text-main relative overflow-hidden font-sans selection:bg-amber-400 selection:text-black pt-24 pb-32 transition-colors duration-300">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        
        {/* Navigation back Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-center gap-4 mb-16 pb-6 border-b border-border-main"
        >
          <button 
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 group text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Journeys
          </button>
          
          <SocialShareButtons title="Phuket Expedition — Lens & Latitude" variant="minimal" />
        </motion.div>

        {/* Hero Banner Section */}
        <div className="relative rounded-[2.5rem] overflow-hidden mb-24 aspect-[16/8] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark shadow-xl">
          <img 
            src="https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&q=80&w=2000&fm=webp" 
            width={2000}
            height={900}
            alt="Emerald waters and towering limestone sea cliffs in Phuket, Thailand" 
            title="Phang Nga Bay Limestone Cliffs & Andaman Sea — Phuket Expedition"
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
                Series 01 • April Summer '25
              </span>
              <div className="h-[1px] w-8 bg-amber-400/60"></div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold font-serif text-white tracking-tight leading-tight md:leading-none mb-5 md:mb-6">
              Phuket <br/> <span className="text-amber-200 font-normal italic">Expedition</span>
            </h1>

            <p className="text-white/90 text-base md:text-lg font-normal max-w-4xl leading-relaxed mb-8">
              A curated exploration of Thailand's southern gem — from the neon pulse of Patong to the silent limestone giants of Phang Nga Bay.
            </p>

            <div className="flex gap-12 border-t border-white/15 pt-6 w-fit">
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1 font-semibold">Total Budget</span>
                <span className="text-lg md:text-2xl font-medium text-white italic font-serif">₹95,000</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15"></div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1 font-semibold">Duration</span>
                <span className="text-lg md:text-2xl font-medium text-white italic font-serif">05 Days</span>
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
                <p className="text-text-dim text-[10px] font-bold uppercase tracking-widest font-ui">Tap day to explore blueprint</p>
              </div>

              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {ITINERARY_DATA.map((item, idx) => {
                  const isActive = idx === activeDayIdx;
                  return (
                    <button
                      key={item.day}
                      onClick={() => setActiveDayIdx(idx)}
                      className={`w-full text-left p-5 rounded-2xl transition-all flex items-center justify-between border cursor-pointer ${
                        isActive 
                          ? "bg-amber-400 border-amber-400 text-slate-950 shadow-md translate-x-1" 
                          : "bg-card-bg border-border-main text-text-main hover:border-amber-400/50"
                      }`}
                    >
                      <div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${
                          isActive ? "text-slate-900" : "text-accent"
                        }`}>
                          {item.date}
                        </span>
                        <span className="font-bold text-sm md:text-base font-sans block leading-tight">
                          {item.title}
                        </span>
                      </div>
                      <Plus size={14} className={isActive ? "opacity-100" : "opacity-50"} />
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
                  className="bg-card-bg border border-border-main p-8 md:p-14 rounded-[2.5rem] min-h-[480px] flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex justify-between items-start mb-12 pb-6 border-b border-border-main">
                      <div>
                        <h3 className="text-3xl md:text-5xl font-serif text-text-main italic mb-2">
                          {activeDay.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-accent text-[10px] font-bold uppercase tracking-widest font-ui">
                          <Calendar size={12} />
                          {activeDay.date}
                        </div>
                      </div>
                      <div className="h-12 w-12 rounded-xl bg-bg border border-border-main flex items-center justify-center text-lg font-bold italic text-accent font-serif shrink-0">
                        {activeDay.day}
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all shrink-0">
                          <MapPin size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim font-ui">Target Hub</span>
                          <p className="text-text-main text-lg font-semibold font-sans">{activeDay.city}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all shrink-0">
                          <Info size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim font-ui">Tactical Highlights</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.detail)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-border-main flex items-center justify-between flex-wrap gap-3">
                    <span className="text-text-dim text-[10px] font-bold tracking-[0.2em] uppercase font-ui">
                      Island Chronicles • Series 01
                    </span>
                    <span className="bg-amber-500/15 text-accent px-3.5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border border-amber-500/30 font-ui flex items-center gap-1">
                      <Plus size={10} /> Active Expedition
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* Directory Grid Section */}
        <section id="directory" className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif italic text-text-main mb-2">Directory</h2>
              <p className="text-text-dim font-bold uppercase tracking-[0.2em] text-[10px] font-ui">Essential coordinates & logistics</p>
            </div>
            <div className="h-[1px] flex-grow bg-border-main mb-3 hidden md:block mx-8" />
            <div className="text-right">
              <span className="text-accent font-mono text-xs font-semibold bg-amber-500/15 px-3 py-1 rounded-sm border border-amber-500/30">
                08 Core Locations
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DIRECTORY_DATA.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-card-bg border border-border-main hover:border-amber-400/50 rounded-3xl p-6 flex flex-col justify-between h-44 transition-all duration-300 shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div className="h-10 w-10 rounded-xl bg-bg flex items-center justify-center text-accent border border-border-main">
                    <item.icon size={18} />
                  </div>
                  <span className="text-[9px] font-black tracking-widest text-text-dim uppercase font-ui">
                    {item.category}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main leading-tight mb-1 font-sans">
                    {formatInlineText(item.title)}
                  </h3>
                  <p className="text-[10px] font-semibold tracking-widest text-text-dim uppercase italic font-serif">
                    {item.meta}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Financial Section - The Ledger */}
        <section id="ledger" className="mb-32">
          <div className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-16 overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-12 gap-12 md:gap-16">
              
              {/* Category Breakdown */}
              <div className="lg:col-span-6">
                <h2 className="text-4xl md:text-5xl font-serif italic text-text-main mb-6">The Ledger</h2>
                <p className="text-text-dim leading-relaxed mb-10 text-sm md:text-base">
                  Comprehensive budget of <span className="text-text-main font-semibold">₹95,000</span> covering flights, boutique stays, local explorations, and the April summer trip.
                </p>
                
                <div className="space-y-6">
                  {LEDGER_CATEGORIES.map((c, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-bg border border-border-main text-accent group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors duration-300">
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
                    <div className="flex items-center gap-2 mb-8 border-b border-border-main pb-4">
                      <Receipt size={18} className="text-accent" />
                      <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-text-main font-ui">
                        On Ground Disbursals (THB)
                      </h4>
                    </div>

                    <div className="space-y-5">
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
                          <div className="text-xs text-text-dim font-medium italic leading-relaxed min-w-0 break-words">
                            {renderFormattedPointers(l.sub, { listClassName: "space-y-1.5" })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border-main flex justify-between items-end">
                    <div>
                      <p className="text-accent text-[9px] tracking-[0.3em] uppercase font-bold mb-1.5 font-ui">
                        Total Outlay Allocation
                      </p>
                      <p className="text-3xl font-bold italic text-text-main tracking-tight font-serif">
                        ₹95,000
                      </p>
                      <p className="text-[10px] text-text-dim uppercase mt-1 font-ui font-semibold">
                        Complete 5-Day Loop
                      </p>
                    </div>
                    
                    <div className="h-14 w-14 rounded-full border border-amber-500/30 flex items-center justify-center relative bg-amber-500/10">
                      <span className="text-accent font-bold text-[8px] uppercase tracking-widest font-ui">
                        Settled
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
          blogPostId="phuket-expedition-guide"
          destinationLabel="Phuket, Thailand"
          onOpenBlog={onOpenBlog}
        />

        {/* CUSTOM ITINERARY PLANNER PROMO */}
        <TripUtilityBar
          tripId="thailand-2025"
          tripTitle="Thailand Diaries (2025)"
          currency={{
            code: "THB",
            symbol: "฿",
            label: "Thai Baht",
            rateToInr: 2.78,
            defaultForeignAmount: 1000,
            note: "1 THB = ₹2.78 INR",
          }}
        />
        <TripCopyBanner destination="Thailand" />

        {/* Social Connection Footer Panel */}
        <section className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-12 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-5xl font-bold text-text-main font-serif italic mb-4">
                Social <br/><span className="text-accent not-italic font-normal">Handles</span>
              </h2>
              <h3 className="text-lg font-medium text-text-main mb-2 font-serif">
                Stay connected with Khilesh
              </h3>
              <p className="text-text-dim leading-relaxed text-xs md:text-sm max-w-lg font-sans">
                Follow high-definition updates, creative stories, reel insights, and cinematic travel diaries from this Phuket trip across Instagram and YouTube.
              </p>
            </div>
            
            <div className="lg:col-span-5 w-full space-y-4">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-accent block font-ui">
                Active Chronicles Channels
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a 
                  href="https://www.instagram.com/mr.khilesh__/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Follow Khilesh Sammal Phuket & Thailand travel reels on Instagram @mr.khilesh__"
                  className="bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-amber-400/60 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-amber-400 to-amber-200 p-2.5 rounded-xl text-black shrink-0">
                    <Instagram size={16} />
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim group-hover:text-accent transition-colors font-ui">Instagram</span>
                    <span className="block text-text-main font-semibold text-xs">@mr.khilesh__</span>
                  </div>
                </a>
                
                <a 
                  href="https://www.youtube.com/c/KhileshSammalVlogs2125" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Watch Khilesh Sammal Phuket & Thailand travel vlogs on YouTube"
                  className="bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-red-400/60 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-red-500 to-red-400 p-2.5 rounded-xl text-white shrink-0">
                    <Youtube size={16} />
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim group-hover:text-red-500 transition-colors font-ui">YouTube</span>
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
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 border border-border-main text-text-main hover:border-amber-400 hover:text-accent px-6 py-3 rounded-md text-xs font-bold font-ui uppercase tracking-widest transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Journeys
          </button>
          <SocialShareButtons title="Phuket Expedition — Lens & Latitude" />
        </div>

      </div>
    </div>
  );
});

ThailandDiariesView.displayName = "ThailandDiariesView";
