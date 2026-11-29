import { memo } from "react";
import { AppView } from "../utils/routerSeo";

interface FooterProps {
  /** Navigates to one of the legal/policy sub-views */
  onNavigate: (view: AppView) => void;
}

// Declarative list of footer policy pages so links stay consistent and easy to maintain
const POLICY_LINKS: ReadonlyArray<{ view: AppView; href: string; label: string; title: string }> = [
  { view: "privacy-policy", href: "/privacy-policy", label: "Privacy Policy", title: "Privacy Policy — Lens & Latitude" },
  { view: "terms-of-use", href: "/terms-of-use", label: "Terms of Use", title: "Terms of Use — Lens & Latitude" },
  { view: "disclaimer", href: "/disclaimer", label: "Disclaimer", title: "Travel & Photography Disclaimer — Lens & Latitude" },
  { view: "shipping-policy", href: "/shipping-policy", label: "Shipping Policy", title: "Shipping Policy — Lens & Latitude Travel Outpost" },
  { view: "return-policy", href: "/return-policy", label: "7-Day Return Policy", title: "7-Day Return Policy — Lens & Latitude Travel Outpost" },
];

/**
 * Compact global Footer displaying copyright notice and crawlable legal/policy links.
 */
export const Footer = memo(({ onNavigate }: FooterProps) => (
  <footer className="bg-card-bg pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] px-4 sm:px-6 lg:px-8 border-t border-border-main/50">
    <div className="w-full max-w-[92%] 2xl:max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-text-dim/80 uppercase tracking-widest font-ui font-bold gap-4 text-center">
      <p>&copy; <time dateTime="2026">2026</time> KHILESH SAMMAL • LENS &amp; LATITUDE. ALL RIGHTS RESERVED.</p>

      {/* Each link keeps a real href for SEO/SSR while navigating via SPA on click */}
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
            className="min-h-[44px] inline-flex items-center px-1 hover:text-amber-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  </footer>
));

Footer.displayName = "Footer";

