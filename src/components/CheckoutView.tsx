import React, { useState, useMemo, useEffect, useRef, memo } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Trash2,
  Minus,
  Plus,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { createShopOrderInDb, submitTravelInquiryInDb } from "../services/database";
import { computeAuthoritativeOrder } from "../data/catalogPrices";

interface CartItem {
  name: string;
  price: number;
  img: string;
  quantity: number;
}

interface CheckoutViewProps {
  cartItems: CartItem[];
  onRemoveFromCart: (name: string) => void;
  onUpdateQuantity: (name: string, quantity: number) => void;
  onClearCart: () => void;
  onBackToHome: () => void;
}

/**
 * Clean, honest Checkout flow:
 * - Zero client-side credit card or CVV inputs.
 * - Uses hosted Stripe Checkout when configured on the server.
 * - Offers a direct order request form (stored in Supabase) for manual fulfillment / digital delivery.
 */
export const CheckoutView = memo(
  ({
    cartItems,
    onRemoveFromCart,
    onUpdateQuantity,
    onClearCart,
    onBackToHome,
  }: CheckoutViewProps) => {
    const { user } = useAuth();

    // Promo state (validated cleanly without revealing codes in client text)
    const [coupon, setCoupon] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState<string | undefined>(undefined);
    const [discountPercent, setDiscountPercent] = useState(0);
    const [couponError, setCouponError] = useState("");
    const [couponSuccess, setCouponSuccess] = useState("");

    // Contact details (no payment card data collected in the browser)
    const [email, setEmail] = useState("");
    const [fullName, setFullName] = useState("");
    const [notes, setNotes] = useState("");

    // Request / redirect status
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderCompleted, setOrderCompleted] = useState(false);
    const [orderId, setOrderId] = useState("");
    const [stripeError, setStripeError] = useState("");
    const [formError, setFormError] = useState("");

    const hasPrefilledAuthRef = useRef(false);
    useEffect(() => {
      if (!hasPrefilledAuthRef.current && user) {
        hasPrefilledAuthRef.current = true;
        if (user.displayName) setFullName((prev) => prev || user.displayName || "");
        if (user.email) setEmail((prev) => prev || user.email || "");
      }
    }, [user]);

    const { subtotal, discountAmount, shipping, total } = useMemo(() => {
      const computedSubtotal = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      const computedDiscount = Math.floor(computedSubtotal * (discountPercent / 100));
      const computedShipping = computedSubtotal === 0 ? 0 : computedSubtotal > 2000 ? 0 : 150;
      return {
        subtotal: computedSubtotal,
        discountAmount: computedDiscount,
        shipping: computedShipping,
        total: Math.max(0, computedSubtotal - computedDiscount + computedShipping),
      };
    }, [cartItems, discountPercent]);

    const handleApplyCoupon = (e: React.FormEvent) => {
      e.preventDefault();
      setCouponError("");
      setCouponSuccess("");
      const trimmed = coupon.trim().toUpperCase();
      if (!trimmed) {
        setCouponError("Enter a promo code first.");
        return;
      }
      try {
        const result = computeAuthoritativeOrder(
          cartItems.map((i) => ({ name: i.name, quantity: i.quantity })),
          trimmed
        );
        if (result.discountPercent > 0) {
          setDiscountPercent(result.discountPercent);
          setAppliedCoupon(trimmed);
          setCouponSuccess(`Promo applied: ${result.discountPercent}% off.`);
        } else {
          setDiscountPercent(0);
          setAppliedCoupon(undefined);
          setCouponError("That promo code is not valid.");
        }
      } catch {
        setCouponError("Add an item to your cart before applying a promo code.");
      }
    };

    const handleOrderRequestSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setFormError("");
      if (isProcessing) return;

      const cleanName = fullName.trim();
      const cleanEmail = email.trim();

      if (!cleanName || !cleanEmail) {
        setFormError("Please enter your name and email address.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setFormError("Please provide a valid email address.");
        return;
      }

      setIsProcessing(true);
      try {
        const itemSummary = cartItems.map((i) => `${i.name} x${i.quantity}`).join(", ");
        let itemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
        let authoritativeTotal = total;

        try {
          const computed = computeAuthoritativeOrder(
            cartItems.map((i) => ({ name: i.name, quantity: i.quantity })),
            appliedCoupon
          );
          itemCount = computed.itemCount;
          authoritativeTotal = computed.totalInr;
        } catch {
          // Use cart summary totals if catalog lookup is unavailable
        }

        const refId = `LL-${Math.floor(100000 + Math.random() * 900000)}`;

        await Promise.allSettled([
          createShopOrderInDb({
            userId: user?.emailVerified ? user.uid : null,
            customerEmail: cleanEmail,
            itemCount: Math.max(1, itemCount),
            totalInr: Math.max(1, authoritativeTotal),
            itemSummary: itemSummary || "Digital Guide / Preset Order",
          }),
          submitTravelInquiryInDb({
            name: cleanName,
            email: cleanEmail,
            destination: "Digital Outpost Order Request",
            travelers: `${itemCount} item(s)`,
            travelWindow: `Total ₹${authoritativeTotal.toLocaleString("en-IN")}`,
            inquiryType: "Order / Digital Delivery",
            message: `${itemSummary}${notes.trim() ? `\nNotes: ${notes.trim()}` : ""}`,
            userId: user?.emailVerified ? user.uid : null,
          }),
        ]);

        setOrderId(refId);
        setOrderCompleted(true);
      } catch (err: unknown) {
        setFormError(
          err instanceof Error
            ? err.message
            : "Could not submit your request right now. Please try emailing us directly."
        );
      } finally {
        setIsProcessing(false);
      }
    };

    const handleStripeCheckout = async () => {
      setIsProcessing(true);
      setStripeError("");
      try {
        const computed = computeAuthoritativeOrder(
          cartItems.map((i) => ({ name: i.name, quantity: i.quantity })),
          appliedCoupon
        );
        const itemSummary = computed.lines.map((i) => `${i.name} x${i.quantity}`).join(", ");
        void createShopOrderInDb({
          userId: user?.emailVerified ? user.uid : null,
          customerEmail: email || user?.email || null,
          itemCount: Math.max(1, computed.itemCount),
          totalInr: Math.max(1, computed.totalInr),
          itemSummary: itemSummary || "Stripe Checkout Order",
        }).catch(() => undefined);

        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: computed.lines.map((item) => ({
              name: item.name,
              quantity: item.quantity,
            })),
            couponCode: appliedCoupon,
          }),
        });

        const data = await response.json();
        if (!response.ok || data.error) {
          throw new Error(data.error || "Online Stripe Checkout is not configured right now.");
        }
        if (typeof data.url === "string" && data.url.startsWith("https://checkout.stripe.com/")) {
          window.location.href = data.url;
        } else {
          throw new Error("Stripe returned an unexpected checkout session URL.");
        }
      } catch (err: unknown) {
        setStripeError(
          err instanceof Error
            ? err.message
            : "Online Stripe Checkout is currently unavailable. Submit an order request below instead."
        );
        setIsProcessing(false);
      }
    };

    if (orderCompleted) {
      return (
        <div className="min-h-screen bg-bg text-text-main pt-28 pb-24 px-4 md:px-8 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full max-w-2xl bg-card-bg border border-border-main rounded-xl p-6 md:p-10 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={28} className="text-accent" aria-hidden="true" />
            </div>

            <p className="text-accent text-xs uppercase font-semibold tracking-[0.2em] mb-2 font-ui">
              Order Request Saved
            </p>
            <h1 className="text-3xl md:text-4xl font-serif mb-4 leading-tight text-balance">
              We have received your request
            </h1>

            <p className="text-text-dim font-sans text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
              No card was charged. Khilesh will follow up at{" "}
              <span className="text-text-main font-semibold">{email}</span> with payment and
              download details.
            </p>

            <div className="border border-border-main bg-bg p-5 text-left space-y-4 rounded-lg font-sans mb-8">
              <div className="flex justify-between border-b border-border-main pb-3 text-xs uppercase tracking-wider text-text-dim font-semibold font-ui">
                <span>Reference</span>
                <span className="text-text-main font-mono tabular-nums">{orderId}</span>
              </div>

              <div className="space-y-2 text-sm text-text-dim">
                <p className="flex justify-between gap-4">
                  <span>Name</span>
                  <span className="text-text-main font-semibold">{fullName}</span>
                </p>
                <p className="flex justify-between gap-4">
                  <span>Email</span>
                  <span className="text-text-main break-all">{email}</span>
                </p>
              </div>

              <div className="border-t border-border-main pt-4 space-y-2">
                {cartItems.map((item) => (
                  <div key={item.name} className="flex justify-between text-xs text-text-dim">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-mono tabular-nums text-text-main">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Promo Discount ({discountPercent}%)</span>
                    <span className="font-mono tabular-nums">
                      -₹{discountAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-border-main pt-3 flex justify-between items-center text-sm font-bold">
                <span className="text-text-dim font-ui text-xs uppercase tracking-wider">
                  Estimated Total
                </span>
                <span className="text-text-main font-mono text-lg tabular-nums">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClearCart();
                onBackToHome();
              }}
              className="min-h-[44px] px-7 py-3 bg-accent text-zinc-950 font-bold text-xs uppercase tracking-widest rounded-lg font-ui inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <ShoppingBag size={14} aria-hidden="true" /> Return to Lens &amp; Latitude
            </button>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-bg text-text-main pt-28 pb-24">
        <div className="w-full max-w-[92%] 2xl:max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToHome}
            className="min-h-[44px] group inline-flex items-center gap-2 text-text-dim hover:text-accent transition-colors text-xs uppercase tracking-widest font-ui font-semibold mb-8 cursor-pointer"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
              aria-hidden="true"
            />
            Back to Exploring
          </button>

          <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-accent uppercase tracking-widest text-xs font-semibold mb-2 font-ui">
                  Checkout
                </p>
                <h1 className="text-3xl md:text-4xl font-serif tracking-tight text-text-main mb-2">
                  Complete your order
                </h1>
                <p className="text-text-dim text-sm font-sans">
                  Pay safely via hosted Stripe Checkout when available, or send a direct request
                  for digital delivery details. No card details are ever entered on this site.
                </p>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-14 bg-card-bg border border-border-main rounded-xl px-6">
                  <ShoppingBag
                    size={36}
                    className="mx-auto text-text-dim mb-4"
                    aria-hidden="true"
                  />
                  <h2 className="font-serif text-xl text-text-main mb-2">Your cart is empty</h2>
                  <p className="text-sm text-text-dim max-w-sm mx-auto mb-6">
                    Add Lightroom presets, printable guides, or custom itinerary requests to begin.
                  </p>
                  <button
                    type="button"
                    onClick={onBackToHome}
                    className="min-h-[44px] px-6 py-3 bg-accent text-zinc-950 text-xs uppercase tracking-widest font-bold rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Browse Guides &amp; Presets
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Option 1: Hosted Stripe Checkout */}
                  <div className="bg-card-bg border border-border-main p-6 rounded-xl space-y-4">
                    <div className="flex items-center gap-3 border-b border-border-main pb-4">
                      <CreditCard size={18} className="text-accent" aria-hidden="true" />
                      <h2 className="font-serif text-lg text-text-main">
                        1. Hosted Stripe Checkout
                      </h2>
                    </div>

                    <p className="text-sm text-text-dim leading-relaxed">
                      Completes payment directly on Stripe&apos;s encrypted checkout page. We never
                      see or store card numbers.
                    </p>

                    {stripeError && (
                      <div className="p-3.5 border border-amber-500/30 bg-amber-500/10 text-text-main text-xs rounded-lg space-y-1">
                        <p className="font-semibold">Hosted checkout unavailable</p>
                        <p className="text-text-dim leading-relaxed">{stripeError}</p>
                        <p className="text-text-dim">
                          Use the direct order request form right below and we will email your
                          payment link.
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleStripeCheckout}
                      disabled={isProcessing}
                      className="min-h-[44px] w-full sm:w-auto px-6 py-3 bg-text-main text-bg font-ui font-bold text-xs tracking-widest uppercase rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer tabular-nums"
                    >
                      {isProcessing
                        ? "Redirecting..."
                        : `Pay with Stripe — ₹${total.toLocaleString("en-IN")}`}
                    </button>
                  </div>

                  {/* Option 2: Direct Order / Delivery Request */}
                  <form
                    onSubmit={handleOrderRequestSubmit}
                    className="bg-card-bg border border-border-main p-6 rounded-xl space-y-5 font-sans"
                  >
                    <div className="flex items-center gap-3 border-b border-border-main pb-4">
                      <Mail size={18} className="text-accent" aria-hidden="true" />
                      <h2 className="font-serif text-lg text-text-main">
                        2. Direct Order &amp; Inquiry Request
                      </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="checkout-name"
                          className="text-xs font-semibold text-text-dim font-ui block"
                        >
                          Full Name
                        </label>
                        <input
                          id="checkout-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="w-full bg-bg border border-border-main focus:border-accent focus:outline-none p-3 rounded-lg text-sm text-text-main transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="checkout-email"
                          className="text-xs font-semibold text-text-dim font-ui block"
                        >
                          Email for Delivery
                        </label>
                        <input
                          id="checkout-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full bg-bg border border-border-main focus:border-accent focus:outline-none p-3 rounded-lg text-sm text-text-main transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-notes"
                        className="text-xs font-semibold text-text-dim font-ui block"
                      >
                        Notes or Travel Dates (optional)
                      </label>
                      <textarea
                        id="checkout-notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred formats, travel dates, or questions."
                        rows={3}
                        className="w-full bg-bg border border-border-main focus:border-accent focus:outline-none p-3 rounded-lg text-sm text-text-main transition-colors resize-none"
                      />
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-text-dim">
                      <ShieldCheck
                        size={16}
                        className="text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        No payment is taken here. We send an invoice and digital download link once
                        confirmed.
                      </span>
                    </div>

                    {formError && (
                      <div className="p-3.5 border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs rounded-lg">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="min-h-[48px] w-full bg-accent text-zinc-950 py-3.5 uppercase text-xs tracking-widest font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer font-ui"
                    >
                      {isProcessing ? "Submitting..." : "Send Order Request"}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Cart Summary */}
            <div className="lg:col-span-5 bg-card-bg border border-border-main rounded-xl p-6 space-y-6">
              <h2 className="font-serif text-xl text-text-main border-b border-border-main pb-4">
                Order Summary
              </h2>

              {cartItems.length === 0 ? (
                <p className="text-text-dim text-sm font-sans">No items selected yet.</p>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar border-b border-border-main pb-5">
                    {cartItems.map((item) => (
                      <motion.div key={item.name} layout className="flex gap-3.5 items-center">
                        <div className="w-16 h-16 bg-bg border border-border-main rounded-lg overflow-hidden shrink-0">
                          <img
                            src={item.img}
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="flex-grow min-w-0 space-y-1">
                          <h3 className="text-sm font-semibold text-text-main leading-tight truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-accent font-semibold font-ui tabular-nums">
                            ₹{item.price.toLocaleString("en-IN")}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 border border-border-main bg-bg p-1 rounded-md">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => {
                              if (item.quantity > 1) {
                                onUpdateQuantity(item.name, item.quantity - 1);
                              } else {
                                onRemoveFromCart(item.name);
                              }
                            }}
                            className="p-1.5 text-text-dim hover:text-text-main rounded transition-colors cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-semibold text-text-main px-1.5 min-w-5 text-center tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            disabled={item.quantity >= 20}
                            onClick={() => onUpdateQuantity(item.name, item.quantity + 1)}
                            className="p-1.5 text-text-dim hover:text-text-main rounded transition-colors disabled:opacity-40 cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${item.name} from cart`}
                          onClick={() => onRemoveFromCart(item.name)}
                          className="p-2 text-text-dim hover:text-rose-500 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </div>

                  {/* Promo Code */}
                  <form
                    onSubmit={handleApplyCoupon}
                    className="space-y-2 border-b border-border-main pb-5"
                  >
                    <label
                      htmlFor="checkout-coupon"
                      className="text-xs font-semibold text-text-dim font-ui block"
                    >
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="checkout-coupon"
                        type="text"
                        placeholder="Enter promo code"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="flex-grow bg-bg border border-border-main px-3 py-2 text-xs focus:border-accent focus:outline-none text-text-main rounded-lg font-mono uppercase"
                      />
                      <button
                        type="submit"
                        className="min-h-[40px] px-4 py-2 border border-border-main text-text-main font-ui font-semibold text-xs uppercase tracking-wider rounded-lg hover:border-accent hover:text-accent transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-rose-600 dark:text-rose-400 text-xs font-sans pt-1">
                        {couponError}
                      </p>
                    )}
                    {couponSuccess && (
                      <p className="text-emerald-600 dark:text-emerald-400 text-xs font-sans pt-1">
                        {couponSuccess}
                      </p>
                    )}
                  </form>

                  <div className="space-y-2.5 font-sans text-sm">
                    <div className="flex justify-between text-text-dim">
                      <span>Subtotal</span>
                      <span className="font-mono tabular-nums text-text-main">
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                        <span>Discount ({discountPercent}%)</span>
                        <span className="font-mono tabular-nums">
                          -₹{discountAmount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-text-dim">
                      <span>Delivery / Handling</span>
                      <span className="font-mono tabular-nums">
                        {shipping > 0 ? (
                          `₹${shipping}`
                        ) : (
                          <span className="text-accent font-ui font-bold text-xs uppercase">
                            Free
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="border-t border-border-main pt-4 flex justify-between text-text-main font-bold text-base">
                      <span>Total</span>
                      <span className="font-mono tabular-nums">
                        ₹{total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CheckoutView.displayName = "CheckoutView";
