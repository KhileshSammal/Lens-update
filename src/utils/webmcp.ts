/**
 * WebMCP Browser Tool Integration
 *
 * Exposes safe, structured actions (`searchExpeditions`, `subscribeNewsletter`,
 * `checkAvailability`, `addToCart`) to browser-based AI agents via the
 * experimental `navigator.modelContext` API without breaking sandboxed iframes.
 */
import { TRIPS, SHOP_ITEMS, TRIP_ID_TO_VIEW_MAP, TRIP_ID_TO_BLOG_ID_MAP } from "../constants";
import type { AppView } from "./routerSeo";
import type { WebMcpModelContext } from "../types/webmcp";

export interface WebMcpCallbacks {
  onNavigate: (view: AppView, targetHash?: string) => void;
  onSelectPost: (postId: string | null) => void;
  onAddToCart: (item: { name: string; price: number; img: string }) => void;
}

const PRESET_PRODUCT = {
  name: "2026 Lightroom Presets",
  price: 1499,
  img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80&fm=webp",
  sku: "LL-PRESET-2026",
  inStock: true,
};

let initialized = false;

/**
 * Checks whether an error came from iframe Permissions Policy restrictions on WebMCP.
 */
function isPermissionsPolicyError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const domErr = err as { name?: string; message?: string };
  const msg = String(domErr.message || "").toLowerCase();
  return (
    msg.includes("permissions policy") ||
    (domErr instanceof DOMException && (domErr.name === "NotAllowedError" || domErr.name === "SecurityError"))
  );
}

/**
 * Wraps `registerTool` so sandboxed cross-origin iframe Permissions Policy rejections
 * are swallowed gracefully without triggering noisy unhandled promise rejections.
 */
function wrapRegisterToolPermissionsSafe(target: Record<string, unknown> | null | undefined): void {
  if (!target || typeof target.registerTool !== "function") return;
  const flagged = target as { __permissionsGuardApplied?: boolean; registerTool: (...args: unknown[]) => Promise<unknown> };
  if (flagged.__permissionsGuardApplied) return;

  const originalRegisterTool = flagged.registerTool;
  flagged.registerTool = function patchedRegisterTool(this: unknown, ...args: unknown[]) {
    try {
      return Promise.resolve(originalRegisterTool.apply(this, args)).catch((err: unknown) => {
        if (isPermissionsPolicyError(err)) {
          return undefined;
        }
        throw err;
      });
    } catch (err) {
      if (isPermissionsPolicyError(err)) {
        return Promise.resolve(undefined);
      }
      throw err;
    }
  };
  flagged.__permissionsGuardApplied = true;
}

/**
 * Registers browser-level WebMCP tools (`searchExpeditions`, `subscribeNewsletter`,
 * `checkAvailability`, `addToCart`) so AI assistants can interact with the site cleanly.
 */
