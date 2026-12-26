import { useState, useEffect, useMemo, useCallback, useRef, lazy, Suspense, startTransition, type ComponentType, type ComponentProps, type FC } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { TRIP_ID_TO_VIEW_MAP, TRIP_ID_TO_BLOG_ID_MAP } from "./constants";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Directory } from "./components/Directory";
import { PortfolioGallery } from "./components/PortfolioGallery";
import { BlogSection } from "./components/BlogSection";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { parseCurrentRoute, routeToPath, updatePageSeo, AppView } from "./utils/routerSeo";

export interface CartItem {
  name: string;
  price: number;
  img: string;
  quantity: number;
}

const MAX_CART_ITEMS = 30;
const MAX_ITEM_QUANTITY = 20;

function ssrLazy<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>
): FC<ComponentProps<T>> & { preload: () => Promise<void> } {
  let LoadedComponent: T | null = null;
  let loadPromise: Promise<{ default: T }> | null = null;

  const ensureLoaded = () => {
    if (!loadPromise) {
      loadPromise = loader().then((mod) => {
        LoadedComponent = mod.default;
        return mod;
      });
    }
    return loadPromise;
  };

  const LazyComponent = lazy(ensureLoaded);
  const PreloadableComponent = ((props: ComponentProps<T>) => {
    if (LoadedComponent) {
      const Resolved = LoadedComponent;
      return <Resolved {...props} />;
    }
    return <LazyComponent {...props} />;
  }) as FC<ComponentProps<T>> & { preload: () => Promise<void> };

  PreloadableComponent.preload = async () => {
    await ensureLoaded();
  };

  return PreloadableComponent;
}

// Lazy-load secondary pages and modals so the initial home page bundle stays small and fast
const DatabaseConsoleModal = ssrLazy(() =>
  import("./components/DatabaseConsoleModal").then((m) => ({ default: m.DatabaseConsoleModal }))
);
const NewsletterPromptModal = ssrLazy(() =>
  import("./components/NewsletterPromptModal").then((m) => ({ default: m.NewsletterPromptModal }))
);
const ContactView = ssrLazy(() =>
  import("./components/ContactView").then((m) => ({ default: m.ContactView }))
);
const BlogArchive = ssrLazy(() =>
  import("./components/BlogArchive").then((m) => ({ default: m.BlogArchive }))
);
const CheckoutView = ssrLazy(() =>
  import("./components/CheckoutView").then((m) => ({ default: m.CheckoutView }))
);
const ShopView = ssrLazy(() =>
  import("./components/ShopView").then((m) => ({ default: m.ShopView }))
);
const ThailandDiariesView = ssrLazy(() =>
  import("./components/ThailandDiariesView").then((m) => ({ default: m.ThailandDiariesView }))
);
const ThailandDec2026ExpeditionView = ssrLazy(() =>
  import("./components/ThailandDec2026ExpeditionView").then((m) => ({
    default: m.ThailandDec2026ExpeditionView,
  }))
);
const MalaysiaExpeditionView = ssrLazy(() =>
  import("./components/MalaysiaExpeditionView").then((m) => ({ default: m.MalaysiaExpeditionView }))
);
const AmritsarExpeditionView = ssrLazy(() =>
  import("./components/AmritsarExpeditionView").then((m) => ({ default: m.AmritsarExpeditionView }))
);
const KeralaExpeditionView = ssrLazy(() =>
  import("./components/KeralaExpeditionView").then((m) => ({ default: m.KeralaExpeditionView }))
);
const PatalBhuvaneshwarExpeditionView = ssrLazy(() =>
  import("./components/PatalBhuvaneshwarExpeditionView").then((m) => ({
    default: m.PatalBhuvaneshwarExpeditionView,
  }))
);
const RishikeshExpeditionView = ssrLazy(() =>
  import("./components/RishikeshExpeditionView").then((m) => ({ default: m.RishikeshExpeditionView }))
);
const DelhiExpeditionView = ssrLazy(() =>
  import("./components/DelhiExpeditionView").then((m) => ({ default: m.DelhiExpeditionView }))
);
const GoaExpeditionView = ssrLazy(() =>
  import("./components/GoaExpeditionView").then((m) => ({ default: m.GoaExpeditionView }))
);
const VietnamExpeditionView = ssrLazy(() =>
  import("./components/VietnamExpeditionView").then((m) => ({ default: m.VietnamExpeditionView }))
);
const ExploringSoonView = ssrLazy(() =>
  import("./components/ExploringSoonView").then((m) => ({ default: m.ExploringSoonView }))
);
const BioView = ssrLazy(() =>
  import("./components/BioView").then((m) => ({ default: m.BioView }))
);
const PolicyPageView = ssrLazy(() =>
  import("./components/PolicyPageView").then((m) => ({ default: m.PolicyPageView }))
);
const AdminPortalView = ssrLazy(() =>
  import("./components/AdminPortalView").then((m) => ({ default: m.AdminPortalView }))
);
const AdminNewsletterDashboard = ssrLazy(() =>
  import("./components/AdminNewsletterDashboard").then((m) => ({
    default: m.AdminNewsletterDashboard,
  }))
);

