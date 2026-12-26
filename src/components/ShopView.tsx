import React, {
  useState,
  useMemo,
  useDeferredValue,
  memo,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Search,
  Eye,
  Compass,
  X,
  Star,
  MessageSquare,
  Send,
  CheckCircle2,
  MapPin,
  Camera,
  Zap,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  postBlogCommentInDb,
  subscribePostComments,
  type DbBlogComment,
} from "../services/database";

interface ShopItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  img: string;
  category: "journals" | "presets" | "guides" | "consultation";
  testedAt: string;
  features: string[];
  durationOrFormat: string;
}

interface ParsedShopReview {
  id: string;
  author: string;
  rating: number | null;
  date: string;
  comment: string;
  verified: boolean;
}

const SHOP_PRODUCTS: ShopItem[] = [
  {
    id: "travel-diary",
    name: "The Slow-Travel Field Journal",
    subtitle: "Notion workspace & printable logbook",
    description:
      "A practical logbook for independent travelers. Track light conditions, cafe pins, cultural notes, daily expenses, and photo settings. Includes both printable PDF spreads and an offline-ready Notion template.",
    price: 999,
    img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "journals",
    testedAt: "Kumaon Himalayas & Southeast Asia",
    features: [
      "Daily observation and itinerary log templates",
      "Offline mobile Notion workspace with map pin fields",
      "Photo metadata and lighting notes sheet",
      "Printable A5 and A4 PDF spread formats",
    ],
    durationOrFormat: "Notion + Printable PDF",
  },
  {
    id: "photo-presets",
    name: "Signature 35mm Cinematic Presets",
    subtitle: "10 mobile & desktop Lightroom presets",
    description:
      "Color profiles tuned over real mountain trails and tropical coasts. Balanced highlights, natural skin tones, and calm greens calibrated for iPhone 16 Pro RAW and travel photos.",
    price: 1499,
    img: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "presets",
    testedAt: "Phuket, Ha Long & Western Ghats",
    features: [
      "10 Desktop (.XMP) and Mobile (.DNG) profiles",
      "Tuned for natural skin tones and calm greens",
      "One-tap setup in free Lightroom Mobile app",
      "Includes short exposure and tone guide PDF",
    ],
    durationOrFormat: "10 .DNG & .XMP Files",
  },
  {
    id: "digital-map",
    name: "Secret Overlooks & Waypoints Map",
    subtitle: "120+ curated Google Maps pins",
    description:
      "Skip guesswork with lifetime access to 120+ verified Google Maps locations—quiet sunrise spots, local cafes, trailheads, viewpoints, and budget-friendly stays.",
    price: 699,
    img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "guides",
    testedAt: "Uttarakhand, Kerala, Goa & Thailand",
    features: [
      "120+ Google Maps pins across 6 regions",
      "Timing and lighting notes on each location",
      "One-tap open in Google Maps on iOS & Android",
      "Updated when access or routes change",
    ],
    durationOrFormat: "Google Maps List",
  },
  {
    id: "itinerary-guide",
    name: "The 80-Page Expedition Blueprint",
    subtitle: "Step-by-step routes & transit notes",
    description:
      "An offline companion covering realistic drive times, bus and bike rental pickups, local etiquette tips, and daily transit schedules for first-time and solo travelers.",
    price: 499,
    img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "guides",
    testedAt: "Thailand, Malaysia & Northern India",
    features: [
      "Day-by-day timing with realistic buffer hours",
      "Train, bus, ferry, and rental contacts",
      "Google Maps links and emergency checklists",
      "Downloadable offline PDF for phone & tablet",
    ],
    durationOrFormat: "Offline PDF",
  },
  {
    id: "ultimate-ebook",
    name: "The Art of Slow Travel & Field Craft",
    subtitle: "150-page independent travel handbook",
    description:
      "A plain-language playbook covering 7kg one-bag packing, finding fair flight prices, picking well-located stays, and shooting strong travel frames on a smartphone.",
    price: 799,
    img: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "guides",
    testedAt: "India & Southeast Asia Routes",
    features: [
      "150+ pages of practical travel advice",
      "7kg carry-on packing lists for warm & cold trips",
      "iPhone framing and natural-light composition notes",
      "Includes PDF and EPUB reading editions",
    ],
    durationOrFormat: "PDF & EPUB",
  },
  {
    id: "budget-tracker",
    name: "Expedition Budget & Expense Ledger",
    subtitle: "Multi-currency Notion & Sheets planner",
    description:
      "Plan multi-country trips without spreadsheet stress. Includes currency conversion formulas, cash tracking, daily food logs, and pre-departure booking totals.",
    price: 299,
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "journals",
    testedAt: "Multi-Country Overland Trips",
    features: [
      "Automatic exchange formulas for 20+ currencies",
      "Daily spend and per-person split tracking",
      "Pre-trip visa, eSIM, and insurance checklists",
      "Works in both Notion and Google Sheets",
    ],
    durationOrFormat: "Notion & Sheets",
  },
  {
    id: "packing-checklist",
    name: "Ultra-Light 7kg Packing Blueprint",
    subtitle: "Carry-on checklist for budget airlines",
    description:
      "A streamlined packing checklist tailored for strict 7kg airline limits across humid coasts and cool hills, grouped by clothing, electronics, and essentials.",
    price: 199,
    img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "journals",
    testedAt: "Budget Flights Across SE Asia",
    features: [
      "Item weight breakdown for 7kg carry-on limits",
      "Simple layering guide for mixed climates",
      "Charger, power bank, and adapter checklist",
      "Printable one-page departure card",
    ],
    durationOrFormat: "PDF & Notion",
  },
  {
    id: "itinerary-planning",
    name: "Bespoke Expedition Itinerary Curation",
    subtitle: "Custom day-by-day trip plan for your dates",
    description:
      "Get a custom day-by-day route matched to your dates, group size, pace, and budget—complete with Google Maps pins, transit options, and vetted stay areas.",
    price: 3999,
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "consultation",
    testedAt: "India, Thailand, Vietnam & Malaysia",
    features: [
      "Custom daily schedule with realistic transit times",
      "Stay area and hotel shortlist with Maps links",
      "Transport, visa, eSIM, and budget breakdown",
      "Delivered as an easy-to-share digital guide",
    ],
    durationOrFormat: "Custom Digital Plan",
  },
  {
    id: "visa-consultation",
    name: "Independent Traveler Visa Strategy",
    subtitle: "Document review & cover letter help",
    description:
      "Prepare tourist visa documents cleanly with a line-by-line review of your application checklist, tailored cover letter structure, and realistic itinerary formatting.",
    price: 2499,
    img: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "consultation",
    testedAt: "Schengen, UK, Japan & SE Asia",
    features: [
      "Document checklist and proof-of-funds review",
      "Tailored cover letter template",
      "Embassy-ready day-by-day itinerary draft",
      "Email follow-up until submission",
    ],
    durationOrFormat: "1-on-1 Review",
  },
  {
    id: "travel-coaching",
    name: "1-on-1 Explorer Strategy Session",
    subtitle: "30-minute video call",
    description:
      "A focused 30-minute call with Khilesh Sammal to review your draft route, trim unnecessary expenses, check transit connections, or answer photography and packing questions.",
    price: 1999,
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80&fm=webp",
    category: "consultation",
    testedAt: "Live Video Call",
    features: [
      "30-minute Google Meet or Zoom call",
      "Live Q&A on route, budget, and logistics",
      "Short written summary with key links afterward",
      "Practical advice tailored to your dates",
    ],
    durationOrFormat: "30-Min Video Call",
  },
];

