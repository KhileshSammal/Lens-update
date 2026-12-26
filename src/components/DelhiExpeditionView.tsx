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
  Landmark,
  Coffee,
  TrainFront,
  Sparkles,
  BookOpen,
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
    title: "Stop 1: Gurudwara Bangla Sahib & Connaught Place",
    sub: "Sunrise Peace & Heritage Cafe Walk",
    narrative:
      "Start early at [Gurudwara Bangla Sahib](https://www.google.com/maps/search/?api=1&query=Gurudwara+Bangla+Sahib+New+Delhi) for golden reflections over the sarovar pool, warm kada prasad, and quiet morning prayers. Walk 10 minutes into [Connaught Place (CP)](https://www.google.com/maps/search/?api=1&query=Connaught+Place+New+Delhi) for filter coffee and breakfast at [United Coffee House](https://www.google.com/maps/search/?api=1&query=United+Coffee+House+Connaught+Place+New+Delhi) or fresh puffs at [Wenger's Deli](https://www.google.com/maps/search/?api=1&query=Wengers+Deli+Connaught+Place+New+Delhi), then stop at hidden stepwell [Agrasen ki Baoli](https://www.google.com/maps/search/?api=1&query=Agrasen+ki+Baoli+New+Delhi).",
    tags: ["Bangla Sahib Sarovar", "Connaught Place Walk", "United Coffee House", "Agrasen ki Baoli"],
    icon: Coffee,
  },
  {
    phase: 2,
    title: "Stop 2: Qutub Minar & South Delhi Heritage",
    sub: "UNESCO Sandstone Tower & Gardens",
    narrative:
      "Ride the Yellow Line to [Qutub Minar](https://www.google.com/maps/search/?api=1&query=Qutub+Minar+Mehrauli+New+Delhi) to walk beneath the 73-meter red sandstone minaret, Iron Pillar, and carved mosque arches. Later, stop at [Humayun's Tomb](https://www.google.com/maps/search/?api=1&query=Humayuns+Tomb+New+Delhi) and unwind under the shaded domes of [Lodhi Garden](https://www.google.com/maps/search/?api=1&query=Lodhi+Garden+New+Delhi) before coffee in nearby [Khan Market](https://www.google.com/maps/search/?api=1&query=Khan+Market+New+Delhi).",
    tags: ["Qutub Minar UNESCO", "Humayun's Tomb", "Lodhi Garden", "Yellow Line Metro"],
    icon: Landmark,
  },
  {
    phase: 3,
    title: "Stop 3: Swaminarayan Akshardham Temple",
    sub: "Carved Sandstone Complex & Evening Show",
    narrative:
      "Take the Blue Line to [Swaminarayan Akshardham Temple](https://www.google.com/maps/search/?api=1&query=Swaminarayan+Akshardham+Temple+New+Delhi) in the late afternoon to beat the heat and see the glowing sandstone carvings at dusk. Remember that phones, cameras, and bags go into the free locker counter outside before entering. Stay for the evening musical water show if timing fits.",
    tags: ["Akshardham Metro", "Free Phone Locker", "Carved Sandstone", "Closed Mondays"],
    icon: Sparkles,
  },
  {
    phase: 4,
    title: "Stop 4: India Gate & Old Delhi Food Loop",
    sub: "Evening Lights & Chandni Chowk Flavors",
    narrative:
      "Pair a morning Old Delhi trail across [Red Fort](https://www.google.com/maps/search/?api=1&query=Red+Fort+Lal+Qila+Delhi), [Jama Masjid](https://www.google.com/maps/search/?api=1&query=Jama+Masjid+Old+Delhi), and [Chandni Chowk](https://www.google.com/maps/search/?api=1&query=Chandni+Chowk+Old+Delhi) for hot jalebi at [Old Famous Jalebi Wala](https://www.google.com/maps/search/?api=1&query=Old+Famous+Jalebi+Wala+Chandni+Chowk+Delhi) with an evening stroll along [India Gate & Kartavya Path](https://www.google.com/maps/search/?api=1&query=India+Gate+Kartavya+Path+New+Delhi).",
    tags: ["Chandni Chowk Eats", "Jama Masjid", "Red Fort Exterior", "India Gate Dusk"],
    icon: TrainFront,
  },
];

