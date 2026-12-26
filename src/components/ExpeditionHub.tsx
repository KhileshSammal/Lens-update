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

const PRESET_ITEM = {
  name: "2026 Lightroom Presets",
  price: 1499,
  img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp",
};

/**
 * ExpeditionHub Component:
 * Homepage showcase section linking digital presets with semantic dual-theme tokens
 * and a floating quick-checkout cart button on the bottom-right (isolated from toasts).
 */
const ExpeditionHub = ({ cartItems = [], onAddToCart, onOpenCheckout }: ExpeditionHubProps) => {
  const totalCartItems = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = useCallback(() => {
    onAddToCart?.(PRESET_ITEM);
  }, [onAddToCart]);

  const handleBuyNow = useCallback(() => {
    onAddToCart?.(PRESET_ITEM);
    onOpenCheckout?.();
  }, [onAddToCart, onOpenCheckout]);

  return (
    <section id="expedition-hub" className="bg-bg py-14 md:py-24 border-t border-border-main relative">
      {/* Floating Cart Button (bottom-right; toasts sit bottom-left so they never collide) */}
      <AnimatePresence>
        {totalCartItems > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            onClick={onOpenCheckout}
            aria-label={`View shopping cart with ${totalCartItems} items`}
            title="View Shopping Cart"
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 md:bottom-8 md:right-8 z-[85] min-w-[52px] min-h-[52px] bg-accent text-zinc-950 p-4 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center justify-center cursor-pointer print:hidden"
          >
            <ShoppingCart size={20} aria-hidden="true" />
            <span className="sr-only">Shopping Cart with {totalCartItems} items</span>
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 bg-text-main text-bg text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center tabular-nums"
            >
              {totalCartItems}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Section Title & Editorial Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 mb-8 md:mb-14"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
          <div>
            <span className="text-accent uppercase tracking-widest text-xs font-semibold mb-3 block font-ui">
              Tools &amp; Presets
            </span>
            <h2
              id="expedition-hub-heading"
              className="text-text-main text-4xl sm:text-5xl md:text-6xl font-serif leading-tight text-balance"
            >
              Expedition <span className="italic text-text-dim">Hub.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-text-dim text-base leading-relaxed italic font-serif">
              Simple tools and color profiles built from real mountain, island, and street roads.
            </p>
          </div>
        </div>
      </motion.div>

      <Ecosystem onAddToCart={handleAddToCart} onBuyNow={handleBuyNow} />
    </section>
  );
};

export default memo(ExpeditionHub);