/**
 * Fallback spinner displayed briefly while a lazy-loaded page chunk downloads.
 */
const ViewLoadingFallback = () => (
  <div className="min-h-[40vh] flex flex-col items-center justify-center bg-bg text-text-main py-16 transition-colors" aria-busy="true">
    <div className="w-8 h-8 border-2 border-accent/20 border-t-accent rounded-full animate-spin mb-3" />
    <span className="font-ui text-[11px] uppercase tracking-widest text-text-dim">Loading...</span>
  </div>
);

/**
 * Reads and strictly validates any previously saved cart array from localStorage.
 * Discards malformed or tampered items so corrupted storage never crashes the UI.
 */
function loadValidatedCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem("latitude_cart");
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (item): item is CartItem =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof item.name === "string" &&
          item.name.trim().length > 0 &&
          typeof item.price === "number" &&
          Number.isFinite(item.price) &&
          item.price > 0 &&
          typeof item.img === "string" &&
          (item.img.startsWith("https://") || item.img.startsWith("/"))
      )
      .slice(0, MAX_CART_ITEMS)
      .map((item) => ({
        name: item.name.slice(0, 120),
        price: Math.round(item.price),
        img: item.img.slice(0, 500),
        quantity:
          typeof item.quantity === "number" && Number.isFinite(item.quantity)
            ? Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.round(item.quantity)))
            : 1,
      }));
  } catch {
    return [];
  }
}

/**
 * Scrolls smoothly to an HTML element ID such as "#directory" or "directory"
 * without using querySelector (which throws SyntaxError on unexpected hash strings).
 */
function scrollToSectionById(hashOrId: string, block: ScrollLogicalPosition = "start"): void {
  const cleanId = hashOrId.replace(/^#/, "").trim();
  if (!cleanId) return;
  const element = document.getElementById(cleanId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block });
  }
}

/**
 * Preloads the lazy page module for the initial route before client hydration so
 * React 19 hydrateRoot matches server-rendered markup without a Suspense fallback flash.
 */
