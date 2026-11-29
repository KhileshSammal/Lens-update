import { motion, useReducedMotion } from "motion/react";
import { memo, useState } from "react";
import { ShoppingBag, CheckCircle, ShieldCheck, Zap, CreditCard } from "lucide-react";

const LOGOS = [
  { name: "Uttarakhand Tourism", color: "text-red-500" },
  { name: "Gear Pro", color: "text-yellow-400" },
  { name: "Travel Meta", color: "text-blue-500" },
  { name: "Leica Science", color: "text-white" },
  { name: "Peak Performance", color: "text-red-500" },
  { name: "Global Logistics", color: "text-yellow-400" },
  { name: "Adventure Co.", color: "text-blue-500" },
  { name: "Digital Nomads", color: "text-white" },
];

// Precomputed at module scope so re-renders never re-allocate the 3x marquee tape or re-serialize JSON-LD.
const REPEATED_MARQUEE_LOGOS = [...LOGOS, ...LOGOS, ...LOGOS];

const ECOSYSTEM_JSON_LD_HTML = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelEvent",
      "name": "Vietnam 2026 Expedition",
      "startDate": "2026-07-17",
      "location": {
        "@type": "Place",
        "name": "Vietnam",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "VN"
        }
      },
      "description": "A high-performance expedition exploring the hidden gems of Vietnam.",
      "eventStatus": "https://schema.org/EventScheduled",
      "organizer": {
        "@type": "Person",
        "@id": "https://lensandlattitude.in/#author",
        "name": "Khilesh Sammal",
        "jobTitle": "Travel Writer, Photographer & Performance Marketer",
        "url": "https://lensandlattitude.in/bio",
        "image": "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&q=80&fm=webp",
        "sameAs": [
          "https://www.instagram.com/mr.khilesh__",
          "https://www.youtube.com/c/KhileshSammalVlogs2125"
        ]
      }
    },
    {
      "@type": "Product",
      "name": "2026 Lightroom Presets",
      "image": "https://images.unsplash.com/photo-1706803501715-8d0e4445e446?auto=format&fit=crop&w=800&q=80&fm=webp",
      "description": "Professional-grade Lightroom presets optimized for travel and landscape photography.",
      "sku": "LL-PRESET-2026",
      "mpn": "LL2026PRESET",
      "brand": {
        "@type": "Brand",
        "name": "Lens & Latitude"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "128",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          },
          "author": {
            "@type": "Person",
            "name": "Rohan Sharma",
            "jobTitle": "Landscape & Mountain Photographer",
            "url": "https://lensandlattitude.in/shop",
            "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80&fm=webp",
            "sameAs": ["https://lensandlattitude.in/shop"]
          },
          "reviewBody": "Exceptional Lightroom presets for travel photography. Transformed my raw mountain shots effortlessly.",
          "datePublished": "2026-01-15"
        }
      ],
      "offers": {
        "@type": "Offer",
        "url": "https://lensandlattitude.in/shop",
        "priceCurrency": "INR",
        "price": "1499",
        "priceValidUntil": "2027-12-31",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": "https://schema.org/InStock",
        "shippingDetails": {
          "@type": "OfferShippingDetails",
          "shippingRate": {
            "@type": "MonetaryAmount",
            "value": "0",
            "currency": "INR"
          },
          "shippingDestination": {
            "@type": "DefinedRegion",
            "addressCountry": "IN"
          },
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": {
              "@type": "QuantitativeValue",
              "minValue": 0,
              "maxValue": 0,
              "unitCode": "DAY"
            },
            "transitTime": {
              "@type": "QuantitativeValue",
              "minValue": 0,
              "maxValue": 0,
              "unitCode": "DAY"
            }
          }
        },
        "hasMerchantReturnPolicy": {
          "@type": "MerchantReturnPolicy",
          "applicableCountry": "IN",
          "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
          "merchantReturnDays": 7,
          "returnMethod": "https://schema.org/ReturnByMail",
          "returnFees": "https://schema.org/FreeReturn"
        }
      }
    }
  ]
}).replace(/</g, "\\u003c");

