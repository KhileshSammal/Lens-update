import React, { memo } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Compass, Sparkles, Clock, MapPin, Camera } from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";

interface ExploringSoonViewProps {
  locationName: string;
  subtitle: string;
  bgImage: string;
  category: string;
  expectedDate?: string;
  onBackToHome: () => void;
}

/**
 * ExploringSoonView Component:
 * Clean, minimal single-page view displayed when selecting upcoming locations
 * such as Mulki, Andaman, Philippines, and Nepal.
 */
export const ExploringSoonView = memo(({
  locationName,
  subtitle,
  bgImage,
  category,
  expectedDate = "Upcoming Expedition",
  onBackToHome
}: ExploringSoonViewProps) => {
  return (
    <div className="min-h-screen bg-bg text-text-main relative overflow-hidden font-sans selection:bg-amber-400 selection:text-black pt-24 pb-32 transition-colors duration-300">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        {/* Navigation Back Header */}
        <motion.div 
          initial={{ y: -8 }}
          animate={{ y: 0 }}
          className="flex flex-wrap justify-between items-center gap-4 mb-12 pb-6 border-b border-border-main"
        >
          <button 
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 group text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Journeys
          </button>
          
          <SocialShareButtons title={`${locationName} Expedition Preview — Lens & Latitude`} variant="minimal" />
        </motion.div>

        {/* Hero Card */}
        <motion.div 
          initial={{ scale: 0.98 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden mb-12 aspect-[16/9] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark shadow-2xl"
        >
          <img 
            src={bgImage} 
            width={1920}
            height={1080}
            alt={`Upcoming expedition preview for ${locationName} — ${subtitle}`} 
            title={`${locationName} — ${subtitle} Upcoming Expedition Preview`}
            className="w-full h-full object-cover brightness-[0.75]"
            loading="eager"
          decoding="async"
          fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-[1px] w-8 bg-amber-400/60" />
              <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-amber-400 font-ui">
                {subtitle}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold font-serif text-white tracking-tight leading-tight mb-3">
              {locationName}
            </h1>

            <p className="text-zinc-200 text-sm md:text-base font-normal max-w-xl">
              Photographic field notes, itinerary maps, and travel blueprints currently being assembled.
            </p>
          </div>
        </motion.div>

        {/* Exploring Soon Content Box */}
        <motion.div 
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card-bg border border-border-main rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-sm"
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-accent mb-6">
            <Compass size={32} aria-hidden="true" />
          </div>

          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent font-ui block mb-2">
            Field Dispatch In Progress
          </span>

          <h2 className="text-3xl md:text-5xl font-serif text-text-main font-bold mb-4">
            Exploring Soon
          </h2>

          <p className="text-text-dim text-base md:text-lg max-w-lg mx-auto leading-relaxed mb-8 font-sans">
            We are currently curating raw street photographs, accommodation reviews, local food recommendations, and complete day-by-day itineraries for <strong className="text-text-main font-semibold">{locationName}</strong>.
          </p>

          <div className="inline-flex items-center gap-3 bg-bg border border-border-main px-6 py-3 rounded-full text-xs font-mono text-text-main mb-8">
            <Clock size={14} className="text-accent" />
            <span>Expected Release: <strong className="text-accent">{expectedDate}</strong></span>
          </div>

          <div className="pt-8 border-t border-border-main flex flex-wrap justify-center items-center gap-6 text-xs text-text-dim font-ui mb-8">
            <span className="flex items-center gap-1.5"><MapPin size={12} className="text-accent" /> On-Ground Verification</span>
            <span className="flex items-center gap-1.5"><Camera size={12} className="text-accent" /> High-Res Photography Index</span>
            <span className="flex items-center gap-1.5"><Sparkles size={12} className="text-accent" /> Curated Budget Blueprints</span>
          </div>

          <div className="pt-6 border-t border-border-main flex flex-col sm:flex-row justify-between items-center gap-4">
            <button 
              onClick={onBackToHome}
              className="min-h-[44px] inline-flex items-center gap-2 text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to Journeys
            </button>
            <SocialShareButtons title={`${locationName} Expedition Preview — Lens & Latitude`} />
          </div>
        </motion.div>

        {/* CUSTOM ITINERARY PLANNER PROMO */}
        <TripCopyBanner destination={locationName} />
      </div>
    </div>
  );
});

ExploringSoonView.displayName = "ExploringSoonView";