export async function preloadRouteModule(pathname: string, hash: string = ""): Promise<void> {
  const { view } = parseCurrentRoute(pathname, hash);
  switch (view) {
    case "blog-archive":
      await BlogArchive.preload();
      break;
    case "shop":
      await ShopView.preload();
      break;
    case "checkout":
      await CheckoutView.preload();
      break;
    case "contact":
      await ContactView.preload();
      break;
    case "bio":
      await BioView.preload();
      break;
    case "thailand-diaries":
      await ThailandDiariesView.preload();
      break;
    case "thailand-2026-expedition":
      await ThailandDec2026ExpeditionView.preload();
      break;
    case "malaysia-expedition":
      await MalaysiaExpeditionView.preload();
      break;
    case "amritsar-expedition":
      await AmritsarExpeditionView.preload();
      break;
    case "kerala-expedition":
      await KeralaExpeditionView.preload();
      break;
    case "patal-bhuvaneshwar-expedition":
      await PatalBhuvaneshwarExpeditionView.preload();
      break;
    case "rishikesh-expedition":
      await RishikeshExpeditionView.preload();
      break;
    case "delhi-expedition":
      await DelhiExpeditionView.preload();
      break;
    case "goa-expedition":
      await GoaExpeditionView.preload();
      break;
    case "vietnam-expedition":
      await VietnamExpeditionView.preload();
      break;
    case "mulki-expedition":
    case "andaman-expedition":
    case "philippines-expedition":
    case "nepal-expedition":
      await ExploringSoonView.preload();
      break;
    case "privacy-policy":
    case "terms-of-use":
    case "disclaimer":
    case "shipping-policy":
    case "return-policy":
      await PolicyPageView.preload();
      break;
    case "admin-portal":
      await AdminPortalView.preload();
      break;
    case "admin-newsletter":
      await AdminNewsletterDashboard.preload();
      break;
    default:
      break;
  }
}

/**
 * Main controller component managing SPA routing, SEO sync, cart persistence,
 * toast alerts, and lazy route prefetching.
 */
