import { useState, useMemo, useCallback, memo } from "react";
import { motion } from "motion/react";
import { Search, ChevronDown, HelpCircle, Sparkles, Tag, X, ArrowLeft } from "lucide-react";
import { FAQS } from "../constants";

/**
 * Single expandable FAQ row using CSS grid-row transitions so open/close animations
 * stay smooth without triggering layout thrashing or hiding answers from crawlers.
 */
const FAQItem = memo(({ 
  faq, 
  index, 
  isOpen, 
  onToggle 
}: { 
  faq: { q: string; a: string; category?: string }; 
  index: number; 
  isOpen: boolean; 
  onToggle: () => void; 
}) => (
  <div 
    className={`border rounded-2xl overflow-hidden transition-all duration-300 bg-card-bg ${
      isOpen 
        ? "border-accent/60 shadow-lg ring-1 ring-accent/20" 
        : "border-border-main hover:border-accent/40 hover:shadow-md"
    }`}
  >
    <button 
      type="button"
      onClick={onToggle}
      className="w-full flex justify-between items-center p-4 sm:p-6 md:p-7 text-left focus:outline-none cursor-pointer group"
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${index + 1}`}
    >
      <div className="flex items-start gap-3.5 sm:gap-4.5 pr-4 flex-1">
        <span className={`text-base sm:text-lg md:text-xl font-serif font-bold transition-colors shrink-0 mt-0.5 ${
          isOpen ? "text-accent" : "text-accent/80 group-hover:text-accent"
        }`}>
          {String(index + 1).padStart(2, "0")}.
        </span>

        <div className="flex flex-col gap-1.5 flex-1">
          {faq.category && (
            <div className="flex items-center gap-1.5">
              <Tag size={11} className="text-accent" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-accent font-bold font-ui">
                {faq.category}
              </span>
            </div>
          )}
          <h3
            id={`faq-question-${index + 1}`}
            className={`font-serif text-base sm:text-lg md:text-xl font-semibold leading-snug transition-colors text-text-main ${
              isOpen ? "text-accent" : "group-hover:text-accent"
            }`}
          >
            {faq.q}
          </h3>
        </div>
      </div>

      <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
        isOpen 
          ? "bg-accent text-black rotate-180 shadow-sm" 
          : "bg-bg/80 border border-border-main text-text-dim group-hover:text-text-main group-hover:border-accent/40"
      }`}>
        <ChevronDown size={17} />
      </div>
    </button>

    <div
      id={`faq-answer-${index + 1}`}
      aria-hidden={!isOpen}
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
      }`}
    >
      <div className="overflow-hidden">
        <div className="px-5 sm:px-6 md:px-7 pb-6 sm:pb-7 pt-2 border-t border-border-main/60">
          <div className="pl-0 sm:pl-9">
            <p className="text-text-dim leading-relaxed text-sm sm:text-base font-sans antialiased">
              {faq.a}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
));

FAQItem.displayName = "FAQItem";

const FAQ_CATEGORIES = [
  "All",
  "Travel Preparation",
  "Photography & Gear",
  "Travel & Planning",
  "Platform & Philosophy",
  "Copyright & Collaborations",
] as const;

// Pre-build lowercase search strings once at module load so typing in the search bar stays fast
const INDEXED_FAQS = FAQS.map((faq) => ({
  faq,
  searchText: `${faq.q} ${faq.a}`.toLowerCase(),
}));

interface FAQSectionProps {
  /** Renders as a standalone /faq page with H1 heading, extra top offset, and back link */
  asPage?: boolean;
  /** Optional SPA navigation callback for returning home from the standalone FAQ page */
  onBackToHome?: () => void;
}

/**
 * FAQSection Component:
 * Searchable & filterable FAQ accordion used on the dedicated /faq page and sub-views.
 */
export const FAQSection = memo(({ asPage = false, onBackToHome }: FAQSectionProps) => {
  // Open the first FAQ item by default; store null when all items are collapsed
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = FAQ_CATEGORIES;

  // Match both selected category pill and optional keyword query
  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INDEXED_FAQS.filter(({ faq, searchText }) => {
      const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
      const matchesSearch = !q || searchText.includes(q);
      return matchesCategory && matchesSearch;
    }).map(({ faq }) => faq);
  }, [selectedCategory, searchQuery]);

  // Toggle an accordion row open/closed without recreating the handler per render
  const handleToggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  const HeadingTag = asPage ? "h1" : "h2";

  return (
    <section
      id="faq"
      className={`${
        asPage ? "pt-24 sm:pt-28 md:pt-32 pb-16 md:pb-28 min-h-screen" : "py-12 md:py-28"
      } w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12`}
    >
      <div className="w-full">
        {asPage && onBackToHome && (
          <div className="mb-8 max-w-5xl mx-auto">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 text-xs font-ui font-bold uppercase tracking-widest text-text-dim hover:text-accent transition-colors cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>
          </div>
        )}

        {/* Header Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-ui font-bold text-[10px] md:text-xs uppercase tracking-widest mb-4">
            <Sparkles size={13} className="text-accent" />
            <span>Field Knowledge Hub</span>
          </div>

          <HeadingTag id="faq-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight leading-tight mb-4 text-text-main">
            Frequently Asked <span className="italic text-accent">Questions</span>
          </HeadingTag>

          <p className="text-text-dim text-sm sm:text-base md:text-lg font-sans leading-relaxed max-w-2xl mx-auto">
            Plain answers on currency exchange, visa requirements, photography gear rules, packing, trip budgets, and image rights on Lens &amp; Latitude.
          </p>
        </motion.div>

        {/* Filter Controls Bar (Search input + Category pills) */}
        <div className="mb-8 md:mb-12 space-y-4 max-w-4xl mx-auto">
          {/* Search Box */}
          <div className="relative max-w-lg mx-auto">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim pointer-events-none" />
            <input
              type="text"
              name="faqSearch"
              placeholder="Search currency, visas, drones, gear, packing, or itineraries..."
              aria-label="Search frequently asked travel questions"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[46px] bg-card-bg border border-border-main rounded-full pl-11 pr-12 py-3 text-xs sm:text-sm text-text-main placeholder-text-dim/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-sm"
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-text-dim hover:text-text-main rounded-full hover:bg-border-main/30 transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Categories Filter Buttons */}
          <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 pt-1 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIndex(null);
                }}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold font-ui transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0 ${
                  selectedCategory === cat 
                    ? "bg-accent text-black font-extrabold shadow-md hover:bg-amber-300" 
                    : "bg-card-bg text-text-dim hover:text-text-main border border-border-main hover:border-accent/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <FAQItem 
                  faq={faq} 
                  index={i} 
                  isOpen={openIndex === i} 
                  onToggle={() => handleToggle(i)} 
                />
              </motion.div>
            ))
          ) : (
            <div className="text-center py-14 border border-dashed border-border-main rounded-2xl bg-card-bg text-text-dim text-sm space-y-2">
              <HelpCircle size={32} className="mx-auto text-accent/60 mb-2" />
              <p className="font-semibold text-text-main">No matching FAQ entries found</p>
              <p className="text-xs text-text-dim">
                Try searching for keywords like "currency", "visa", "drone", "gear", or "packing".
              </p>
              <button 
                type="button"
                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-ui font-bold text-xs uppercase tracking-wider hover:bg-accent/20 transition-all cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

FAQSection.displayName = "FAQSection";

