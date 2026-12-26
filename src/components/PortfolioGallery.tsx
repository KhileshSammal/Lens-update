import React, { useState, useMemo, useCallback, useEffect, useRef, memo } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "motion/react";
import { X, ChevronLeft, ChevronRight, Camera, MapPin, ZoomIn, Play } from "lucide-react";
import { ALL_GALLERY_PHOTOS, ALL_CAPTURES_PHOTOS, GalleryItem, GALLERY_LOCATIONS } from "../gallery";

// Re-export type for compatibility
export type Photo = GalleryItem;
export const SEED_PHOTOS = ALL_GALLERY_PHOTOS;

const isVideo = (item: GalleryItem) =>
  item.type === "video" || item.url.endsWith(".mp4") || item.url.endsWith(".webm") || item.url.includes("/video/");

// Pre-build location filter pills and ImageGallery JSON-LD once at module load
const FILTERS = [
  { id: "all", label: "All Captures" },
  ...GALLERY_LOCATIONS.map((category) => ({
    id: category,
    label: category,
  })),
];

const GALLERY_JSON_LD_HTML = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "The Gallery Suite — Travel Expeditions",
  description: "Visual chronicles, high-resolution photography, and documentary by Khilesh Sammal.",
  image: ALL_GALLERY_PHOTOS.map((item) => ({
    "@type": item.type === "video" ? "VideoObject" : "ImageObject",
    name: item.title,
    contentUrl: item.url.startsWith("http") ? item.url : `https://lensandlattitude.in${item.url}`,
    description: item.seoDescription || item.alt,
    caption: item.caption,
    contentLocation: {
      "@type": "Place",
      name: item.location,
    },
  })),
}).replace(/</g, "\\u003c");

interface PortfolioGalleryProps {
  /** Renders h1 when viewed standalone on /portfolio and h2 when embedded on the homepage */
  headingAs?: "h1" | "h2";
}