const Ecosystem = ({ onAddToCart, onBuyNow }: { onAddToCart: () => void; onBuyNow: () => void }) => {
  const [isBuying] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="py-12 md:py-24 bg-bg relative overflow-x-clip">
      {/* JSON-LD Injection (serialized once at module load) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ECOSYSTEM_JSON_LD_HTML }}
      />

      {/* Industry Footprint Marquee */}
      <div className="mb-16 md:mb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-8 md:mb-12"
        >
          <p className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4">Industry Footprint</p>
          <div className="h-[1px] w-24 bg-accent/30 mx-auto" />
        </motion.div>

        <div className="relative flex overflow-hidden group border-y border-white/5 bg-white/[0.02]">
          <motion.div
            animate={prefersReducedMotion ? undefined : { x: [0, -1920] }}
            transition={prefersReducedMotion ? undefined : { repeat: Infinity, duration: 30, ease: "linear" }}
            className="flex whitespace-nowrap py-7 md:py-12"
          >
            {REPEATED_MARQUEE_LOGOS.map((logo, i) => (
              <div
                key={i}
                className={`mx-6 sm:mx-10 md:mx-12 text-2xl sm:text-3xl md:text-5xl font-bold uppercase tracking-tighter transition-all cursor-default ${logo.color} opacity-80 hover:opacity-100 hover:scale-110`}
              >
                {logo.name}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Digital Shop Card */}
      <div className="w-full max-w-[92%] 2xl:max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="text-accent uppercase tracking-widest text-[10px] font-bold mb-4 flex items-center gap-2 font-ui">
              <Zap size={14} /> Performance Gear
            </span>
            <h2 id="lightroom-presets-heading" className="text-white text-3xl sm:text-4xl md:text-6xl font-serif mb-6 md:mb-8 leading-tight">
              2026 Lightroom <br /> <span className="italic text-white/50">Presets.</span>
            </h2>
            
            <div className="space-y-4 sm:space-y-6 mb-8 md:mb-10">
              {[
                { icon: ShieldCheck, text: "Optimized for iPhone 16 Pro & Leica color science" },
                { icon: CheckCircle, text: "12 high-fidelity profiles for diverse lighting" },
                { icon: CreditCard, text: "Instant digital delivery via secure checkout" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 sm:gap-4 text-slate-400">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent shrink-0">
                    <item.icon size={18} />
                  </div>
                  <p className="text-xs sm:text-sm font-bold ui-font uppercase tracking-wide">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <button 
                onClick={onAddToCart}
                aria-label="Add 2026 Lightroom Presets to Cart"
                className="min-h-[48px] group relative inline-flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-white/10 transition-all w-full sm:w-auto cursor-pointer"
              >
                Add to Cart
              </button>
              
              <button 
                onClick={onBuyNow}
                aria-label="Buy 2026 Lightroom Presets for ₹1,499 now"
                className="min-h-[48px] group relative inline-flex items-center justify-center gap-3 bg-white text-slate-950 px-6 py-3.5 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-slate-200 transition-all overflow-hidden w-full sm:w-auto cursor-pointer"
              >
                <span className="relative z-10 flex items-center justify-center gap-3 w-full">
                  {isBuying ? "Processing..." : "Buy Now — ₹1,499"} 
                  <ShoppingBag size={18} className="group-hover:translate-x-1 transition-transform font-bold" />
                </span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="absolute -inset-4 bg-accent/20 blur-3xl opacity-20 rounded-full pointer-events-none" />
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[4/5] bg-slate-900 rounded-3xl md:rounded-[40px] overflow-hidden border border-slate-800 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp" 
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-all duration-700" 
                alt="Lens & Latitude limited edition travel photography presets and digital collection" 
                title="2026 Lightroom Presets — Limited Edition Travel Photography Collection"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
                <p className="text-white/70 text-[10px] uppercase tracking-[0.4em] font-bold mb-2">Limited Edition</p>
                <h3 id="collection-2026-heading" className="text-white font-serif italic text-2xl sm:text-3xl">The 2026 Collection</h3>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default memo(Ecosystem);
