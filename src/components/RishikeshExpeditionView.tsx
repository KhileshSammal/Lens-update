import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  MapPin, 
  Plus, 
  Building, 
  Compass, 
  Receipt, 
  UtensilsCrossed,
  Instagram,
  Youtube,
  Milestone,
  Bus,
  Waves,
  Mountain,
  Sparkles
} from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { TripUtilityBar } from "./TripUtilityBar";
import { DestinationBlogLinkCard } from "./DestinationBlogLinkCard";
import { formatInlineText } from "../utils/formatText";

interface PhaseItinerary {
  phase: number;
  title: string;
  sub: string;
  narrative: string;
  tags: string[];
  icon: React.ComponentType<any>;
}

interface LedgerCategory {
  category: string;
  cost: string;
  detail: string;
  icon: React.ComponentType<any>;
}

const TIMELINE_DATA: PhaseItinerary[] = [
  {
    phase: 1,
    title: "Day 1: Delhi to Haridwar to Rishikesh",
    sub: "Sacred Rivers & Triveni Ghat",
    narrative: "Started the journey from Delhi via bus ([RedBus](https://www.redbus.in/)), reaching Haridwar for a sacred visit to [Mansa Devi Temple](https://www.google.com/maps/search/?api=1&query=Mansa+Devi+Temple+Haridwar). Later, took an auto to Rishikesh, checked in, and witnessed the soul-stirring Ganga Aarti at [Triveni Ghat](https://www.google.com/maps/search/?api=1&query=Triveni+Ghat+Rishikesh).",
    tags: ["Haridwar Stopover via Bus", "Mansa Devi Visit", "Auto Transfer to Rishikesh", "Ganga Aarti at Triveni Ghat Evening"],
    icon: Bus
  },
  {
    phase: 2,
    title: "Day 2: Rishikesh to Dehradun to Mussoorie",
    sub: "Ganges Rafting & Queen of Hills Ride",
    narrative: "Spent the morning rafting through the wild rapids of the Ganga near [Shivpuri Rishikesh](https://www.google.com/maps/search/?api=1&query=Shivpuri+River+Rafting+Rishikesh). By noon, took an auto to Dehradun to pick up a rental scooty and rode up the hills to reach [Mussoorie](https://www.google.com/maps/search/?api=1&query=Mussoorie+Mall+Road) by 5:00 PM.",
    tags: ["Rafting Morning Thrill", "Scooty Ride Dehradun to Mussoorie", "Uphill Climb by Sunset"],
    icon: Waves
  },
  {
    phase: 3,
    title: "Day 3: Mussoorie to Landour to Dehradun",
    sub: "Misty Valleys & Legendary Bakehouse",
    narrative: "Experienced a magical sunrise in Landour. Visited [Landour Bakehouse](https://www.google.com/maps/search/?api=1&query=Landour+Bakehouse+Mussoorie), [Char Dukan](https://www.google.com/maps/search/?api=1&query=Char+Dukan+Landour+Mussoorie), and [Lal Tibba](https://www.google.com/maps/search/?api=1&query=Lal+Tibba+Scenic+Point+Landour) on a scooty. Later, rode back down to Dehradun via [Kempty Falls](https://www.google.com/maps/search/?api=1&query=Kempty+Falls+Mussoorie) and spent the evening at [Pacific Mall Dehradun](https://www.google.com/maps/search/?api=1&query=Pacific+Mall+Dehradun).",
    tags: ["Sunrise at Lal Tibba", "Landour Bakehouse & Char Dukan", "Kempty Waterfall Stop", "Evening at Pacific Mall Dehradun"],
    icon: Mountain
  },
  {
    phase: 4,
    title: "Day 4: Dehradun to Delhi",
    sub: "Return Transit",
    narrative: "A comfortable overnight bus journey ([RedBus](https://www.redbus.in/)) from Dehradun ISBT, carrying a heart full of memories and Himalayan air back to the streets of Delhi.",
    tags: ["Scenic Highway Cruise", "Group Memories", "Bus Ride back to Delhi"],
    icon: Sparkles
  }
];