export const PortfolioGallery = memo(({ headingAs = "h2" }: PortfolioGalleryProps) => {
  const HeadingTag = headingAs;
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items from curated gallery photos and index positions for O(1) lightbox lookup
  const { filteredPhotos, photoIndexById } = useMemo(() => {
    const list =
      activeFilter === "all"
        ? ALL_CAPTURES_PHOTOS
        : ALL_GALLERY_PHOTOS.filter((photo) => photo.category === activeFilter);
    const indexMap = new Map<string, number>();
    for (let i = 0; i < list.length; i += 1) {
      indexMap.set(list[i].id, i);
    }
    return { filteredPhotos: list, photoIndexById: indexMap };
  }, [activeFilter]);

  // Handle lightbox controls via O(1) Map lookup
  const handleOpenLightbox = useCallback(
    (id: string) => {
      const index = photoIndexById.get(id);
      if (index !== undefined) {
        setLightboxIndex(index);
      }
    },
    [photoIndexById]
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  // Functional updaters avoid rebuilding callbacks (and re-attaching keydown listeners) on every slide
  const handleNext = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
  }, [filteredPhotos.length]);

  const handlePrev = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStartX(e.changedTouches[0]?.clientX ?? null);
  }, []);
  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX === null) return;
      const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      if (Math.abs(deltaX) > 45) {
        if (deltaX < 0) handleNext();
        else handlePrev();
      }
      setTouchStartX(null);
    },
    [touchStartX, handleNext, handlePrev]
  );

  // Keyboard navigation while lightbox is open (only runs when open/closed state changes)
  const isLightboxOpen = lightboxIndex !== null;
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, handleNext, handlePrev, handleCloseLightbox]);

  // Lock background page scrolling while the lightbox overlay is open and restore prior overflow
  useEffect(() => {
    if (!isLightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  // Active photo metadata for lightbox
  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glowLeftY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const glowRightY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section ref={sectionRef} id="gallery" className="py-14 md:py-24 bg-[#07090b] relative overflow-hidden">
      {/* JSON-LD for rich image indexing (pre-serialized once at module load) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: GALLERY_JSON_LD_HTML }}
      />

      {/* Decorative ambient background glows with gentle scroll parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: glowLeftY }}
        className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none will-change-transform"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: glowRightY }}
        className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] rounded-full bg-emerald-500/5 blur-[140px] pointer-events-none will-change-transform"
      />

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 bg-zinc-900/80 border border-white/5 px-3 py-1.5 rounded-full">
            <Camera size={12} className="text-amber-400" />
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-amber-400 font-ui">
              Visual Chronicle
            </span>
          </div>
          <HeadingTag id="gallery-suite-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif text-white font-bold tracking-tight mb-3 md:mb-4 leading-tight">
            Travel <span className="text-amber-50 font-normal italic">Photography</span> Suite
          </HeadingTag>
          <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed">
            Real street frames, high peaks, and quiet coasts from our global expeditions.
          </p>
        </motion.div>

        {/* Location Changing Bar — single-row scrollable on mobile, sticky on md+ */}
        <div className="relative md:sticky md:top-20 z-30 flex justify-center mb-7 md:mb-12 px-0 sm:px-2">
          <div className="backdrop-blur-md bg-zinc-950/90 border border-white/10 p-1.5 rounded-2xl shadow-2xl flex flex-nowrap md:flex-wrap gap-1 items-center justify-start md:justify-center max-w-full overflow-x-auto snap-x snap-mandatory no-scrollbar">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  type="button"
                  key={filter.id}
                  id={`gallery-filter-${filter.id.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setActiveFilter(filter.id)}
                  aria-label={`Filter gallery by ${filter.label}`}
                  className={`min-h-[44px] px-3.5 sm:px-4 py-2 text-xs font-semibold font-ui tracking-wide rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-amber-400 text-black font-extrabold shadow-md"
                      : "text-zinc-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredPhotos.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 max-w-6xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo) => (
                <motion.div
                  key={photo.id}
                  id={`gallery-item-${photo.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 15 }}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900 shadow-xl hover:border-amber-400/40 cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:shadow-amber-400/5 flex flex-col"
                  onClick={() => handleOpenLightbox(photo.id)}
                >
                  {/* Media Container */}
                  <div className="relative w-full aspect-[4/5] bg-zinc-950 overflow-hidden">
                    {isVideo(photo) ? (
                      <video
                        src={photo.url}
                        poster={photo.thumbnailUrl}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={photo.url}
                        width={800}
                        height={1000}
                        alt={photo.alt}
                        title={`${photo.title} — ${photo.location} Travel Photography`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (photo.fallbackUrl && target.src !== photo.fallbackUrl) {
                            target.src = photo.fallbackUrl;
                          }
                        }}
                      />
                    )}

                    {/* Media Type Badge */}
                    <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-20 flex gap-1.5">
                      {isVideo(photo) ? (
                        <span className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-black/75 backdrop-blur-md border border-white/15 rounded-full text-[9px] sm:text-[10px] font-bold text-red-400 uppercase tracking-wider font-ui shadow-md">
                          Video
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-black/75 backdrop-blur-md border border-white/15 rounded-full text-[9px] sm:text-[10px] font-bold text-amber-400 uppercase tracking-wider font-ui shadow-md">
                          Photo
                        </span>
                      )}
                    </div>

                    {/* Hover Quick Action (visible affordance on touch devices) */}
                    <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 bg-black/70 backdrop-blur-sm p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border border-white/15 opacity-85 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-20 shadow-lg">
                      {isVideo(photo) ? (
                        <Play size={13} className="text-white fill-white/30 sm:w-[15px] sm:h-[15px]" />
                      ) : (
                        <ZoomIn size={13} className="text-white sm:w-[15px] sm:h-[15px]" />
                      )}
                    </div>

                    {/* Interactive Bottom Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-5">
                      <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-amber-400 font-bold mb-0.5 sm:mb-1 flex items-center gap-1 sm:gap-1.5 font-ui">
                        <MapPin size={10} className="shrink-0 sm:w-[11px] sm:h-[11px]" />
                        <span className="truncate">{photo.location}</span>
                      </span>
                      <h3 id={`gallery-item-title-${photo.id}`} className="text-xs sm:text-base font-serif font-semibold text-white leading-snug tracking-wide line-clamp-2">
                        {photo.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:p-8 always-dark overflow-y-auto"
            onClick={handleCloseLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Close Button */}
            <button
              type="button"
              id="close-lightbox-btn"
              onClick={handleCloseLightbox}
              className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 md:top-6 md:right-6 z-50 min-w-[48px] min-h-[48px] md:min-w-[44px] md:min-h-[44px] p-3 rounded-full bg-white/15 border border-white/20 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer shadow-lg flex items-center justify-center"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Prev Trigger */}
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                id="prev-lightbox-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 z-50 min-w-[48px] min-h-[48px] md:min-w-[44px] md:min-h-[44px] p-3 rounded-full bg-white/15 border border-white/20 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer shadow-lg flex items-center justify-center"
                aria-label="Previous media item"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            {/* Next Trigger */}
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                id="next-lightbox-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 z-50 min-w-[48px] min-h-[48px] md:min-w-[44px] md:min-h-[44px] p-3 rounded-full bg-white/15 border border-white/20 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer shadow-lg flex items-center justify-center"
                aria-label="Next media item"
              >
                <ChevronRight size={22} />
              </button>
            )}

            {/* Mobile Lightbox Position Counter */}
            {filteredPhotos.length > 1 && (
              <div
                aria-live="polite"
                className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 md:hidden z-50 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-ui font-semibold text-white tabular-nums backdrop-blur-md"
              >
                {lightboxIndex + 1} / {filteredPhotos.length}
              </div>
            )}

            {/* Media Content Box */}
            <div
              className="relative w-full max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {isVideo(currentPhoto) ? (
                <motion.video
                  key={currentPhoto.id}
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 180 }}
                  src={currentPhoto.url}
                  poster={currentPhoto.thumbnailUrl}
                  className="max-w-full max-h-[52vh] md:max-h-[65vh] object-contain rounded-2xl border border-white/15 shadow-2xl bg-zinc-950"
                  controls
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                />
              ) : (
                <motion.img
                  key={currentPhoto.id}
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 180 }}
                  src={currentPhoto.url}
                  width={1200}
                  height={900}
                  alt={currentPhoto.alt}
                  title={`${currentPhoto.title} — ${currentPhoto.location} Travel Photography`}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[52vh] md:max-h-[65vh] object-contain rounded-2xl border border-white/15 shadow-2xl bg-zinc-950"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (currentPhoto.fallbackUrl && target.src !== currentPhoto.fallbackUrl) {
                      target.src = currentPhoto.fallbackUrl;
                    }
                  }}
                    loading="lazy"
                    decoding="async"
                  />
              )}

              {/* Lightbox Details */}
              <div className="mt-4 sm:mt-5 w-full text-center text-white max-w-xl bg-zinc-900/90 backdrop-blur-md p-3.5 sm:p-5 rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] tracking-[0.2em] font-ui uppercase font-bold text-amber-400 mb-1 sm:mb-1.5">
                  <MapPin size={12} />
                  <span>{currentPhoto.location}</span>
                </div>

                <h3 id="gallery-lightbox-title" className="text-base sm:text-lg md:text-xl font-serif text-white leading-tight font-semibold mb-1.5 sm:mb-2">
                  {currentPhoto.title}
                </h3>

                {currentPhoto.caption && (
                  <p className="text-xs md:text-sm text-zinc-300 font-light leading-relaxed line-clamp-3 md:line-clamp-none">
                    {currentPhoto.caption}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

PortfolioGallery.displayName = "PortfolioGallery";