const LEDGER_CATEGORIES: LedgerCategory[] = [
  {
    category: "Delhi Metro & Local Rides",
    cost: "₹600",
    detail: "2–3 days of Metro Smart Card trips plus short shared e-rickshaws & Uber autos",
    icon: TrainFront,
  },
  {
    category: "Food & Iconic Cafes",
    cost: "₹2,200",
    detail:
      "[United Coffee House](https://www.google.com/maps/search/?api=1&query=United+Coffee+House+Connaught+Place+New+Delhi), [Wenger's Deli](https://www.google.com/maps/search/?api=1&query=Wengers+Deli+Connaught+Place+New+Delhi) & Chandni Chowk street food",
    icon: UtensilsCrossed,
  },
  {
    category: "Monument Tickets",
    cost: "₹350",
    detail: "Indian citizen ASI entries for Qutub Minar, Humayun's Tomb & Red Fort (Bangla Sahib free)",
    icon: Landmark,
  },
  {
    category: "Stay (Optional 2N)",
    cost: "₹5,000",
    detail: "Clean mid-range hotel or boutique stay near Central Delhi / Aerocity / Karol Bagh",
    icon: Building,
  },
  {
    category: "Akshardham Show & Water",
    cost: "₹350",
    detail: "Optional exhibition/water show ticket plus bottled water & snacks",
    icon: Compass,
  },
];

const DELHI_QUICK_GUIDES = [
  { id: "top-10-places-to-visit-in-delhi", label: "Top 10 Places in Delhi" },
  { id: "best-food-to-try-in-delhi", label: "Best Foods & Cafes" },
  { id: "how-to-travel-efficiently-in-delhi", label: "Metro & Transit Guide" },
  { id: "things-to-be-aware-of-in-delhi", label: "Scams, Safety & Tips" },
];

interface DelhiExpeditionViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

