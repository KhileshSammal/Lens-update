import { memo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SOCIAL_LINKS } from "../constants";
import { AppView } from "../utils/routerSeo";

interface HeroProps {
  /** Optional SPA router callback so internal links switch views without a full browser reload */
  onNavigate?: (view: AppView, targetHash?: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Full-bleed homepage Hero banner featuring the brand title, subtitle lockup,
 * and quick icon links to Instagram, YouTube, and the Photography Portfolio.
 */
export const Hero = memo(({ onNavigate }: HeroProps) => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  return (
  <section
    ref={heroRef}
    className="relative w-full bg-[#0c0c0e] always-dark text-white overflow-hidden"
  >
    {/* Uncropped panoramic banner matching exact 1422×590 natural aspect ratio, flush to top edge */}
    <div className="relative w-full aspect-[1422/590] overflow-hidden">
      <motion.img 
        src="/assets/aistudio/banner__13851478.png" 
        width={1422}
        height={590}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="w-full h-full object-cover object-center block select-none" 
        alt="Coastal island travel collage featuring snorkeling mask, wooden pier boat, and ocean horizon — Lens & Latitude" 
        title="Lens & Latitude — Coastal Island Expeditions Banner"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      {/* Gentle bottom-edge vignette on sm+ only so the bright banner stays vivid and un-muddied */}
      <div className="hidden sm:block absolute inset-0 bg-gradient-to-b from-transparent via-black/15 to-black/55 pointer-events-none" />
    </div>

    {/* Single semantic headline, tagline & original bare icons: stacked beneath banner on mobile, overlaid cleanly on sm+ */}
    <motion.div
      style={prefersReducedMotion ? undefined : { y: contentParallaxY, opacity: contentOpacity }}
      className="relative sm:absolute sm:inset-0 sm:pt-[56px] lg:pt-[72px] z-10 flex flex-col items-center justify-center text-center px-4 py-7 sm:py-0 sm:px-6 bg-[#0c0c0e] sm:bg-transparent will-change-transform"
    >
      <motion.h1
        id="hero-heading"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.12, ease: EASE_OUT_EXPO }}
        className="text-[2.25rem] sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif italic leading-[1.08] mb-2.5 sm:mb-2 md:mb-3 text-white text-balance sm:[text-shadow:0_4px_20px_rgba(0,0,0,0.92),0_2px_6px_rgba(0,0,0,0.98)]"
      >
        Lens &amp; Latitude
      </motion.h1>
      <motion.div
        role="doc-subtitle"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT_EXPO }}
        className="text-[10px] sm:text-[11px] md:text-xs lg:text-sm uppercase tracking-[0.22em] sm:tracking-[0.28em] md:tracking-[0.35em] text-[#ffcc00] font-bold font-ui sm:[text-shadow:0_2px_10px_rgba(0,0,0,0.98),0_1px_4px_rgba(0,0,0,1)]"
      >
        DOCUMENTING THE UNSEEN — <time dateTime="2025">2025</time> - ∞
      </motion.div>
      
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.38, ease: EASE_OUT_EXPO }}
        className="mt-5 md:mt-7 lg:mt-9 flex justify-center gap-4 sm:gap-6 md:gap-8 text-white"
      >
        {SOCIAL_LINKS.map((social) => {
          const isExternal = social.href.startsWith("http");
          // Internal placeholder links ("#") point to "/portfolio" for SEO, then route via SPA on click
          const resolvedHref = social.href === "#" ? "/portfolio" : social.href;
          return (
            <a 
              key={social.label}
              href={resolvedHref} 
              onClick={
                !isExternal && onNavigate
                  ? (e) => {
                      e.preventDefault();
                      onNavigate("portfolio");
                    }
                  : undefined
              }
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={isExternal ? `Follow Lens & Latitude on ${social.label}` : `Explore Lens & Latitude ${social.label} Portfolio`}
              title={isExternal ? `Follow Lens & Latitude on ${social.label}` : `Explore Lens & Latitude ${social.label} Portfolio`}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2.5 text-white hover:text-[#ffcc00] hover:scale-110 transition-all duration-200 rounded-full sm:drop-shadow-[0_2px_6px_rgba(0,0,0,0.98)]"
            >
              <social.icon size={24} strokeWidth={2.2} aria-hidden="true" />
              <span className="sr-only">
                {isExternal ? `Follow Lens & Latitude on ${social.label}` : `Explore Lens & Latitude ${social.label} Portfolio`}
              </span>
            </a>
          );
        })}
      </motion.div>
    </motion.div>
  </section>
  );
});

Hero.displayName = "Hero";