const SHOP_CATEGORIES = [
  { id: "all", label: `All (${SHOP_PRODUCTS.length})` },
  { id: "journals", label: "Journals & Tools" },
  { id: "presets", label: "Presets" },
  { id: "guides", label: "Guides & Maps" },
  { id: "consultation", label: "1-on-1 Planning" },
] as const;

const INDEXED_SHOP_PRODUCTS = SHOP_PRODUCTS.map((product) => ({
  product,
  searchText: [
    product.name,
    product.subtitle,
    product.description,
    product.testedAt,
    ...product.features,
  ]
    .join(" ")
    .toLowerCase(),
}));

const SHOP_JSON_LD_HTML = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Lens & Latitude — Digital Guides, Presets & Planning",
  numberOfItems: SHOP_PRODUCTS.length,
  itemListElement: SHOP_PRODUCTS.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "Product",
      name: item.name,
      image: item.img,
      description: item.description,
      sku: `LL-${item.id.toUpperCase()}`,
      brand: {
        "@type": "Brand",
        name: "Lens & Latitude",
      },
      offers: {
        "@type": "Offer",
        url: "https://lensandlattitude.in/shop",
        priceCurrency: "INR",
        price: item.price.toString(),
        priceValidUntil: "2027-12-31",
        itemCondition: "https://schema.org/NewCondition",
        availability: "https://schema.org/InStock",
      },
    },
  })),
}).replace(/</g, "\\u003c");

