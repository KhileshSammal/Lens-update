import { memo } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/**
 * Thin fixed reading/scroll progress bar along the top edge of the viewport
 * using GPU-composited scaleX with smooth spring inertia.
 */
export const ScrollProgressBar = memo(() => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent/90 z-[120] pointer-events-none print:hidden"
    />
  );
});

ScrollProgressBar.displayName = "ScrollProgressBar";
