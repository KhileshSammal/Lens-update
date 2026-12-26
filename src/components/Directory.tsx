import { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { TRIPS } from "../constants";

interface DirectoryProps {
  /** Called with the clicked trip's numeric ID to open its destination guide */
  onSelectTrip: (id: number) => void;
}

const DIRECTORY_FILTERS = ["all", "international", "india"] as const;
const UPCOMING_TRIP_IDS = new Set([10, 11, 12, 13]);

/**
 * Directory Component:
 * Editorial expedition index featuring the newest trip in a dominant 2x2 slot,
 * followed by a crisp 4-column rounded card grid and hairline-divided upcoming routes.
 */
export const Directory = memo(({ onSelectTrip }: DirectoryProps) => {
  const [filter, setFilter] = useState<(typeof DIRECTORY_FILTERS)[number]>("all");

  const { completedTrips, upcomingTrips } = useMemo(() => {
    const completed = TRIPS.filter((t) => !UPCOMING_TRIP_IDS.has(t.id));
    const upcoming = TRIPS.filter((t) => UPCOMING_TRIP_IDS.has(t.id));
    return {
      completedTrips: filter === "all" ? completed : completed.filter((t) => t.category === filter),
      upcomingTrips: filter === "all" ? upcoming : upcoming.filter((t) => t.category === filter),
    };
  }, [filter]);

  return (
    <section id="directory" className="py-12 md:py-24 bg-card-bg border-y border-border-main">
      {/* Section Heading & Category Underline Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 md:mb-12 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-6"
      >
        <div>
          <p className="text-accent text-xs sm:text-sm font-ui font-medium mb-2">
            Field Directory
          </p>
          <h2 id="directory-heading" className="text-3xl md:text-5xl font-serif text-text-main leading-tight text-balance">
            Travel Expeditions &amp; Routes
          </h2>
          <p className="text-text-dim mt-2 text-sm font-sans max-w-xl">
            Day-by-day itineraries, honest budgets, and Google Maps pins sorted newest first.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium font-ui overflow-x-auto pb-1 no-scrollbar border-b border-border-main/60 md:border-b-0">
          {DIRECTORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`min-h-[44px] inline-flex items-center whitespace-nowrap transition-colors duration-200 border-b-2 cursor-pointer shrink-0 ${
                filter === cat
                  ? "text-text-main border-accent font-semibold"
                  : "border-transparent text-text-dim hover:text-text-main"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Asymmetric Completed Expeditions Grid */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {completedTrips.map((trip, index) => {
              const isFeatured = index === 0;
              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index, 6) * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  key={trip.id}
                  onClick={() => onSelectTrip(trip.id)}
                  className={`relative bg-black group overflow-hidden rounded-xl always-dark cursor-pointer ${
                    isFeatured
                      ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[320px]"
                      : "aspect-[4/3] sm:aspect-[4/5]"
                  }`}
                >
                  <img
                    src={trip.img}
                    width={isFeatured ? 900 : 600}
                    height={isFeatured ? 750 : 750}
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-700 group-hover:scale-[1.03]"
                    alt={`Expedition cover photograph of ${trip.title} - ${trip.subtitle}`}
                    title={`${trip.title} — ${trip.subtitle} Travel Expedition`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/35 to-transparent">
                    <p className="text-xs text-[#f5b727] font-ui font-medium mb-1.5">
                      {trip.subtitle}
                    </p>
                    <h3
                      id={`trip-heading-${trip.id}`}
                      className={`font-serif text-white leading-tight mb-3 text-balance ${
                        isFeatured ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"
                      }`}
                    >
                      {trip.title}
                    </h3>
                    <a
                      href={trip.link}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSelectTrip(trip.id);
                      }}
                      aria-label={`Read ${trip.title} itinerary — ${trip.subtitle}`}
                      title={`Read ${trip.title} — ${trip.subtitle}`}
                      className="text-xs sm:text-sm font-ui font-medium text-white/95 hover:text-[#f5b727] transition-colors inline-flex items-center gap-1.5 w-fit border-b border-white/40 group-hover:border-[#f5b727] pb-0.5"
                    >
                      <span>{isFeatured ? "Read featured itinerary" : "Read itinerary"}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Upcoming Routes as clean hairline-divided editorial rows */}
        {upcomingTrips.length > 0 && (
          <div className="mt-12 md:mt-16 pt-8 border-t border-border-main">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
              <h3 id="directory-next-chapter" className="text-xl font-serif text-text-main">
                Upcoming routes
              </h3>
              <p className="text-xs font-sans text-text-dim tabular-nums">
                Planned for <time dateTime="2027">2027</time>
              </p>
            </div>
            <div className="divide-y divide-border-main border-t border-b border-border-main">
              {upcomingTrips.map((trip, idx) => (
                <motion.a
                  key={trip.id}
                  href={trip.link}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTrip(trip.id);
                  }}
                  className="group min-h-[56px] flex items-center justify-between gap-4 py-4 px-1 hover:text-accent transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3 min-w-0">
                    <span className="text-base font-serif text-text-main group-hover:text-accent transition-colors truncate">
                      {trip.title}
                    </span>
                    <span className="hidden sm:inline text-border-main" aria-hidden="true">·</span>
                    <span className="text-xs sm:text-sm font-sans text-text-dim truncate">
                      {trip.subtitle}
                    </span>
                  </div>
                  <ArrowRight
                    size={15}
                    className="text-text-dim group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

Directory.displayName = "Directory";