export const DelhiExpeditionView = memo(({ onBackToHome, onOpenBlog }: DelhiExpeditionViewProps) => {
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(0);

  const activePhase = useMemo(() => TIMELINE_DATA[activePhaseIdx], [activePhaseIdx]);

  return (
    <div className="min-h-screen bg-bg text-text-main relative overflow-hidden font-sans selection:bg-accent selection:text-black pt-24 pb-32 transition-colors duration-300">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        {/* Navigation back Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-center gap-4 mb-10 md:mb-16 pb-6 border-b border-border-main"
        >
          <button
            type="button"
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 group text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Journeys
          </button>

          <SocialShareButtons title="Delhi Heritage & Food Trail — Lens & Latitude" variant="minimal" />
        </motion.div>

        {/* Hero Banner Section */}
        <div className="relative rounded-[1.75rem] md:rounded-[2.5rem] overflow-hidden mb-14 md:mb-24 aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark">
          <img
            src="/assets/aistudio/delhi_akshardham.jpg"
            width={2000}
            height={1125}
            alt="Carved sandstone temple complex in New Delhi reflecting in courtyard water at dusk"
            title="Swaminarayan Akshardham & Delhi Heritage Route — Travel Guide"
            className="w-full h-full object-cover brightness-[0.78]"
            loading="eager"
          decoding="async"
          fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-16">
            <div className="flex items-center gap-3 mb-3 md:mb-4">
              <div className="h-[1px] w-6 md:w-8 bg-amber-400/60" />
              <span className="text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-amber-400 font-ui">
                Lens &amp; Latitude — New Delhi • 2025
              </span>
              <div className="h-[1px] w-6 md:w-8 bg-amber-400/60" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold font-serif text-white tracking-tight leading-tight md:leading-none mb-4 md:mb-6">
              Delhi Heritage <br />
              <span className="text-amber-100 font-normal italic">&amp; Food Trail</span>
            </h1>

            <p className="text-white/90 text-sm sm:text-base md:text-lg font-light max-w-4xl leading-relaxed mb-6 md:mb-8 font-sans">
              A crisp 2–3 day Metro-friendly route pairing Akshardham, Qutub Minar, Gurudwara Bangla Sahib, Connaught Place cafes, Humayun&apos;s Tomb, and Chandni Chowk.
            </p>

            <div className="flex flex-wrap gap-5 md:gap-12 border-t border-white/15 pt-5 md:pt-6 w-fit">
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Duration</span>
                <span className="text-sm md:text-lg font-light text-white italic font-serif">2–3 Days</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15 hidden sm:block" />
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Best Transit</span>
                <span className="text-sm md:text-lg font-light text-white italic font-serif">Delhi Metro + Autos</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15 hidden sm:block" />
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1">Key Stops</span>
                <span className="text-sm md:text-lg font-light text-white italic font-serif">5+ Iconic Zones</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Timeline Section */}
        <section id="timeline" className="mb-20 md:mb-32 destination-itinerary-section">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <div className="mb-4 md:mb-6">
                <h2 className="text-3xl md:text-4xl font-serif text-text-main italic mb-2">The Route</h2>
                <p className="text-text-dim text-[10px] font-bold uppercase tracking-widest font-ui">
                  Grouped by Metro Line for Easy Days
                </p>
              </div>

              <div className="space-y-2.5">
                {TIMELINE_DATA.map((item, idx) => {
                  const isActive = idx === activePhaseIdx;
                  return (
                    <button
                      type="button"
                      key={item.phase}
                      onClick={() => setActivePhaseIdx(idx)}
                      className={`w-full min-h-[56px] text-left p-4 md:p-5 rounded-2xl transition-all flex items-center justify-between border cursor-pointer active:scale-[0.99] ${
                        isActive
                          ? "bg-accent border-accent text-black shadow-lg lg:translate-x-1"
                          : "bg-card-bg border-border-main text-text-dim hover:border-accent/50 hover:text-text-main"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`p-2 rounded-xl border shrink-0 ${
                            isActive
                              ? "bg-black/15 border-black/15 text-black"
                              : "bg-bg border-border-main text-accent"
                          }`}
                        >
                          <item.icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <span
                            className={`text-[9px] font-bold uppercase tracking-widest block mb-0.5 ${
                              isActive ? "text-black/80" : "text-accent"
                            }`}
                          >
                            Stop 0{item.phase}
                          </span>
                          <span className="font-bold text-xs md:text-sm font-sans block leading-tight truncate">
                            {item.title.includes(":") ? item.title.split(": ")[1] : item.title}
                          </span>
                        </div>
                      </div>
                      <Plus size={14} className={`shrink-0 ml-2 ${isActive ? "opacity-100" : "opacity-40"}`} />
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
                  className="bg-card-bg border border-border-main p-6 sm:p-8 md:p-14 rounded-[1.75rem] md:rounded-[2.5rem] min-h-[380px] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-6 md:mb-8 pb-5 md:pb-6 border-b border-border-main">
                      <div>
                        <h3 className="text-2xl md:text-4xl font-serif text-text-main italic mb-2 leading-snug">
                          {activePhase.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-accent text-[10px] font-bold uppercase tracking-widest font-ui">
                          <Milestone size={12} />
                          {activePhase.sub}
                        </div>
                      </div>
                      <div className="h-11 w-11 md:h-12 md:w-12 shrink-0 rounded-xl bg-bg border border-border-main flex items-center justify-center text-lg font-bold italic text-accent font-serif">
                        {activePhase.phase}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim mb-2 font-ui">
                          Field Notes &amp; Map Pins
                        </span>
                        <p className="text-text-main text-base md:text-lg leading-relaxed font-sans">
                          {formatInlineText(activePhase.narrative)}
                        </p>
                      </div>

                      <div className="pt-2">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim mb-3 font-ui">
                          Highlights
                        </span>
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

                  <div className="mt-10 pt-5 border-t border-border-main flex items-center justify-between text-xs text-text-dim uppercase tracking-widest font-ui">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-accent" /> New Delhi Circuit
                    </span>
                    <span className="text-accent font-bold">Active Route</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Ledger & Financial Blueprint Section */}
        <section id="ledger" className="mb-20 md:mb-32">
          <div className="bg-card-bg border border-border-main rounded-[1.75rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-16 overflow-hidden">
            <h2 className="text-3xl md:text-5xl font-serif italic text-text-main mb-4 md:mb-6">Trip Ledger</h2>
            <p className="text-text-dim leading-relaxed mb-8 md:mb-12 text-sm md:text-base max-w-2xl">
              An estimated 2-night / 3-day budget of <span className="text-text-main font-semibold">₹8,500</span> per person covering Delhi Metro travel, iconic cafes, street food, and ticketed monuments.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {LEDGER_CATEGORIES.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-bg border border-border-main hover:border-accent/50 p-5 md:p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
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
              <div className="bg-bg border-2 border-accent/40 p-5 md:p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-card-bg border border-border-main text-accent">
                      <Receipt size={20} />
                    </div>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest font-ui bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/25">
                      Budget Friendly
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-accent uppercase tracking-widest font-ui mb-2">
                    Estimated Total
                  </h3>
                  <p className="text-xs text-text-dim font-sans leading-relaxed">
                    Day-trippers without a hotel spend roughly ₹3,500 covering Metro, food, and tickets.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border-main flex justify-between items-end">
                  <span className="text-2xl font-bold text-text-main font-mono">₹8,500</span>
                  <span className="text-[10px] text-accent tracking-wider uppercase font-bold font-ui">
                    Per Person
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FULL BLOG GUIDES LINK */}
        <DestinationBlogLinkCard
          blogPostId="top-10-places-to-visit-in-delhi"
          destinationLabel="Delhi, India"
          onOpenBlog={onOpenBlog}
        />

        {onOpenBlog && (
          <section className="mb-16 md:mb-20">
            <h2 className="text-2xl md:text-3xl font-serif italic text-text-main mb-5">
              All 4 Delhi Field Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {DELHI_QUICK_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => onOpenBlog(guide.id)}
                  className="min-h-[52px] px-4 py-3.5 rounded-xl bg-card-bg border border-border-main hover:border-accent text-left flex items-center gap-3 text-sm font-medium text-text-main hover:text-accent transition-colors cursor-pointer active:scale-[0.99]"
                >
                  <BookOpen size={16} className="text-accent shrink-0" />
                  <span>{guide.label}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <TripUtilityBar tripId="delhi-2025" tripTitle="Delhi Heritage & Food Trail" />
        <TripCopyBanner destination="New Delhi (Akshardham, Qutub Minar, Bangla Sahib & CP)" />

        {/* Social Connection Footer Panel */}
        <section className="bg-card-bg border border-border-main rounded-[1.75rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-5xl font-bold text-text-main font-serif italic mb-4">
                Social <br />
                <span className="text-accent not-italic font-normal">Handles</span>
              </h2>
              <h3 className="text-lg font-medium text-text-main mb-2 font-serif">
                Stay connected with Khilesh
              </h3>
              <p className="text-text-dim leading-relaxed text-xs md:text-sm max-w-lg font-sans">
                Follow photo frames, cafe stops, and Delhi street reels across Instagram and YouTube.
              </p>
            </div>

            <div className="lg:col-span-5 w-full space-y-4">
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-accent block font-ui">
                Active Channels
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="https://www.instagram.com/mr.khilesh__/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Follow Khilesh Sammal Delhi travel reels on Instagram @mr.khilesh__"
                  className="min-h-[56px] bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-accent/50 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-amber-400 to-amber-200 p-2.5 rounded-xl text-black">
                    <Instagram size={16} />
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-text-dim group-hover:text-accent transition-colors font-ui">
                      Instagram
                    </span>
                    <span className="block text-text-main font-semibold text-xs">@mr.khilesh__</span>
                  </div>
                </a>

                <a
                  href="https://www.youtube.com/c/KhileshSammalVlogs2125"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Watch Khilesh Sammal Delhi travel vlogs on YouTube"
                  className="min-h-[56px] bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-accent/50 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-red-500 to-red-400 p-2.5 rounded-xl text-white">
                    <Youtube size={16} />
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-text-dim group-hover:text-red-500 transition-colors font-ui">
                      YouTube
                    </span>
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
          <SocialShareButtons title="Delhi Heritage & Food Trail — Lens & Latitude" />
        </div>
      </div>
    </div>
  );
});

DelhiExpeditionView.displayName = "DelhiExpeditionView";
