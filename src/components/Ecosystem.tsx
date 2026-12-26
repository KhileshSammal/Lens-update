import { motion, useReducedMotion } from "motion/react";
import { memo } from "react";
import { ShoppingBag, CheckCircle, ShieldCheck, Smartphone, CreditCard } from "lucide-react";

const EDITORIAL_PRINCIPLES = [
  "Self-Funded Field Guides",
  "India & Southeast Asia",
  "Verified Google Maps Pins",
  "Honest INR Budgets",
  "Shot on iPhone 16 Pro",
  "No Sponsored Rankings",
];

// Precomputed at module scope so re-renders never re-allocate the marquee tape or re-serialize JSON-LD.
const REPEATED_PRINCIPLES = [
  ...EDITORIAL_PRINCIPLES,
  ...EDITORIAL_PRINCIPLES,
  ...EDITORIAL_PRINCIPLES,
];

const ECOSYSTEM_EVENT_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "TravelEvent",
  name: "Vietnam 2026 Expedition",
  startDate: "2026-07-17",
  location: {
    "@type": "Place",
    name: "Vietnam",
    address: {
      "@type": "PostalAddress",
      addressCountry: "VN",
    },
  },
  description: "Independent slow-travel route across Saigon, Hanoi, Ha Long Bay, and Ninh Binh.",
  eventStatus: "https://schema.org/EventScheduled",
  organizer: {
    "@type": "Person",
    "@id": "https://lensandlattitude.in/#author",
    name: "Khilesh Sammal",
    jobTitle: "Travel Writer, Photographer & Performance Marketer",
    url: "https://lensandlattitude.in/bio",
    image: "https://lensandlattitude.in/assets/aistudio/Khilesh_Sammal__Explore__Learn__Grow_7e517c2e.png",
    sameAs: [
      "https://www.instagram.com/mr.khilesh__",
      "https://www.youtube.com/c/KhileshSammalVlogs2125",
    ],
  },
}).replace(/</g, "\\u003c");

const ECOSYSTEM_PRODUCT_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Product",
  name: "2026 Lightroom Presets",
  image:
    "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp",
  description:
    "Mobile and desktop Lightroom presets tuned for natural light, coastal blues, and mountain travel photography.",
  sku: "LL-PRESET-2026",
  mpn: "LL2026PRESET",
  brand: {
    "@type": "Brand",
    name: "Lens & Latitude",
  },
  offers: {
    "@type": "Offer",
    url: "https://lensandlattitude.in/shop",
    priceCurrency: "INR",
    price: "1499",
    priceValidUntil: "2027-12-31",
    itemCondition: "https://schema.org/NewCondition",
    availability: "https://schema.org/InStock",
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: "0",
        currency: "INR",
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: "IN",
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 0,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 0,
          unitCode: "DAY",
        },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "IN",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 7,
      returnMethod: "https://schema.org/ReturnByMail",
      returnFees: "https://schema.org/FreeReturn",
    },
  },
}).replace(/</g, "\\u003c");

const Ecosystem = ({
  onAddToCart,
  onBuyNow,
}: {
  onAddToCart: () => void;
  onBuyNow: () => void;
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="py-12 md:py-20 bg-bg relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ECOSYSTEM_EVENT_JSON_LD }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ECOSYSTEM_PRODUCT_JSON_LD }}
      />

      {/* Editorial Principles Divider Ribbon (replaces placeholder sponsor logos) */}
      <div className="mb-10 md:mb-24">
        <div className="relative flex overflow-hidden border-y border-border-main bg-card-bg">
          <motion.div
            animate={prefersReducedMotion ? undefined : { x: [0, -1440] }}
            transition={
              prefersReducedMotion ? undefined : { repeat: Infinity, duration: 32, ease: "linear" }
            }
            className="flex items-center whitespace-nowrap py-3.5 md:py-6"
          >
            {REPEATED_PRINCIPLES.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-6 mx-6 text-xs sm:text-sm font-ui font-semibold tracking-[0.2em] uppercase text-text-dim"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-accent">
                  ·
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Digital Presets Card */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ x: -20 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <span className="text-accent tracking-widest text-xs font-semibold mb-4 flex items-center gap-2 font-ui uppercase">
              <Smartphone size={14} aria-hidden="true" /> Field-Tested Color Profiles
            </span>
            <h2
              id="lightroom-presets-heading"
              className="text-text-main text-3xl sm:text-4xl md:text-5xl font-serif mb-6 md:mb-8 leading-tight text-balance"
            >
              2026 Lightroom <span className="italic text-text-dim">Presets.</span>
            </h2>

            <div className="space-y-4 sm:space-y-5 mb-8 md:mb-10">
              {[
                {
                  icon: ShieldCheck,
                  text: "Tuned for iPhone 16 Pro & mobile RAW travel photos",
                },
                {
                  icon: CheckCircle,
                  text: "12 balanced profiles for coastal, mountain, and street light",
                },
                {
                  icon: CreditCard,
                  text: "Digital delivery via hosted checkout or direct request",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 sm:gap-4 text-text-dim">
                  <div className="p-2 bg-card-bg border border-border-main rounded-lg text-accent shrink-0">
                    <item.icon size={18} aria-hidden="true" />
                  </div>
                  <p className="text-sm font-sans leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <button
                type="button"
                onClick={onAddToCart}
                aria-label="Add 2026 Lightroom Presets to Cart"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-card-bg border border-border-main text-text-main px-6 py-3 rounded-lg font-ui font-semibold text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors w-full sm:w-auto cursor-pointer whitespace-nowrap"
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={onBuyNow}
                aria-label="Buy 2026 Lightroom Presets for ₹1,499"
                className="min-h-[48px] group inline-flex items-center justify-center gap-2.5 bg-accent text-zinc-950 px-7 py-3 rounded-lg font-ui font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity w-full sm:w-auto cursor-pointer whitespace-nowrap tabular-nums"
              >
                <span>Order Now — ₹1,499</span>
                <ShoppingBag
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 20, scale: 0.98 }}
            whileInView={{ x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/3] lg:aspect-[4/5] bg-zinc-900 rounded-2xl overflow-hidden border border-border-main shadow-lg always-dark">
              <img
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp"
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                alt="2026 Lightroom travel photography preset pack preview"
                title="2026 Lightroom Presets — Lens & Latitude"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
                <p className="text-zinc-300 text-xs uppercase tracking-[0.25em] font-ui font-semibold mb-1.5">
                  Digital Edition · 12 Profiles
                </p>
                <h3
                  id="collection-2026-heading"
                  className="text-white font-serif italic text-2xl sm:text-3xl"
                >
                  The 2026 Collection
                </h3>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default memo(Ecosystem);
