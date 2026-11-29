import { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Calendar, Eye } from "lucide-react";
import { TRIPS } from "../constants";

interface DirectoryProps {
  /** Called with the clicked trip's numeric ID to open its destination guide */
  onSelectTrip: (id: number) => void;
}

const DIRECTORY_FILTERS = ["all", "international", "india"] as const;

/**
 * Directory Component:
 * Displays filterable destination expedition cards ("All", "International", "India").
 * Wrapped in React.memo so parent cart/theme updates do not re-render the grid.
 */
export const Directory = memo(({ onSelectTrip }: DirectoryProps) => {
  const [filter, setFilter] = useState<(typeof DIRECTORY_FILTERS)[number]>("all");

  // Re-filter the trip list only when the active category tab changes
  const filteredTrips = useMemo(
    () => (filter === "all" ? TRIPS : TRIPS.filter((t) => t.category === filter)),
    [filter]
  );

  return (
    <section id="directory" className="py-16 md:py-24 bg-card-bg">
      {/* Section Heading & Category Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="px-4 sm:px-6 lg:px-8 mb-10 md:mb-12 w-full max-w-[92%] 2xl:max-w-[1440px] mx-auto"
      >
        <h2 id="directory-heading" className="text-3xl md:text-5xl font-serif mb-2">
          Travel Expeditions &amp; Routes
        </h2>
        <p className="text-accent mb-8 text-xs md:text-sm italic flex items-center gap-2 font-ui font-semibold">
          <Compass size={14} /> Real trips, road guides, and daily plans across India and Asia.
        </p>

        <div className="flex items-center space-x-5 sm:space-x-6 text-xs font-bold font-ui uppercase tracking-widest overflow-x-auto pb-1 no-scrollbar">
          {DIRECTORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`min-h-[44px] inline-flex items-center whitespace-nowrap transition-all hover:text-accent border-b-2 cursor-pointer shrink-0 ${
                filter === cat ? "text-accent border-accent" : "border-transparent text-text-dim"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Responsive Destination Grid (1 col mobile -> 5 cols ultra-wide desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-0.5 bg-border-main border-y border-border-main">
        {/* Upcoming Expedition Teaser Tile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative aspect-[4/5] bg-card-bg flex items-center justify-center text-center p-4 sm:p-6"
        >
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-accent/30 flex items-center justify-center mb-2 sm:mb-4">
              <Calendar className="text-accent" size={16} />
            </div>
            <h3 id="directory-next-chapter" className="text-base sm:text-xl font-serif text-text-main">
              The Next Chapter
            </h3>
            <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-accent mt-1 sm:mt-2 font-ui font-bold">
              <time dateTime="2026-07">Dropping Q3 2026</time>
            </p>
          </div>
        </motion.div>

        {/* Filtered Expedition Cards */}
        <AnimatePresence mode="popLayout">
          {filteredTrips.map((trip) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              key={trip.id}
              className="relative aspect-[4/5] bg-black group overflow-hidden always-dark"
            >
              <img
                src={trip.img}
                width={600}
                height={750}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                alt={`Expedition cover photograph of ${trip.title} - ${trip.subtitle}`}
                title={`${trip.title} — ${trip.subtitle} Travel Expedition`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              {/* Bottom gradient overlay holding location subtitle, title, and action link */}
              <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end bg-gradient-to-t from-black via-black/10 to-transparent">
                <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.3em] mb-1 text-accent font-bold font-ui">
                  {trip.subtitle}
                </span>
                <h3 id={`trip-heading-${trip.id}`} className="text-base sm:text-xl font-serif mb-2 sm:mb-4 leading-tight text-white">
                  {trip.title}
                </h3>
                <a
                  href={trip.link}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTrip(trip.id);
                  }}
                  aria-label={`Explore ${trip.title} travel expedition — ${trip.subtitle}`}
                  title={`Explore ${trip.title} — ${trip.subtitle} Travel Guide`}
                  className="min-h-[44px] px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] font-bold font-ui uppercase tracking-widest border border-white/40 hover:bg-white hover:text-black transition-all w-fit inline-flex items-center gap-2 cursor-pointer text-left"
                >
                  Explore {trip.title} <Eye size={14} className="shrink-0" />
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
});

Directory.displayName = "Directory";