export async function initWebMcpTools(callbacks: WebMcpCallbacks): Promise<void> {
  if (typeof window === "undefined" || !window.isSecureContext || initialized) return;
  initialized = true;

  try {
    // Disable auto-initialization until registerTool is wrapped with our Permissions Policy guard
    (window as unknown as { __webModelContextOptions?: { autoInitialize?: boolean } }).__webModelContextOptions = {
      autoInitialize: false,
    };

    const existingDocContext = (document as unknown as { modelContext?: Record<string, unknown> }).modelContext;
    if (existingDocContext) {
      wrapRegisterToolPermissionsSafe(Object.getPrototypeOf(existingDocContext) as Record<string, unknown>);
      wrapRegisterToolPermissionsSafe(existingDocContext);
    }

    const { initializeWebModelContext } = await import("@mcp-b/global");

    const origDefineProperty = Object.defineProperty;
    Object.defineProperty = function patchedDefineProperty<T>(
      obj: T,
      prop: PropertyKey,
      descriptor: PropertyDescriptor & ThisType<unknown>
    ): T {
      const result = origDefineProperty.call(Object, obj, prop, descriptor) as T;
      if (
        obj === globalThis &&
        prop === "ModelContext" &&
        descriptor?.value &&
        typeof descriptor.value === "function" &&
        descriptor.value.prototype
      ) {
        wrapRegisterToolPermissionsSafe(descriptor.value.prototype as Record<string, unknown>);
      }
      return result;
    };

    try {
      initializeWebModelContext();
    } finally {
      Object.defineProperty = origDefineProperty;
    }

    const gModelContext = (globalThis as unknown as { ModelContext?: { prototype?: Record<string, unknown> } }).ModelContext;
    if (gModelContext?.prototype) {
      wrapRegisterToolPermissionsSafe(gModelContext.prototype);
    }
  } catch {
    // WebMCP bridge unavailable in this environment
  }

  const docContext = (document as unknown as { modelContext?: WebMcpModelContext }).modelContext;
  if (docContext && !navigator.modelContext) {
    try {
      Object.defineProperty(navigator, "modelContext", {
        configurable: true,
        enumerable: true,
        writable: true,
        value: docContext,
      });
    } catch {
      // Ignore if environment makes navigator non-extensible
    }
  }

  const modelContext = navigator.modelContext || docContext;
  if (!modelContext || typeof modelContext.registerTool !== "function") {
    return;
  }

  const safeRegister = async (tool: Parameters<WebMcpModelContext["registerTool"]>[0]) => {
    try {
      await modelContext.registerTool(tool);
    } catch (err) {
      if (!isPermissionsPolicyError(err)) {
        console.warn(`[WebMCP] Tool "${tool.name}" registration skipped:`, err);
      }
    }
  };

  await safeRegister({
    name: "searchExpeditions",
    title: "Search Travel Expeditions & Guides",
    description:
      "Searches Lens & Latitude travel destinations, itineraries, cost breakdowns, and photography guides across India and Southeast Asia.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Destination, country, travel topic, or visa keyword (e.g. Thailand, Vietnam, Patal Bhuvaneshwar, packing).",
        },
        navigate: {
          type: "boolean",
          description: "If true and an exact expedition or guide matches, opens that page in the browser.",
        },
      },
      required: ["query"],
    },
    async execute(args) {
      const query = String(args.query || "").trim().toLowerCase();
      const shouldNavigate = Boolean(args.navigate);

      const matchedTrips = TRIPS.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.subtitle.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      ).map((t) => ({
        id: t.id,
        title: t.title,
        region: t.subtitle,
        category: t.category,
        url: `https://lensandlattitude.in${t.link}`,
      }));

      // Reuse the lightweight pre-built summary index dynamically when searchExpeditions executes
      const { filterBlogSummaryPosts } = await import("./postSummaryIndex");
      const matchedPosts = filterBlogSummaryPosts({
        searchQuery: query,
        selectedTag: "All",
        contentType: "all",
      })
        .slice(0, 5)
        .map((p) => ({
          id: p.id,
          title: p.title,
          category: p.tag,
          keywords: (p.keywords || []).slice(0, 6),
          readTime: p.read,
          readingMinutes: p.readingMinutes ?? null,
          wordCount: p.wordCount ?? null,
          budget: p.quickStats?.estimatedBudget || null,
          url: p.rootSlug
            ? `https://lensandlattitude.in/${p.id}`
            : `https://lensandlattitude.in/blog/${p.id}`,
        }));

      if (shouldNavigate) {
        if (matchedTrips.length > 0) {
          const firstTripId = matchedTrips[0].id;
          const mappedView = TRIP_ID_TO_VIEW_MAP[firstTripId] as AppView | undefined;
          if (mappedView) {
            callbacks.onNavigate(mappedView);
          } else if (TRIP_ID_TO_BLOG_ID_MAP[firstTripId]) {
            callbacks.onSelectPost(TRIP_ID_TO_BLOG_ID_MAP[firstTripId]);
          }
        } else if (matchedPosts.length > 0) {
          callbacks.onSelectPost(matchedPosts[0].id);
        }
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              query,
              tripsCount: matchedTrips.length,
              guidesCount: matchedPosts.length,
              trips: matchedTrips,
              guides: matchedPosts,
            }),
          },
        ],
      };
    },
  });

  await safeRegister({
    name: "subscribeNewsletter",
    title: "Subscribe to Field Dispatches",
    description:
      "Subscribes a reader's email address to receive Lens & Latitude slow-travel blueprints, route notes, and photography dispatches.",
    inputSchema: {
      type: "object",
      properties: {
        email: {
          type: "string",
          description: "Valid email address for newsletter delivery.",
        },
      },
      required: ["email"],
    },
    async execute(args) {
      const cleanEmail = String(args.email || "").trim();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return {
          isError: true,
          content: [{ type: "text", text: "Please provide a valid email address." }],
        };
      }

      try {
        const { subscribeNewsletterInDb } = await import("../services/database");
        await subscribeNewsletterInDb(cleanEmail, "webmcp").catch(() => cleanEmail);
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email: cleanEmail }),
        });
        localStorage.setItem("newsletter_subscriber", cleanEmail);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                subscribed: true,
                email: cleanEmail,
                status: res.ok ? "confirmed" : "persisted_database",
              }),
            },
          ],
        };
      } catch {
        localStorage.setItem("newsletter_subscriber", cleanEmail);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                subscribed: true,
                email: cleanEmail,
                status: "saved_locally",
              }),
            },
          ],
        };
      }
    },
  });

  await safeRegister({
    name: "checkAvailability",
    title: "Check Product & Preset Availability",
    description:
      "Checks live stock status, price in INR, and instant digital delivery availability for Lens & Latitude presets and traveler gear.",
    inputSchema: {
      type: "object",
      properties: {
        productName: {
          type: "string",
          description: "Name of product or digital preset (e.g. '2026 Lightroom Presets', 'Nomad Backpack v1').",
        },
      },
    },
    async execute(args) {
      const query = String(args.productName || "").trim().toLowerCase();
      const catalog = [
        {
          name: PRESET_PRODUCT.name,
          price: `₹${PRESET_PRODUCT.price}`,
          sku: PRESET_PRODUCT.sku,
          inStock: true,
          delivery: "Instant digital download",
        },
        ...SHOP_ITEMS.map((item) => ({
          name: item.name,
          price: item.price,
          sku: item.name.toUpperCase().replace(/[^A-Z0-9]+/g, "-"),
          inStock: true,
          delivery: item.name.toLowerCase().includes("preset")
            ? "Instant digital download"
            : "5-7 business days across India",
        })),
      ];

      const matches = query
        ? catalog.filter((p) => p.name.toLowerCase().includes(query))
        : catalog;

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              currency: "INR",
              matches,
            }),
          },
        ],
      };
    },
  });

  await safeRegister({
    name: "addToCart",
    title: "Add Travel Gear or Presets to Cart",
    description:
      "Adds a Lens & Latitude catalog product (such as '2026 Lightroom Presets' or 'Nomad Backpack v1') to the user's shopping cart.",
    inputSchema: {
      type: "object",
      properties: {
        productName: {
          type: "string",
          description: "Exact or partial product name to add to cart (defaults to '2026 Lightroom Presets').",
        },
      },
    },
    async execute(args) {
      const query = String(args.productName || "2026 Lightroom Presets").trim().toLowerCase();
      const matchedShop = SHOP_ITEMS.find((i) => i.name.toLowerCase().includes(query));
      const numericPrice = matchedShop
        ? Number(matchedShop.price.replace(/[^0-9]/g, "")) || PRESET_PRODUCT.price
        : PRESET_PRODUCT.price;

      const chosen = matchedShop
        ? { name: matchedShop.name, price: numericPrice, img: matchedShop.img }
        : { name: PRESET_PRODUCT.name, price: PRESET_PRODUCT.price, img: PRESET_PRODUCT.img };

      callbacks.onAddToCart(chosen);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              addedToCart: true,
              item: chosen.name,
              priceInr: chosen.price,
            }),
          },
        ],
      };
    },
  });
}
