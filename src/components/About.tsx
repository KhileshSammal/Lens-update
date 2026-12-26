import { memo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PenTool, ArrowRight } from "lucide-react";

interface AboutProps {
  /** Opens the full author biography page */
  onReadBio: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Editorial "About The Editor" homepage section introducing Khilesh Sammal.
 * Uses responsive order utilities so the portrait appears above the copy on mobile
 * and beside it on desktop screens.
 */
export const About = memo(({ onReadBio }: AboutProps) => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
  <section
    ref={sectionRef}
    id="about"
    className="py-12 md:py-32 grid md:grid-cols-2 gap-7 md:gap-16 items-center w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12"
  >
    {/* Left column (desktop): Author summary + link to full bio */}
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
      className="order-2 md:order-1"
    >
      <span className="text-accent uppercase tracking-widest text-[10px] md:text-xs font-bold mb-4 flex items-center gap-2 font-ui">
        <PenTool size={14} /> The Editor
      </span>
      <h2 id="about-heading" className="text-3xl md:text-6xl font-serif mb-5 md:mb-8 leading-tight">Travel stories told from the open road.</h2>
      <p className="text-text-dim leading-relaxed text-base md:text-lg mb-6">
        Khilesh Sammal is a travel writer and photographer behind Lens &amp; Latitude. After work stints at Cognizant and Google from <time dateTime="2024">2024</time> to <time dateTime="2025">2025</time>, he builds slow travel routes across India and Asia. Every story shares clear maps, true costs, and travel photography from real expeditions.
      </p>
      {/* Uses a real "/bio" href for search crawlers while routing smoothly in React */}
      <a 
        href="/bio"
        onClick={(e) => {
          e.preventDefault();
          onReadBio();
        }}
        title="Read Khilesh Sammal's full bio and photography philosophy"
        className="min-h-[44px] inline-flex items-center gap-2 border-b-2 border-accent pb-1 text-xs md:text-sm uppercase tracking-widest font-bold font-ui hover:text-accent transition-colors cursor-pointer"
      >
        Read Full Bio <ArrowRight size={14} aria-hidden="true" />
      </a>
    </motion.div>

    {/* Right column (desktop): Lazy-loaded editorial portrait with subtle scroll parallax & hover zoom */}
    <motion.div 
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
      style={prefersReducedMotion ? undefined : { y: imageY }}
      className="relative order-1 md:order-2 overflow-hidden rounded-sm group will-change-transform"
    >
      <img 
        src="/assets/aistudio/Khilesh_Sammal__Explore__Learn__Grow_7e517c2e.png" 
        width={1672}
        height={941}
        className="shadow-2xl w-full h-auto object-cover border border-border-main/60 rounded-sm group-hover:scale-105 transition-transform duration-1000" 
        alt="Khilesh Sammal — Marketing, Travel, Technology & Storytelling | Lens & Latitude" 
        title="Khilesh Sammal — Travel Storyteller & Editor of Lens & Latitude"
        loading="lazy"
        decoding="async"
      />
    </motion.div>
  </section>
  );
});

About.displayName = "About";
