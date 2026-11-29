import { memo, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart } from "lucide-react";
import Ecosystem from "./Ecosystem";
import type { CartItem } from "../App";

interface ExpeditionHubProps {
  /** Active items in the visitor's shopping cart */
  cartItems?: CartItem[];
  /** Callback to add a product item into global cart state */
  onAddToCart?: (item: { name: string; price: number; img: string }) => void;
  /** Opens the checkout view */
  onOpenCheckout?: () => void;
}

// Defined outside the component so its object reference stays constant across re-renders,
// keeping memoized child callbacks stable.
const PRESET_ITEM = {
  name: "2026 Lightroom Presets",
  price: 1499,
  img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp",
};

/**
 * ExpeditionHub Component:
 * Homepage showcase section linking the travel shop/ecosystem with a floating
 * quick-checkout cart button whenever the visitor has items in their bag.
 */
const ExpeditionHub = ({ cartItems = [], onAddToCart, onOpenCheckout }: ExpeditionHubProps) => {
  // Compute total item count once per cart change rather than repeating reduce() in JSX
  const totalCartItems = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  // Add the featured preset pack to the shopping cart
  const handleAddToCart = useCallback(() => {
    onAddToCart?.(PRESET_ITEM);
  }, [onAddToCart]);

  // Add the featured preset pack and immediately jump to checkout
  const handleBuyNow = useCallback(() => {
    onAddToCart?.(PRESET_ITEM);
    onOpenCheckout?.();
  }, [onAddToCart, onOpenCheckout]);

  return (
    <section id="expedition-hub" className="bg-bg py-14 md:py-24 border-t border-white/5 relative">
      {/* Floating Cart Button: appears smoothly in the bottom-right corner when cart is non-empty */}
      <AnimatePresence>
        {totalCartItems > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            onClick={onOpenCheckout}
            aria-label={`View shopping cart with ${totalCartItems} items`}
            title="View Shopping Cart"
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 md:bottom-10 md:right-10 z-[85] min-w-[52px] min-h-[52px] bg-white text-slate-950 p-4 sm:p-5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
          >
            <ShoppingCart size={22} />
            <span className="sr-only">Shopping Cart with {totalCartItems} items</span>
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white"
            >
              {totalCartItems}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Section Title & Editorial Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[92%] 2xl:max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-8 mb-10 md:mb-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
          <div>
            <span className="text-accent uppercase tracking-widest text-[10px] font-bold mb-3 sm:mb-4 block font-ui">
              Global Footprint
            </span>
            <h2 id="expedition-hub-heading" className="text-white text-4xl sm:text-5xl md:text-8xl font-serif leading-none">
              Expedition <br /> <span className="italic text-white/50">Hub.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed italic font-serif">
              "Simple tools and clean photo rules tested on long mountain and island roads."
            </p>
          </div>
        </div>
      </motion.div>

      {/* Shop Ecosystem cards with direct Add-to-Cart and Buy-Now handlers */}
      <Ecosystem onAddToCart={handleAddToCart} onBuyNow={handleBuyNow} />
    </section>
  );
};

export default memo(ExpeditionHub);
