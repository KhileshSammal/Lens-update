import { useState, useMemo, useCallback, memo } from "react";
import { motion } from "motion/react";
import { Search, ChevronDown, HelpCircle, Sparkles, Tag, X } from "lucide-react";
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
      className="w-full flex justify-between items-center p-5 sm:p-6 md:p-7 text-left focus:outline-none cursor-pointer group"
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
  "Platform & Philosophy",
  "Photography & Gear",
  "Travel & Planning",
  "Copyright & Collaborations",
] as const;

// Pre-build lowercase search strings once at module load so typing in the search bar stays fast
const INDEXED_FAQS = FAQS.map((faq) => ({
  faq,
  searchText: `${faq.q} ${faq.a}`.toLowerCase(),
}));

/**
 * FAQSection Component:
 * Searchable & filterable FAQ accordion paired with a slow-travel glossary,
 * regional route comparison table, and 5-step trip planning checklist.
 */
export const FAQSection = memo(() => {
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

  return (
    <section id="faq" className="py-16 md:py-28 px-4 sm:px-6 lg:px-8 w-full max-w-[92%] 2xl:max-w-[1440px] mx-auto">
      <div className="w-full">
        {/* Header Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 md:mb-14 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-ui font-bold text-[10px] md:text-xs uppercase tracking-widest mb-4">
            <Sparkles size={13} className="text-accent" />
            <span>Field Knowledge Hub</span>
          </div>

          <h2 id="faq-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight leading-tight mb-4 text-text-main">
            Frequently Asked <span className="italic text-accent">Questions</span>
          </h2>

          <p className="text-text-dim text-sm sm:text-base md:text-lg font-sans leading-relaxed max-w-2xl mx-auto">
            Plain answers about trip budgets, phone gear, photo edits, image rights, and brand work on Lens &amp; Latitude.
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
              placeholder="Search travel FAQs, gear, visas, itineraries..."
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
          <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 pt-1 overflow-x-auto no-scrollbar pb-1">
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
              <div key={faq.q}>
                <FAQItem 
                  faq={faq} 
                  index={i} 
                  isOpen={openIndex === i} 
                  onToggle={() => handleToggle(i)} 
                />
              </div>
            ))
          ) : (
            <div className="text-center py-14 border border-dashed border-border-main rounded-2xl bg-card-bg text-text-dim text-sm space-y-2">
              <HelpCircle size={32} className="mx-auto text-accent/60 mb-2" />
              <p className="font-semibold text-text-main">No matching FAQ entries found</p>
              <p className="text-xs text-text-dim">
                Try searching for keywords like "gear", "visa", "editing", or "collaborations".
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

        {/* Expedition Reference: Definitions (<dl>), Comparison Table (<table>), & Planning Steps (<ol>) */}
        <div className="mt-16 md:mt-24 max-w-5xl mx-auto space-y-12 border-t border-border-main pt-12 md:pt-16">
          {/* 1. Key Travel Terms Definition List */}
          <div>
            <h3 id="travel-glossary" className="text-2xl sm:text-3xl font-serif text-text-main mb-6">
              Slow-Travel Field Glossary
            </h3>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card-bg border border-border-main rounded-2xl p-6">
                <dt className="font-serif text-lg font-bold text-accent mb-2">Slow Travel</dt>
                <dd className="text-sm text-text-dim font-sans leading-relaxed">
                  Slow travel is a way of exploring one area in depth rather than rushing across cities. You use local trains, stay in small homes, and follow daily town rhythms for real cultural notes.
                </dd>
              </div>
              <div className="bg-card-bg border border-border-main rounded-2xl p-6">
                <dt className="font-serif text-lg font-bold text-accent mb-2">Lightroom Film Presets</dt>
                <dd className="text-sm text-text-dim font-sans leading-relaxed">
                  Lightroom presets refer to saved color and tone rules made to keep phone travel photos clean. Each profile tunes bright skies and deep street shadows without fake color swaps.
                </dd>
              </div>
              <div className="bg-card-bg border border-border-main rounded-2xl p-6">
                <dt className="font-serif text-lg font-bold text-accent mb-2">Kumaon Himalayan Loop</dt>
                <dd className="text-sm text-text-dim font-sans leading-relaxed">
                  The Kumaon Himalayan loop refers to a mountain road route linking Kathgodam, Nainital, and caves like Patal Bhuvaneshwar. Cool pine ridges and stone shrines make it a rewarding week-long trip.
                </dd>
              </div>
              <div className="bg-card-bg border border-border-main rounded-2xl p-6">
                <dt className="font-serif text-lg font-bold text-accent mb-2">E-Visa Pre-Clearance</dt>
                <dd className="text-sm text-text-dim font-sans leading-relaxed">
                  E-Visa pre-clearance is a web entry pass approved prior to boarding your flight. Submitting hotel details and return tickets early cuts airport wait times in Thailand, Malaysia, and Vietnam.
                </dd>
              </div>
            </dl>
          </div>

          {/* 2. Route & Budget Comparison Table */}
          <div>
            <h3 id="route-comparison" className="text-2xl sm:text-3xl font-serif text-text-main mb-3">
              India &amp; Southeast Asia Route Comparison
            </h3>
            <p className="text-sm text-text-dim font-sans mb-5 leading-relaxed">
              Use this road summary to match your trip days, rough rupee budget, and clean weather window before booking flights.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-border-main bg-card-bg">
              <table className="w-full text-left border-collapse text-sm font-sans">
                <thead>
                  <tr className="border-b border-border-main text-[11px] uppercase tracking-wider font-ui text-accent">
                    <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold">Destination Route</th>
                    <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold">Ideal Duration</th>
                    <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold">Estimated Budget</th>
                    <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold">Best Season</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-main/60 text-text-dim">
                  <tr>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-text-main">Uttarakhand &amp; Patal Bhuvaneshwar</td>
                    <td className="py-3.5 px-4 sm:px-6">5 – 7 Days</td>
                    <td className="py-3.5 px-4 sm:px-6">₹12,000 – ₹18,000</td>
                    <td className="py-3.5 px-4 sm:px-6">Mar–Jun &amp; Oct–Dec</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-text-main">Phuket &amp; Southern Thailand</td>
                    <td className="py-3.5 px-4 sm:px-6">5 Days</td>
                    <td className="py-3.5 px-4 sm:px-6">₹45,000 – ₹65,000</td>
                    <td className="py-3.5 px-4 sm:px-6">November – April</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-text-main">Malaysia (KL &amp; Penang)</td>
                    <td className="py-3.5 px-4 sm:px-6">6 – 7 Days</td>
                    <td className="py-3.5 px-4 sm:px-6">₹50,000 – ₹75,000</td>
                    <td className="py-3.5 px-4 sm:px-6">December – April</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-text-main">Vietnam Classic Route</td>
                    <td className="py-3.5 px-4 sm:px-6">9 Days</td>
                    <td className="py-3.5 px-4 sm:px-6">₹65,000 – ₹85,000</td>
                    <td className="py-3.5 px-4 sm:px-6">October – April</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-text-main">Kerala Backwaters &amp; Munnar</td>
                    <td className="py-3.5 px-4 sm:px-6">6 – 8 Days</td>
                    <td className="py-3.5 px-4 sm:px-6">₹22,000 – ₹35,000</td>
                    <td className="py-3.5 px-4 sm:px-6">September – March</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. How-To Ordered Steps */}
          <div className="bg-card-bg border border-border-main rounded-2xl p-6 sm:p-8">
            <h3 id="how-to-plan-slow-travel-expedition" className="text-2xl sm:text-3xl font-serif text-text-main mb-4">
              How to Plan a Slow-Travel Expedition
            </h3>
            <p className="text-sm text-text-dim font-sans mb-5 leading-relaxed">
              Follow these five practical steps to map a relaxed, budget-safe trip across India or Southeast Asia.
            </p>
            <ol className="list-decimal pl-5 sm:pl-6 space-y-3 text-sm sm:text-base text-text-dim font-sans leading-relaxed">
              <li>
                <strong className="text-text-main font-semibold">Pick one connected region:</strong> Focus on two nearby towns linked by short train rides instead of flying every two days.
              </li>
              <li>
                <strong className="text-text-main font-semibold">Submit digital entry forms early:</strong> Check visa rules and online arrival cards seven days before departure and keep offline copies.
              </li>
              <li>
                <strong className="text-text-main font-semibold">Set a clear rupee budget:</strong> Split flights from daily cash for local food, shared taxis, homestays, and boat passes.
              </li>
              <li>
                <strong className="text-text-main font-semibold">Carry light phone-first gear:</strong> Pack one cabin bag and shoot on an iPhone 16 Pro in soft dawn light to stay fast on hills and ferries.
              </li>
              <li>
                <strong className="text-text-main font-semibold">Leave flexible mid-trip gaps:</strong> Book your first two nights ahead of time so you can stay longer at quiet beaches or hill towns.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
});

FAQSection.displayName = "FAQSection";

