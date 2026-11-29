import { memo } from "react";
import { SOCIAL_LINKS } from "../constants";
import { AppView } from "../utils/routerSeo";

interface HeroProps {
  /** Optional SPA router callback so internal links switch views without a full browser reload */
  onNavigate?: (view: AppView, targetHash?: string) => void;
}

/**
 * Full-bleed homepage Hero banner featuring the brand title, subtitle lockup,
 * and quick icon links to Instagram, YouTube, and the Photography Portfolio.
 */
export const Hero = memo(({ onNavigate }: HeroProps) => (
  <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden bg-[#0c0c0e] always-dark text-white">
    {/* Background mountain photograph with a dark vertical gradient overlay for text contrast */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1596642240875-da7d44fe845f?auto=format&fit=crop&w=1920&q=80&fm=webp" 
        width={1920}
        height={1080}
        className="w-full h-full object-cover opacity-60" 
        alt="Dramatic mountain landscape and mist representing global travel expeditions" 
        title="Dramatic mountain landscape — Lens & Latitude Global Travel Expeditions"
        fetchPriority="high"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#0c0c0e]"></div>
    </div>
    
    {/* Centered display headline and social/portfolio icon bar */}
    <div className="relative z-10 text-center px-5 sm:px-6 max-w-4xl">
      <h1 id="hero-heading" className="text-4xl sm:text-6xl md:text-8xl font-serif italic mb-3 sm:mb-4 text-white drop-shadow-2xl text-balance">
        Lens &amp; Latitude
      </h1>
      <div role="doc-subtitle" className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.22em] sm:tracking-[0.35em] text-[#ffcc00] font-bold font-ui">
        DOCUMENTING THE UNSEEN — <time dateTime="2025">2025</time> - ∞
      </div>
      
      <div className="mt-7 sm:mt-8 md:mt-10 flex justify-center gap-3 sm:gap-6 md:gap-8 text-white">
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
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2.5 text-white hover:text-[#ffcc00] hover:scale-110 transition-all duration-200 rounded-full"
            >
              <social.icon size={24} aria-hidden="true" />
              <span className="sr-only">
                {isExternal ? `Follow Lens & Latitude on ${social.label}` : `Explore Lens & Latitude ${social.label} Portfolio`}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  </section>
));

Hero.displayName = "Hero";
