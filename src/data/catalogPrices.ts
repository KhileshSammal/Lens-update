export interface CatalogPriceEntry {
  name: string;
  priceInr: number;
  image: string;
}

/**
 * Authoritative server-and-client product price list (in INR).
 * Checkout API routes look up unit prices here instead of trusting amounts sent by the browser.
 */
export const AUTHORITATIVE_CATALOG: Record<string, CatalogPriceEntry> = {
  "Nomad Backpack v1": {
    name: "Nomad Backpack v1",
    priceInr: 4999,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80&fm=webp",
  },
  "Solo Signature Cap": {
    name: "Solo Signature Cap",
    priceInr: 899,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80&fm=webp",
  },
  "Lightroom Presets": {
    name: "Lightroom Presets",
    priceInr: 1499,
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80&fm=webp",
  },
  "2026 Lightroom Presets": {
    name: "2026 Lightroom Presets",
    priceInr: 1499,
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Lens & Latitude Journal": {
    name: "Lens & Latitude Journal",
    priceInr: 699,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80&fm=webp",
  },
  "The Slow-Travel Field Journal": {
    name: "The Slow-Travel Field Journal",
    priceInr: 999,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Signature 35mm Cinematic Presets": {
    name: "Signature 35mm Cinematic Presets",
    priceInr: 1499,
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Secret Overlooks & Waypoints Map": {
    name: "Secret Overlooks & Waypoints Map",
    priceInr: 699,
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "The 80-Page Expedition Blueprint": {
    name: "The 80-Page Expedition Blueprint",
    priceInr: 499,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "The Art of Slow Travel & Field Craft": {
    name: "The Art of Slow Travel & Field Craft",
    priceInr: 799,
    image: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Expedition Budget & Expense Ledger": {
    name: "Expedition Budget & Expense Ledger",
    priceInr: 299,
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Ultra-Light 7kg Packing Blueprint": {
    name: "Ultra-Light 7kg Packing Blueprint",
    priceInr: 199,
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Bespoke Expedition Itinerary Curation": {
    name: "Bespoke Expedition Itinerary Curation",
    priceInr: 3999,
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "Independent Traveler Visa Strategy": {
    name: "Independent Traveler Visa Strategy",
    priceInr: 2499,
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
  "1-on-1 Explorer Strategy Session": {
    name: "1-on-1 Explorer Strategy Session",
    priceInr: 1999,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80&fm=webp",
  },
};

export interface ValidatedOrderLine {
  name: string;
  unitPriceInr: number;
  quantity: number;
  image: string;
}

export interface ComputedOrderSummary {
  lines: ValidatedOrderLine[];
  subtotalInr: number;
  discountPercent: number;
  discountAmountInr: number;
  shippingInr: number;
  totalInr: number;
  itemCount: number;
}

/**
 * Validates cart items and computes subtotal, promo discount (EXPEDITION = 15% off),
 * shipping fee (free over ₹2,000, otherwise ₹150), and final payable total.
 */
export function computeAuthoritativeOrder(
  rawItems: unknown,
  couponCode?: unknown
): ComputedOrderSummary {
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 25) {
    throw new Error("Order must contain between 1 and 25 valid catalog items.");
  }

  // Merge duplicate item names in a Map while capping quantity per item at 20
  const aggregated = new Map<string, number>();

  for (const raw of rawItems) {
    if (!raw || typeof raw !== "object") {
      throw new Error("Invalid cart item entry.");
    }
    const name = typeof (raw as { name?: unknown }).name === "string" ? (raw as { name: string }).name.trim() : "";
    const catalogEntry = Object.prototype.hasOwnProperty.call(AUTHORITATIVE_CATALOG, name)
      ? AUTHORITATIVE_CATALOG[name]
      : undefined;
    if (!catalogEntry) {
      throw new Error(`Unknown catalog product: ${name.slice(0, 60) || "unspecified"}`);
    }

    const qtyRaw = Number((raw as { quantity?: unknown }).quantity);
    if (!Number.isInteger(qtyRaw) || qtyRaw < 1 || qtyRaw > 20) {
      throw new Error(`Invalid quantity for ${catalogEntry.name}.`);
    }

    const prevQty = aggregated.get(catalogEntry.name) || 0;
    aggregated.set(catalogEntry.name, Math.min(20, prevQty + qtyRaw));
  }

  const lines: ValidatedOrderLine[] = [];
  let subtotalInr = 0;
  let itemCount = 0;

  for (const [name, quantity] of aggregated.entries()) {
    const entry = AUTHORITATIVE_CATALOG[name];
    lines.push({
      name: entry.name,
      unitPriceInr: entry.priceInr,
      quantity,
      image: entry.image,
    });
    subtotalInr += entry.priceInr * quantity;
    itemCount += quantity;
  }

  const cleanCoupon =
    typeof couponCode === "string" ? couponCode.trim().toUpperCase().slice(0, 32) : "";
  const discountPercent = cleanCoupon === "EXPEDITION" ? 15 : 0;
  const discountAmountInr = Math.floor(subtotalInr * (discountPercent / 100));
  const shippingInr = subtotalInr > 2000 ? 0 : 150;
  const totalInr = Math.max(1, subtotalInr - discountAmountInr + shippingInr);

  return {
    lines,
    subtotalInr,
    discountPercent,
    discountAmountInr,
    shippingInr,
    totalInr,
    itemCount,
  };
}