const LEDGER_CATEGORIES: LedgerCategory[] = [
  { category: "Accommodations", cost: "₹6,000", detail: "3 Nights Stay in [Rishikesh](https://www.google.com/maps/search/?api=1&query=Rishikesh+Hotels) & [Mussoorie](https://www.google.com/maps/search/?api=1&query=Mussoorie+Hotels)", icon: Building },
  { category: "Transport & Fares", cost: "₹2,500", detail: "Delhi-Dehradun bus via [RedBus](https://www.redbus.in/) & local auto transfers", icon: Bus },
  { category: "Food & Eating Trails", cost: "₹2,500", detail: "Meals, local street food & [Landour Bakehouse](https://www.google.com/maps/search/?api=1&query=Landour+Bakehouse+Mussoorie)", icon: UtensilsCrossed },
  { category: "Scooty Rental & Fuel", cost: "₹1,000", detail: "Mountain scooty hire from Dehradun & fuel upkeep", icon: Compass },
  { category: "Rafting Extras", cost: "₹500", detail: "Ganga rapids rafting video with Drone & GoPro captures", icon: Waves },
];

interface RishikeshExpeditionViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

export const RishikeshExpeditionView = memo(({ onBackToHome, onOpenBlog }: RishikeshExpeditionViewProps) => {
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(0);

  const activePhase = useMemo(() => TIMELINE_DATA[activePhaseIdx], [activePhaseIdx]);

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
          
          <SocialShareButtons title="Rishikesh Expedition — Lens & Latitude" variant="minimal" />
        </motion.div>

        {/* Hero Banner Section */}
        <div className="relative rounded-[2.5rem] overflow-hidden mb-24 aspect-[16/8] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000&fm=webp" 
            width={2000}
            height={900}
            alt="Scenic Himalayan foothills and the sacred Ganges river valley in Rishikesh, Uttarakhand" 
            title="Ganges River Valley & Himalayan Foothills — Rishikesh Travel Expedition"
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
                Lens &amp; Latitude — Uttarakhand • 2025
              </span>
              <div className="h-[1px] w-8 bg-amber-400/60"></div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold font-serif text-white tracking-tight leading-tight md:leading-none mb-5 md:mb-6">
              Rishikesh <br/> <span className="text-amber-100 font-normal italic">Expedition</span>
            </h1>

            <p className="text-white/90 text-base md:text-lg font-light max-w-4xl leading-relaxed mb-8 font-sans">
              A soul-refreshing 4-day odyssey from the streets of Delhi to the spiritual heart of the Ganges and the mist-covered peaks of Mussoorie.
            </p>

            <div className="flex flex-wrap gap-6 md:gap-12 border-t border-white/15 pt-6 w-fit">
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Duration</span>
                <span className="text-base md:text-lg font-light text-white italic font-serif">4 Days / 3 Nights</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15 hidden sm:block"></div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Departure</span>
                <span className="text-base md:text-lg font-light text-white italic font-serif">12:00 AM Midnight Start</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15 hidden sm:block"></div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Max Elevation</span>
                <span className="text-base md:text-lg font-light text-white italic font-serif">2,200m+ Altitudes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Timeline Section */}
        <section id="timeline" className="mb-32 destination-itinerary-section">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-serif text-text-main italic mb-2">The Timeline</h2>
                <p className="text-text-dim text-[10px] font-bold uppercase tracking-widest font-ui">4 Days of Himalayan Ridge Trails</p>
              </div>

              <div className="space-y-2">
                {TIMELINE_DATA.map((item, idx) => {
                  const isActive = idx === activePhaseIdx;
                  return (
                    <button
                      type="button"
                      key={item.phase}
                      onClick={() => setActivePhaseIdx(idx)}
                      className={`w-full text-left p-5 rounded-2xl transition-all flex items-center justify-between border cursor-pointer ${
                        isActive 
                          ? "bg-accent border-accent text-black shadow-lg translate-x-1" 
                          : "bg-card-bg border-border-main text-text-dim hover:border-accent/50 hover:text-text-main"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl border ${
                          isActive 
                            ? "bg-black/15 border-black/15 text-black" 
                            : "bg-bg border-border-main text-accent"
                        }`}>
                          <item.icon size={18} />
                        </div>
                        <div>
                          <span className={`text-[9px] font-bold uppercase tracking-widest block mb-0.5 ${
                            isActive ? "text-black/80" : "text-accent"
                          }`}>
                            Day 0{item.phase}
                          </span>
                          <span className="font-bold text-xs md:text-sm font-sans block leading-tight">
                            {item.title.includes(":") ? item.title.split(": ")[1] : item.title}
                          </span>
                        </div>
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
                  key={activePhase.phase}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card-bg border border-border-main p-8 md:p-14 rounded-[2.5rem] min-h-[420px] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-8 pb-6 border-b border-border-main">
                      <div>
                        <h3 className="text-2xl md:text-4xl font-serif text-text-main italic mb-2 leading-snug">
                          {activePhase.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-accent text-[10px] font-bold uppercase tracking-widest font-ui">
                          <Milestone size={12} />
                          {activePhase.sub}
                        </div>
                      </div>
                      <div className="h-12 w-12 rounded-xl bg-bg border border-border-main flex items-center justify-center text-lg font-bold italic text-accent font-serif">
                        {activePhase.phase}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim mb-2 font-ui">Narrative</span>
                        <p className="text-text-main text-base md:text-lg leading-relaxed font-sans">
                          {formatInlineText(activePhase.narrative)}
                        </p>
                      </div>

                      <div className="pt-4">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim mb-3 font-ui">Highlights &amp; Milestones</span>
                        <div className="flex flex-wrap gap-2">
                          {activePhase.tags.map((tag, i) => (
                            <span 
                              key={i} 
                              className="px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-bg border border-border-main text-text-main font-ui"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-border-main flex items-center justify-between text-xs text-text-dim uppercase tracking-widest font-ui">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-accent" /> Uttarakhand Circuit
                    </span>
                    <span className="text-accent font-bold">Active Route</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* Ledger & Financial Blueprint Section */}
        <section id="ledger" className="mb-32">
          <div className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-16 overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-serif italic text-text-main mb-6">Trip Ledger</h2>
            <p className="text-text-dim leading-relaxed mb-12 text-sm md:text-base max-w-2xl">
              A comprehensive budget breakdown detailing the total investment of <span className="text-text-main font-semibold">₹15,000</span> for the Rishikesh-Mussoorie high-altitude run.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LEDGER_CATEGORIES.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-bg border border-border-main hover:border-accent/50 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-card-bg border border-border-main text-accent">
                        <item.icon size={20} />
                      </div>
                      <span className="text-xl font-semibold text-accent font-serif italic">
                        {item.cost}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-text-main uppercase tracking-widest font-ui mb-2">
                      {item.category}
                    </h3>
                    <p className="text-xs text-text-dim font-sans leading-relaxed">
                      {formatInlineText(item.detail)}
                    </p>
                  </div>
                </div>
              ))}

              {/* Summary Card */}
              <div className="bg-bg border-2 border-accent/40 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-card-bg border border-border-main text-accent">
                      <Receipt size={20} />
                    </div>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest font-ui bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/25">
                      Optimized
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-accent uppercase tracking-widest font-ui mb-2">
                    Total Investment
                  </h3>
                  <p className="text-xs text-text-dim font-sans leading-relaxed">
                    Including travel fares, mountain bakeries, and white water rafting captures.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border-main flex justify-between items-end">
                  <span className="text-2xl font-bold text-text-main font-mono">₹15,000</span>
                  <span className="text-[10px] text-accent tracking-wider uppercase font-bold font-ui">Per Person</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FULL BLOG ITINERARY LINK */}
        <DestinationBlogLinkCard 
          blogPostId="rishikesh-spiritual-haven"
          destinationLabel="Rishikesh, Uttarakhand"
          onOpenBlog={onOpenBlog}
        />

        {/* CUSTOM ITINERARY PLANNER PROMO */}
        <TripUtilityBar
          tripId="rishikesh-2025"
          tripTitle="Rishikesh (2025)"
        />
        <TripCopyBanner destination="Rishikesh (Ganges & Foothills)" />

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
                Follow high-definition updates, creative stories, reel insights, and cinematic travel diaries from this Rishikesh expedition across Instagram and YouTube.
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
                  title="Follow Khilesh Sammal Rishikesh travel reels on Instagram @mr.khilesh__"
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
                  title="Watch Khilesh Sammal Rishikesh travel vlogs on YouTube"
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
          <SocialShareButtons title="Rishikesh Expedition — Lens & Latitude" />
        </div>

      </div>
    </div>
  );
});

RishikeshExpeditionView.displayName = "RishikeshExpeditionView";