function AppContent({ initialUrl }: { initialUrl?: string }) {
  const { theme, toggleTheme } = useTheme();

  // Parse the initial URL consistently on both server (initialUrl) and browser (window.location)
  const initialRoute = useMemo(() => {
    if (typeof window !== "undefined") {
      return parseCurrentRoute(window.location.pathname, window.location.hash);
    }
    return parseCurrentRoute(initialUrl || "/", "");
  }, [initialUrl]);

  const [view, setView] = useState<AppView>(initialRoute.view);
  const [activeBlogPostId, setActiveBlogPostId] = useState<string | null>(initialRoute.activeBlogPostId);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDatabaseConsoleOpen, setIsDatabaseConsoleOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  // Refs allow stable callbacks to read current cart items and prevent overwriting storage prior to hydration
  const cartRef = useRef<CartItem[]>(cart);
  cartRef.current = cart;
  const hasHydratedCartRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  // Clean up any pending scroll timer when the component unmounts
  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  // Single source of truth for syncing document <title>, canonical URL, and JSON-LD SEO tags
  useEffect(() => {
    const path = routeToPath(view, activeBlogPostId);
    if (window.location.pathname !== path && !window.location.hash.startsWith("#/")) {
      window.history.replaceState({}, "", path);
    }
    updatePageSeo(view, activeBlogPostId);
  }, [view, activeBlogPostId]);

  // Keep React state in sync when the user clicks Browser Back / Forward
  useEffect(() => {
    const handlePopState = () => {
      const route = parseCurrentRoute(window.location.pathname, window.location.hash);
      void preloadRouteModule(window.location.pathname, window.location.hash);
      startTransition(() => {
        setView(route.view);
        setActiveBlogPostId(route.activeBlogPostId);
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Scroll to deep-linked anchor section on initial load (e.g. /#directory)
  useEffect(() => {
    if (!initialRoute.targetHash) return;
    const timer = window.setTimeout(() => {
      scrollToSectionById(initialRoute.targetHash!);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [initialRoute]);

  // Hydrate saved cart items after initial mount so SSR HTML matches first client render
  useEffect(() => {
    setHasMounted(true);
    const saved = loadValidatedCartFromStorage();
    hasHydratedCartRef.current = true;
    if (saved.length > 0) {
      setCart(saved);
    }
  }, []);

  // Persist cart changes to localStorage only after initial hydration completes
  useEffect(() => {
    if (!hasHydratedCartRef.current) return;
    try {
      localStorage.setItem("latitude_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart:", e);
    }
  }, [cart]);

  // Automatically hide toast notifications after 3 seconds
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Prefetch frequently visited page chunks during browser idle time (skip if user enabled Data Saver)
  useEffect(() => {
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (navConn?.saveData) return;

    const prefetchRoutes = () => {
      void BlogArchive.preload();
      void BioView.preload();
      void ContactView.preload();
      void ShopView.preload();
      void ThailandDiariesView.preload();
      void ThailandDec2026ExpeditionView.preload();
      void MalaysiaExpeditionView.preload();
      void VietnamExpeditionView.preload();
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(prefetchRoutes, { timeout: 1000 });
      return () => {
        if (typeof window.cancelIdleCallback === "function") {
          window.cancelIdleCallback(idleId);
        }
      };
    }

    const fallbackTimer = globalThis.setTimeout(prefetchRoutes, 600);
    return () => globalThis.clearTimeout(fallbackTimer);
  }, []);

  /**
   * Adds an item to the cart (or increments its quantity up to MAX_ITEM_QUANTITY).
   * Keeps the React state updater completely pure and triggers toast feedback separately.
   */
  const handleAddToCart = useCallback((item: { name: string; price: number; img: string }) => {
    const existingItem = cartRef.current.find((i) => i.name === item.name);

    if (existingItem && existingItem.quantity >= MAX_ITEM_QUANTITY) {
      setToastMessage(`Maximum limit (${MAX_ITEM_QUANTITY}) reached for ${item.name}.`);
      return;
    }

    if (!existingItem && cartRef.current.length >= MAX_CART_ITEMS) {
      setToastMessage(`Cart limit of ${MAX_CART_ITEMS} items reached.`);
      return;
    }

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.name === item.name);
      if (idx > -1) {
        const nextCart = [...prev];
        nextCart[idx] = {
          ...nextCart[idx],
          quantity: Math.min(MAX_ITEM_QUANTITY, nextCart[idx].quantity + 1),
        };
        return nextCart;
      }
      if (prev.length >= MAX_CART_ITEMS) return prev;
      return [...prev, { ...item, quantity: 1 }];
    });

    setToastMessage(
      existingItem ? `Updated quantity of ${item.name}!` : `Added ${item.name} to cart!`
    );
  }, []);

  const handleRemoveFromCart = useCallback((name: string) => {
    setCart((prev) => prev.filter((item) => item.name !== name));
    setToastMessage("Removed from cart.");
  }, []);

  const handleUpdateQuantity = useCallback((name: string, quantity: number) => {
    const safeQty = Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.round(Number(quantity) || 1)));
    setCart((prev) =>
      prev.map((item) => (item.name === name ? { ...item, quantity: safeQty } : item))
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const totalCartItems = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [cart]);

  /**
   * Navigates to a primary view, pushes clean history URL, and scrolls cleanly.
   */
  const handleNavigate = useCallback((targetView: AppView, targetHash?: string) => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    const newPath = routeToPath(targetView, null);
    void preloadRouteModule(newPath, targetHash || "");
    startTransition(() => {
      setView(targetView);
      setActiveBlogPostId(null);
    });

    if (window.location.pathname !== newPath) {
      window.history.pushState({}, "", newPath);
    }

    if (targetView === "home") {
      if (targetHash) {
        scrollTimerRef.current = window.setTimeout(() => {
          scrollToSectionById(targetHash, "start");
          scrollTimerRef.current = null;
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  /**
   * Opens either a specific blog article by ID or the full archive list view.
   */
  const handleSelectPost = useCallback((postId: string | null) => {
    const isList = !postId || postId === "archive-list";
    const selectedId = isList ? null : postId;
    const newPath = routeToPath("blog-archive", selectedId);
    void preloadRouteModule(newPath);
    startTransition(() => {
      setActiveBlogPostId(selectedId);
      setView("blog-archive");
    });

    if (window.location.pathname !== newPath) {
      window.history.pushState({}, "", newPath);
    }
    window.scrollTo({ top: 0 });
  }, []);

  /**
   * Opens an expedition page (for full interactive guides) or falls back to its blog article.
   */
  const handleSelectTrip = useCallback(
    (id: number) => {
      const mappedView = TRIP_ID_TO_VIEW_MAP[id] as AppView | undefined;
      if (mappedView) {
        handleNavigate(mappedView);
      } else if (TRIP_ID_TO_BLOG_ID_MAP[id]) {
        handleSelectPost(TRIP_ID_TO_BLOG_ID_MAP[id]);
      } else {
        handleNavigate("home");
      }
    },
    [handleNavigate, handleSelectPost]
  );

  // Stable callbacks prevent memoized child sections (Header, About, Modal) from re-rendering unnecessarily
  const handleReadBio = useCallback(() => handleNavigate("bio"), [handleNavigate]);
  const handleBackToHome = useCallback(() => handleNavigate("home"), [handleNavigate]);
  const handleOpenCheckout = useCallback(() => handleNavigate("checkout"), [handleNavigate]);
  const handleOpenDatabaseConsole = useCallback(() => setIsDatabaseConsoleOpen(true), []);
  const handleCloseDatabaseConsole = useCallback(() => setIsDatabaseConsoleOpen(false), []);

  // Register WebMCP tools during browser idle time so AI polyfill never competes with initial paint
  useEffect(() => {
    let cancelled = false;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const registerTools = () => {
      if (cancelled) return;
      void import("./utils/webmcp").then(({ initWebMcpTools }) => {
        if (!cancelled) {
          void initWebMcpTools({
            onNavigate: handleNavigate,
            onSelectPost: handleSelectPost,
            onAddToCart: handleAddToCart,
          });
        }
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(registerTools, { timeout: 2000 });
    } else {
      timerId = globalThis.setTimeout(registerTools, 800);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        globalThis.clearTimeout(timerId);
      }
    };
  }, [handleNavigate, handleSelectPost, handleAddToCart]);

  const homeBreadcrumbNav = (
    <nav
      aria-label="Breadcrumb"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-6 text-[11px] font-ui uppercase tracking-widest text-text-dim"
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("home");
            }}
            className="text-accent hover:underline font-bold"
          >
            Home
          </a>
        </li>
        <li aria-hidden="true" className="text-border-main">/</li>
        <li>
          <a
            href="/destinations"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("home", "#directory");
            }}
            className="hover:text-accent transition-colors"
          >
            India &amp; Southeast Asia Expeditions
          </a>
        </li>
        <li aria-hidden="true" className="text-border-main">/</li>
        <li aria-current="page" className="text-text-main font-semibold">
          Field Journal &amp; Portfolio
        </li>
      </ol>
    </nav>
  );

  /**
   * Renders the active view based on the current route state.
   */
  const renderCurrentView = () => {
    switch (view) {
      case "blog-archive":
        return (
          <BlogArchive
            onBackToHome={handleBackToHome}
            openBlogPostId={activeBlogPostId}
            onSelectBlogPost={handleSelectPost}
            onNavigate={handleNavigate}
          />
        );

      case "shop":
        return (
          <ShopView
            onBackToHome={handleBackToHome}
            onAddToCart={handleAddToCart}
            onOpenCheckout={handleOpenCheckout}
            cartCount={totalCartItems}
          />
        );

      case "checkout":
        return (
          <CheckoutView
            cartItems={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onClearCart={handleClearCart}
            onBackToHome={handleBackToHome}
          />
        );

      case "contact":
        return <ContactView onBackToHome={handleBackToHome} onNavigate={handleNavigate} />;

      case "thailand-diaries":
        return <ThailandDiariesView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "thailand-2026-expedition":
        return (
          <ThailandDec2026ExpeditionView
            onBackToHome={handleBackToHome}
            onOpenBlog={handleSelectPost}
          />
        );

      case "malaysia-expedition":
        return <MalaysiaExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "amritsar-expedition":
        return <AmritsarExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "kerala-expedition":
        return <KeralaExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "patal-bhuvaneshwar-expedition":
        return <PatalBhuvaneshwarExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "rishikesh-expedition":
        return <RishikeshExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "delhi-expedition":
        return <DelhiExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "goa-expedition":
        return <GoaExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "vietnam-expedition":
        return <VietnamExpeditionView onBackToHome={handleBackToHome} onOpenBlog={handleSelectPost} />;

      case "mulki-expedition":
        return (
          <ExploringSoonView
            locationName="Mulki Expedition"
            subtitle="Karnataka Surfing Haven"
            bgImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80&fm=webp"
            category="India Expeditions"
            expectedDate="Late 2026"
            onBackToHome={handleBackToHome}
          />
        );

      case "andaman-expedition":
        return (
          <ExploringSoonView
            locationName="Andaman Islands"
            subtitle="Emerald Archipelago"
            bgImage="https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80&fm=webp"
            category="India Expeditions"
            expectedDate="Early 2027"
            onBackToHome={handleBackToHome}
          />
        );

      case "philippines-expedition":
        return (
          <ExploringSoonView
            locationName="Philippines Expedition"
            subtitle="Tropical Archipelagos"
            bgImage="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80&fm=webp"
            category="International Expeditions"
            expectedDate="Mid 2027"
            onBackToHome={handleBackToHome}
          />
        );

      case "nepal-expedition":
        return (
          <ExploringSoonView
            locationName="Nepal Heights"
            subtitle="Himalayan Sanctuary"
            bgImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80&fm=webp"
            category="International Expeditions"
            expectedDate="Autumn 2026"
            onBackToHome={handleBackToHome}
          />
        );

      case "bio":
        return <BioView onBackToHome={handleBackToHome} />;

      case "portfolio":
        return (
          <div className="pt-20">
            <PortfolioGallery headingAs="h1" />
          </div>
        );

      case "destinations":
        return (
          <div className="pt-20">
            <Directory onSelectTrip={handleSelectTrip} />
            <FAQSection />
            <ContactSection onNavigate={handleNavigate} />
          </div>
        );

      case "privacy-policy":
      case "terms-of-use":
      case "disclaimer":
      case "shipping-policy":
      case "return-policy":
        return <PolicyPageView policyType={view} onNavigate={handleNavigate} />;

      case "admin-portal":
        return (
          <AdminPortalView
            initialSection="overview"
            onBackToHome={handleBackToHome}
            onSelectPost={handleSelectPost}
          />
        );

      case "admin-newsletter":
        return <AdminNewsletterDashboard onBackToHome={handleBackToHome} />;

      case "faq":
        return <FAQSection asPage onBackToHome={handleBackToHome} />;

      case "home":
      default:
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            {view === "home" && homeBreadcrumbNav}
            <About onReadBio={handleReadBio} />
            <Directory onSelectTrip={handleSelectTrip} />
            <PortfolioGallery />
            <BlogSection onSelectPost={handleSelectPost} />
            <ContactSection onNavigate={handleNavigate} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg selection:bg-accent selection:text-black overflow-x-clip">
      <ScrollProgressBar />
      <Header
        currentView={view}
        onNavigate={handleNavigate}
        onSelectPost={handleSelectPost}
        totalCartItems={totalCartItems}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenDatabaseConsole={handleOpenDatabaseConsole}
      />

      <main>
        <Suspense fallback={<ViewLoadingFallback />}>{renderCurrentView()}</Suspense>
      </main>

      <Footer onNavigate={handleNavigate} onOpenAccount={handleOpenDatabaseConsole} />

      {hasMounted && (
        <Suspense fallback={null}>
          <NewsletterPromptModal />
        </Suspense>
      )}

      {isDatabaseConsoleOpen && (
        <Suspense fallback={null}>
          <DatabaseConsoleModal
            isOpen={isDatabaseConsoleOpen}
            onClose={handleCloseDatabaseConsole}
            onNavigate={handleNavigate}
            onSelectPost={handleSelectPost}
          />
        </Suspense>
      )}

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 right-4 sm:right-auto sm:left-6 md:bottom-8 z-[100] bg-zinc-950 border border-accent/40 text-white px-5 py-3.5 rounded-lg shadow-2xl flex items-center gap-3 sm:max-w-sm font-sans always-dark print:hidden"
          >
            <p className="text-xs tracking-wide font-ui font-semibold">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App({ initialUrl }: { initialUrl?: string }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <AppContent initialUrl={initialUrl} />
          </MotionConfig>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