function parseShopCommentToReview(row: DbBlogComment): ParsedShopReview {
  const match = row.comment.match(/^\[rating:([1-5])\/5\]\s*([\s\S]*)$/);
  return {
    id: row.id,
    author: row.authorName,
    rating: match ? Number(match[1]) : null,
    date: row.dateLabel,
    comment: match ? match[2].trim() : row.comment,
    verified: Boolean(row.authorUid),
  };
}

interface ShopViewProps {
  onBackToHome: () => void;
  onAddToCart: (item: { name: string; price: number; img: string }) => void;
  onOpenCheckout: () => void;
  cartCount: number;
}

export const ShopView = memo(
  ({ onBackToHome, onAddToCart, onOpenCheckout, cartCount }: ShopViewProps) => {
    const { user } = useAuth();
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const deferredSearchQuery = useDeferredValue(searchQuery);
    const [selectedProduct, setSelectedProduct] = useState<ShopItem | null>(null);
    const [addedItemName, setAddedItemName] = useState<string | null>(null);

    // Real Supabase-backed review state (zero hardcoded sample reviews)
    const [reviews, setReviews] = useState<ParsedShopReview[]>([]);
    const [reviewsLoading, setReviewsLoading] = useState(false);
    const [showAddReviewForm, setShowAddReviewForm] = useState(false);
    const [newReviewAuthor, setNewReviewAuthor] = useState("");
    const [newReviewRating, setNewReviewRating] = useState(5);
    const [newReviewComment, setNewReviewComment] = useState("");
    const [reviewSubmitting, setReviewSubmitting] = useState(false);
    const [reviewError, setReviewError] = useState("");
    const [reviewSuccess, setReviewSuccess] = useState("");

    useEffect(() => {
      if (!selectedProduct) return;
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setSelectedProduct(null);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedProduct]);

    useEffect(() => {
      if (!selectedProduct) {
        setReviews([]);
        setShowAddReviewForm(false);
        setReviewError("");
        setReviewSuccess("");
        return;
      }

      if (user?.displayName && !newReviewAuthor) {
        setNewReviewAuthor(user.displayName);
      }

      setReviewsLoading(true);
      setReviewError("");
      setReviewSuccess("");

      const unsubscribe = subscribePostComments(
        `shop-${selectedProduct.id}`,
        (rows) => {
          setReviews(rows.map(parseShopCommentToReview));
          setReviewsLoading(false);
        },
        () => {
          setReviews([]);
          setReviewsLoading(false);
        }
      );

      return () => unsubscribe();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedProduct?.id, user?.displayName]);

    const ratedReviews = useMemo(
      () => reviews.filter((r): r is ParsedShopReview & { rating: number } => r.rating !== null),
      [reviews]
    );

    const averageRating = useMemo(() => {
      if (ratedReviews.length === 0) return null;
      const sum = ratedReviews.reduce((acc, rev) => acc + rev.rating, 0);
      return (sum / ratedReviews.length).toFixed(1);
    }, [ratedReviews]);

    const toastTimerRef = useRef<number | null>(null);
    useEffect(() => {
      return () => {
        if (toastTimerRef.current !== null) {
          window.clearTimeout(toastTimerRef.current);
        }
      };
    }, []);

    const handleAddReviewSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedProduct || reviewSubmitting) return;
      const author = newReviewAuthor.trim();
      const body = newReviewComment.trim();
      if (!author || body.length < 3) {
        setReviewError("Please enter your name and at least a short review.");
        return;
      }

      setReviewSubmitting(true);
      setReviewError("");
      setReviewSuccess("");
      try {
        await postBlogCommentInDb({
          postId: `shop-${selectedProduct.id}`,
          authorName: author,
          authorUid: user?.emailVerified ? user.uid : null,
          comment: `[rating:${newReviewRating}/5] ${body}`,
        });
        setNewReviewComment("");
        setNewReviewRating(5);
        setShowAddReviewForm(false);
        setReviewSuccess("Thanks — your review has been posted.");
      } catch (err: unknown) {
        setReviewError(
          err instanceof Error
            ? err.message
            : "Reviews require Supabase to be configured. Please try again later."
        );
      } finally {
        setReviewSubmitting(false);
      }
    };

    const filteredProducts = useMemo(() => {
      const q = deferredSearchQuery.toLowerCase().trim();
      return INDEXED_SHOP_PRODUCTS.filter(({ product, searchText }) => {
        const matchCategory = selectedCategory === "all" || product.category === selectedCategory;
        if (!q) return matchCategory;
        return matchCategory && searchText.includes(q);
      }).map(({ product }) => product);
    }, [selectedCategory, deferredSearchQuery]);

    const handleAddToCartWithFeedback = useCallback(
      (item: ShopItem) => {
        onAddToCart({
          name: item.name,
          price: item.price,
          img: item.img,
        });
        setAddedItemName(item.name);
        if (toastTimerRef.current !== null) {
          window.clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = window.setTimeout(() => {
          setAddedItemName(null);
          toastTimerRef.current = null;
        }, 2500);
      },
      [onAddToCart]
    );

    return (
      <div className="min-h-screen bg-bg text-text-main pt-24 pb-28">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: SHOP_JSON_LD_HTML }}
        />

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          {/* Top bar */}
          <div className="flex justify-between items-center mb-10 pb-5 border-b border-border-main gap-4">
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[44px] inline-flex items-center gap-2 text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer group"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
              <span>Back Home</span>
            </button>

            {cartCount > 0 && (
              <button
                type="button"
                onClick={onOpenCheckout}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-accent text-zinc-950 font-bold font-ui text-xs uppercase tracking-wider hover:opacity-90 transition-opacity rounded-lg cursor-pointer tabular-nums"
              >
                <ShoppingBag size={14} aria-hidden="true" />
                <span>Cart ({cartCount})</span>
              </button>
            )}
          </div>

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-accent uppercase tracking-[0.22em] text-xs font-semibold mb-3 font-ui">
              Digital Guides, Presets &amp; Planning
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight leading-tight mb-4 text-balance">
              Travel Shop &amp; <span className="italic text-text-dim">Resources.</span>
            </h1>
            <p className="text-text-dim font-sans text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Lightweight templates, Lightroom profiles, Google Maps pin lists, and custom trip
              planning built directly from real India and Southeast Asia trips.
            </p>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
            {[
              {
                icon: Compass,
                title: "Field-Tested",
                desc: "Built from real routes across India, Thailand, Vietnam, and Malaysia.",
              },
              {
                icon: Zap,
                title: "Digital Delivery",
                desc: "Notion templates, printable PDFs, Maps lists, and Lightroom files.",
              },
              {
                icon: Camera,
                title: "Direct Author",
                desc: "Every guide, preset, and map list is maintained by Khilesh Sammal.",
              },
              {
                icon: RefreshCw,
                title: "Clear Updates",
                desc: "Route notes and Google Maps pins refreshed when details change.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="p-4 sm:p-5 rounded-xl border border-border-main bg-card-bg flex flex-col gap-2"
              >
                <div className="flex items-center gap-2 text-accent">
                  <pillar.icon size={16} aria-hidden="true" />
                  <span className="font-ui font-semibold text-xs text-text-main">
                    {pillar.title}
                  </span>
                </div>
                <p className="text-xs text-text-dim font-sans leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Category Tabs & Search */}
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 justify-between items-stretch lg:items-center bg-card-bg border border-border-main p-3 sm:p-4 rounded-xl mb-8 sm:mb-10">
            <div className="flex flex-nowrap sm:flex-wrap gap-1.5 w-full lg:w-auto overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              {SHOP_CATEGORIES.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors font-ui cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCategory === tab.id
                      ? "bg-accent text-zinc-950 font-bold"
                      : "bg-bg text-text-dim hover:text-text-main border border-border-main"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim pointer-events-none"
                size={15}
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search guides, presets, formats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] sm:min-h-[40px] bg-bg border border-border-main focus:border-accent focus:outline-none py-2 pl-10 pr-11 text-sm font-sans text-text-main rounded-lg placeholder-text-dim/60 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-text-dim hover:text-text-main cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-card-bg border border-border-main rounded-xl px-4">
              <Compass size={32} className="mx-auto text-accent mb-3" aria-hidden="true" />
              <h2 className="font-serif text-xl mb-2">No matching items</h2>
              <p className="text-sm text-text-dim max-w-sm mx-auto mb-6">
                Nothing matched &ldquo;{searchQuery}&rdquo;. Clear your search or switch category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="min-h-[44px] px-6 py-2.5 bg-accent text-zinc-950 font-ui text-xs uppercase tracking-widest font-bold rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
              {filteredProducts.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ y: 14 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                  className="group flex flex-col bg-card-bg border border-border-main rounded-xl hover:border-accent transition-colors overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden relative bg-zinc-900 always-dark">
                    <img
                      src={item.img}
                      width={800}
                      height={600}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center text-white/95">
                      <span className="text-xs font-sans flex items-center gap-1.5">
                        <MapPin size={12} className="text-amber-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.testedAt}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-text-dim font-ui mb-2">
                        <span className="capitalize font-semibold text-accent">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.durationOrFormat}</span>
                      </div>

                      <h2 className="text-xl font-serif font-bold mb-1 leading-snug text-text-main group-hover:text-accent transition-colors">
                        {item.name}
                      </h2>
                      <p className="text-xs font-ui font-medium text-text-dim mb-3">
                        {item.subtitle}
                      </p>
                      <p className="text-text-dim font-sans text-sm line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border-main space-y-3">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs text-text-dim font-ui">Price</span>
                        <span className="text-2xl font-bold font-ui text-text-main tabular-nums">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="min-h-[42px] py-2 px-3 text-xs font-semibold font-ui border border-border-main hover:border-accent text-text-main hover:text-accent transition-colors flex items-center justify-center gap-1.5 rounded-lg cursor-pointer"
                        >
                          <Eye size={14} aria-hidden="true" /> Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddToCartWithFeedback(item)}
                          className="min-h-[42px] py-2 px-3 bg-accent text-zinc-950 font-bold font-ui text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 rounded-lg cursor-pointer"
                        >
                          <ShoppingBag size={14} aria-hidden="true" /> Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Product Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />

              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selectedProduct.name}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative w-full max-w-3xl bg-card-bg border border-border-main rounded-2xl overflow-hidden z-10 grid md:grid-cols-12 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close details modal"
                  className="absolute top-3.5 right-3.5 z-20 p-2 bg-card-bg border border-border-main rounded-full text-text-dim hover:text-text-main cursor-pointer"
                >
                  <X size={16} />
                </button>

                {/* Cover Column */}
                <div className="md:col-span-5 aspect-[16/9] md:aspect-auto relative bg-zinc-900 always-dark">
                  <img
                    src={selectedProduct.img}
                    width={800}
                    height={600}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                    <p className="text-xs font-ui font-semibold text-amber-400">
                      {selectedProduct.durationOrFormat}
                    </p>
                    <p className="text-xs text-zinc-200 font-sans flex items-center gap-1.5">
                      <MapPin size={12} className="text-amber-400 shrink-0" aria-hidden="true" />
                      {selectedProduct.testedAt}
                    </p>
                  </div>
                </div>

                {/* Details Column */}
                <div className="md:col-span-7 p-6 md:p-7 flex flex-col justify-between max-h-[85vh] md:max-h-[640px] overflow-y-auto custom-scrollbar">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-ui text-text-dim mb-1.5">
                      <span className="capitalize font-semibold text-accent">
                        {selectedProduct.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProduct.durationOrFormat}</span>
                    </div>

                    <h2 className="text-2xl font-serif font-bold text-text-main mb-1 leading-tight">
                      {selectedProduct.name}
                    </h2>
                    <p className="text-xs text-text-dim font-ui mb-4">
                      {selectedProduct.subtitle}
                    </p>

                    <p className="text-text-dim text-sm font-sans leading-relaxed mb-5">
                      {selectedProduct.description}
                    </p>

                    <div className="mb-6 p-4 rounded-xl bg-bg border border-border-main">
                      <p className="text-xs font-semibold text-text-main font-ui mb-2.5">
                        What&apos;s included
                      </p>
                      <ul className="space-y-2">
                        {selectedProduct.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex gap-2.5 items-start text-text-dim text-xs font-sans"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-accent shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Real Supabase Reader Reviews */}
                    <div className="mb-6 pt-5 border-t border-border-main">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div>
                          <p className="text-xs font-semibold text-text-main font-ui">
                            Reader Reviews ({reviews.length})
                          </p>
                          {averageRating && (
                            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-text-dim font-ui tabular-nums">
                              <Star
                                size={12}
                                className="text-amber-500"
                                fill="currentColor"
                                aria-hidden="true"
                              />
                              <span className="font-semibold text-text-main">{averageRating}</span>
                              <span>average across {ratedReviews.length} rated review(s)</span>
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setShowAddReviewForm((prev) => !prev);
                            setReviewError("");
                          }}
                          className="min-h-[36px] px-3 py-1.5 border border-border-main hover:border-accent text-text-main hover:text-accent font-ui text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <MessageSquare size={12} aria-hidden="true" />
                          <span>{showAddReviewForm ? "Cancel" : "Write Review"}</span>
                        </button>
                      </div>

                      {reviewSuccess && (
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 mb-3">
                          {reviewSuccess}
                        </p>
                      )}

                      {showAddReviewForm && (
                        <form
                          onSubmit={handleAddReviewSubmit}
                          className="bg-bg border border-border-main p-4 rounded-xl mb-4 space-y-3 font-sans text-xs"
                        >
                          <div>
                            <label className="block text-xs font-semibold text-text-dim mb-1">
                              Your Name
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Your name"
                              value={newReviewAuthor}
                              onChange={(e) => setNewReviewAuthor(e.target.value)}
                              className="w-full bg-card-bg border border-border-main focus:border-accent p-2.5 rounded-lg text-text-main focus:outline-none text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-text-dim mb-1">
                              Rating
                            </label>
                            <div className="flex items-center gap-1 text-amber-500">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  aria-label={`Rate ${star} out of 5 stars`}
                                  onClick={() => setNewReviewRating(star)}
                                  className="p-1 cursor-pointer"
                                >
                                  <Star
                                    size={16}
                                    fill={star <= newReviewRating ? "currentColor" : "none"}
                                    className={
                                      star <= newReviewRating ? "text-amber-500" : "text-text-dim"
                                    }
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-text-dim mb-1">
                              Your Feedback
                            </label>
                            <textarea
                              required
                              placeholder="Share honest feedback about this guide or preset..."
                              value={newReviewComment}
                              onChange={(e) => setNewReviewComment(e.target.value)}
                              rows={3}
                              className="w-full bg-card-bg border border-border-main focus:border-accent p-2.5 rounded-lg text-text-main focus:outline-none text-sm resize-none"
                            />
                          </div>

                          {reviewError && (
                            <p className="text-xs text-rose-600 dark:text-rose-400">
                              {reviewError}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={reviewSubmitting}
                            className="w-full min-h-[40px] py-2 bg-accent text-zinc-950 font-bold font-ui text-xs uppercase tracking-wider disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 rounded-lg cursor-pointer"
                          >
                            <Send size={12} aria-hidden="true" />
                            <span>{reviewSubmitting ? "Posting..." : "Post Review"}</span>
                          </button>
                        </form>
                      )}

                      {reviewsLoading ? (
                        <p className="text-xs text-text-dim py-2">Loading reviews...</p>
                      ) : reviews.length === 0 ? (
                        <p className="text-xs text-text-dim py-3 px-3.5 rounded-lg border border-border-main bg-bg">
                          No reviews yet. Be the first reader to share honest feedback after using
                          this resource.
                        </p>
                      ) : (
                        <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                          {reviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="bg-bg border border-border-main p-3 rounded-lg space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="text-xs font-semibold text-text-main truncate">
                                    {rev.author}
                                  </span>
                                  {rev.verified && (
                                    <span className="text-[11px] text-accent font-ui font-medium shrink-0">
                                      Signed in
                                    </span>
                                  )}
                                </div>
                                {rev.rating !== null && (
                                  <div className="flex items-center text-amber-500 shrink-0">
                                    {[...Array(rev.rating)].map((_, i) => (
                                      <Star key={i} size={10} fill="currentColor" />
                                    ))}
                                  </div>
                                )}
                              </div>
                              <p className="text-xs text-text-dim font-sans leading-relaxed">
                                {rev.comment}
                              </p>
                              <span className="text-[11px] text-text-dim/80 font-ui block">
                                {rev.date}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="pt-4 border-t border-border-main flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="text-center sm:text-left">
                      <p className="text-xs text-text-dim font-ui">Price</p>
                      <p className="text-2xl font-bold font-ui text-text-main tabular-nums">
                        ₹{selectedProduct.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        handleAddToCartWithFeedback(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-accent hover:opacity-90 text-zinc-950 font-bold font-ui text-xs uppercase tracking-widest transition-opacity rounded-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag size={14} aria-hidden="true" /> Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Bottom-left Toast (clear of bottom-right floating cart button) */}
        <AnimatePresence>
          {addedItemName && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 right-4 sm:right-auto sm:left-6 md:bottom-8 z-[120] bg-zinc-950 border border-accent/40 text-white px-5 py-3.5 rounded-lg shadow-2xl flex items-center gap-3 sm:max-w-sm font-sans always-dark"
            >
              <ShoppingBag size={16} className="text-accent shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-ui font-semibold text-accent">Added to Cart</p>
                <p className="text-xs text-zinc-200 truncate">{addedItemName}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

ShopView.displayName = "ShopView";
