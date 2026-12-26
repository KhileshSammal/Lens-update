import { memo } from "react";
import { motion } from "motion/react";
import { AppView } from "../utils/routerSeo";

interface FooterProps {
  /** Navigates to one of the legal/policy sub-views */
  onNavigate: (view: AppView) => void;
  /** Optional handler to open the signed-in account / saved routes / admin console modal */
  onOpenAccount?: () => void;
}

// Declarative list of footer links so FAQ & legal pages stay consistent and easy to maintain
const POLICY_LINKS: ReadonlyArray<{ view: AppView; href: string; label: string; title: string }> = [
  { view: "faq", href: "/faq", label: "FAQs", title: "Frequently Asked Questions — Lens & Latitude" },
  { view: "privacy-policy", href: "/privacy-policy", label: "Privacy Policy", title: "Privacy Policy — Lens & Latitude" },
  { view: "terms-of-use", href: "/terms-of-use", label: "Terms of Use", title: "Terms of Use — Lens & Latitude" },
  { view: "disclaimer", href: "/disclaimer", label: "Disclaimer", title: "Travel & Photography Disclaimer — Lens & Latitude" },
  { view: "shipping-policy", href: "/shipping-policy", label: "Shipping Policy", title: "Shipping Policy — Lens & Latitude Travel Outpost" },
  { view: "return-policy", href: "/return-policy", label: "7-Day Return Policy", title: "7-Day Return Policy — Lens & Latitude Travel Outpost" },
];

/**
 * Compact global Footer displaying copyright notice, crawlable legal/policy links,
 * and a quiet account/saved-routes trigger removed from the public top navigation bar.
 */
export const Footer = memo(({ onNavigate, onOpenAccount }: FooterProps) => (
  <footer className="bg-card-bg pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] border-t border-border-main print:hidden">
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center text-[11px] text-text-dim uppercase tracking-widest font-ui font-semibold gap-4 text-center"
    >
      <p>
        &copy; <time dateTime="2026">2026</time> Khilesh Sammal · Lens &amp; Latitude
      </p>

      <nav aria-label="Legal and Policies" className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:gap-6">
        {POLICY_LINKS.map((link) => (
          <a
            key={link.view}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(link.view);
            }}
            title={link.title}
            className="min-h-[44px] inline-flex items-center px-1 hover:text-accent transition-colors cursor-pointer whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
        {onOpenAccount && (
          <button
            type="button"
            onClick={onOpenAccount}
            className="min-h-[44px] inline-flex items-center px-1 hover:text-accent transition-colors cursor-pointer whitespace-nowrap uppercase tracking-widest font-ui font-semibold"
          >
            Account
          </button>
        )}
      </nav>
    </motion.div>
  </footer>
));

Footer.displayName = "Footer";
