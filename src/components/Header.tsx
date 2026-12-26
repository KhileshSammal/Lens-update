import {
  PenTool,
  Clock,
  ChevronDown,
  Menu,
  ShoppingCart,
  Search,
  Sun,
  Moon,
  Sparkles,
  Loader2,
  User as UserIcon,
  X as CloseIcon,
} from "lucide-react";
import React, { useState, useEffect, useMemo, useDeferredValue, useRef, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  NAV_ITEMS,
  SOCIAL_LINKS,
  TRIPS,
  SHOP_ITEMS,
  TRIP_ID_TO_VIEW_MAP,
  TRIP_ID_TO_BLOG_ID_MAP,
} from "../constants";
import { BLOG_POST_SUMMARIES } from "../data/blogSummaries";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { AppView } from "../utils/routerSeo";

// ---------------------------------------------------------------------------
// Precomputed Search Indexes (Module Scope)
// Avoids allocating lowercased strings across TRIPS, BLOG_POSTS, and SHOP_ITEMS
// on every keystroke inside the header search overlay.
// ---------------------------------------------------------------------------

const INDEXED_TRIPS = TRIPS.map((trip) => ({
  trip,
  searchText: `${trip.title} ${trip.subtitle || ""}`.toLowerCase(),
}));

const INDEXED_BLOG_POSTS = BLOG_POST_SUMMARIES.map((post) => ({
  post,
  searchText: `${post.title} ${post.tag} ${post.excerpt || ""}`.toLowerCase(),
}));

const INDEXED_SHOP_ITEMS = SHOP_ITEMS.map((item) => ({
  item,
  searchText: item.name.toLowerCase(),
}));

interface BlogDropdownItemProps {
  key?: React.Key;
  item: (typeof NAV_ITEMS)[number];
  currentView: "home" | "blog-archive";
  handleLinkClick: (e: React.MouseEvent, item: (typeof NAV_ITEMS)[number]) => void;
  onSelectPost?: (postId: string | null) => void;
  isLightHeader?: boolean;
}

/**
 * Desktop navigation dropdown previewing all Travel Journal & Field Guide posts.
 * Memoized to avoid unnecessary re-renders when cart badge or scroll state updates.
 */
const BlogDropdownItem = memo(
  ({ item, currentView, handleLinkClick, onSelectPost, isLightHeader }: BlogDropdownItemProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const linkColor =
      currentView === "blog-archive"
        ? "text-accent"
        : isLightHeader
          ? "text-zinc-800 hover:text-accent"
          : "text-white hover:text-accent";

    return (
      <div
        className="relative group py-2"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <a
          href={item.href}
          onClick={(e) => handleLinkClick(e, item)}
          aria-expanded={isOpen}
          className={`relative flex items-center gap-1.5 font-bold transition-colors ${linkColor}`}
        >
          <item.icon size={13} className="text-accent" />
          {item.name}
          <ChevronDown
            size={11}
            className={`text-accent/60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
          <span
            className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-300 ${
              currentView === "blog-archive" ? "w-full" : "w-0 group-hover:w-full"
            }`}
          />
        </a>

        {/* Invisible hover bridge between link and popover panel so cursor movement never flickers */}
        {isOpen && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-[120%] h-5 bg-transparent z-10" />
        )}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[460px] bg-zinc-950/98 backdrop-blur-xl rounded-xl border border-amber-400/20 shadow-2xl shadow-black/80 z-50 py-3.5 flex flex-col overflow-hidden text-left always-dark"
            >
              {/* Top Bar Header */}
              <div className="px-5 pb-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <PenTool size={12} />
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-200 font-extrabold font-ui uppercase tracking-widest block">
                      Travel Journal &amp; Guides
                    </span>
                  </div>
                </div>
                <span className="text-[11px] text-zinc-400 font-ui font-medium tabular-nums">
                  {BLOG_POST_SUMMARIES.length} Field Notes
                </span>
              </div>

              {/* Scrollable Post List */}
              <div className="max-h-[380px] overflow-y-auto custom-scrollbar flex flex-col py-1 px-2 space-y-1">
                {BLOG_POST_SUMMARIES.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => {
                      setIsOpen(false);
                      if (onSelectPost) {
                        onSelectPost(post.id);
                      }
                    }}
                    className="p-2.5 rounded-lg hover:bg-white/[0.07] transition-all text-left cursor-pointer group/item flex items-center gap-3.5 border border-transparent hover:border-amber-400/20"
                  >
                    {/* Thumbnail */}
                    <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 border border-white/10 bg-zinc-900 relative">
                      <img
                        src={post.img}
                        width={64}
                        height={64}
                        alt={post.title}
                        title={`${post.title} — ${post.tag} Travel Guide`}
                        className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover/item:bg-transparent transition-colors" />
                    </div>

                    {/* Text Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] uppercase tracking-wider text-amber-400 font-bold font-ui bg-amber-400/10 px-1.5 py-0.5 rounded">
                          {post.tag}
                        </span>
                        <span className="text-zinc-400 text-[10px] font-sans flex items-center gap-1">
                          <Clock size={10} className="text-zinc-400" /> {post.read}
                        </span>
                      </div>
                      <h4 className="text-[12px] leading-snug text-zinc-100 font-serif group-hover/item:text-amber-400 font-semibold transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Footer Button */}
              <div className="px-4 pt-3 border-t border-white/10 mt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    setIsOpen(false);
                    handleLinkClick(e, item);
                  }}
                  className="w-full py-2.5 text-[10px] uppercase tracking-[0.2em] font-ui font-black text-amber-400 bg-amber-400/10 hover:bg-amber-400 hover:text-black border border-amber-400/30 transition-all rounded-md cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Explore Full Journal Archive</span>
                  <ChevronDown size={12} className="-rotate-90" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

BlogDropdownItem.displayName = "BlogDropdownItem";

export interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView, targetHash?: string) => void;
  onSelectPost?: (postId: string | null) => void;
  totalCartItems?: number;
  theme?: "dark" | "light";
  toggleTheme?: () => void;
  onOpenDatabaseConsole?: () => void;
}

/**
 * Sticky Global Header & Search/Menu Overlay:
 * Supports desktop Cmd/Ctrl+K search shortcut, deferred instant client filtering,
 * and centered modal presentation on large viewports while preserving mobile drawer behavior.
 */
export const Header = memo(
  ({
    currentView,
    onNavigate,
    onSelectPost,
    totalCartItems = 0,
    theme: propsTheme,
    toggleTheme: propsToggleTheme,
    onOpenDatabaseConsole,
  }: HeaderProps) => {
    const { theme: ctxTheme, toggleTheme: ctxToggleTheme } = useTheme();
    const { user, isAdmin } = useAuth();
    const theme = propsTheme ?? ctxTheme;
    const toggleTheme = propsToggleTheme ?? ctxToggleTheme;

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const deferredSearchQuery = useDeferredValue(searchQuery);
    const [aiAdvice, setAiAdvice] = useState<string | null>(null);
    const [isAiLoading, setIsAiLoading] = useState(false);

    const searchInputRef = useRef<HTMLInputElement>(null);
    const advisorAbortRef = useRef<AbortController | null>(null);

    // Abort any in-flight AI advisor request if the Header unmounts
    useEffect(() => {
      return () => {
        advisorAbortRef.current?.abort();
      };
    }, []);

    /**
     * Queries the backend /api/ai/expedition-advisor route when no static result matches.
     * Cancels any previous pending request first to prevent out-of-order state updates.
     */
    const fetchAiAdvice = async (query: string) => {
      const cleanQuery = query.trim().slice(0, 400);
      if (!cleanQuery || isAiLoading) return;

      advisorAbortRef.current?.abort();
      const controller = new AbortController();
      advisorAbortRef.current = controller;

      setIsAiLoading(true);
      setAiAdvice(null);
      try {
        const res = await fetch("/api/ai/expedition-advisor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: cleanQuery }),
          signal: controller.signal,
        });
        const data = await res.json();
        if (!controller.signal.aborted) {
          setAiAdvice(data.reply || "No insights found for this query.");
        }
      } catch (err: any) {
        if (err?.name !== "AbortError") {
          setAiAdvice("Unable to load AI expedition intelligence at this moment.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsAiLoading(false);
        }
      }
    };

    // Single pass across pre-indexed lowercase entries using deferred input to keep typing 60fps
    const { filteredTrips, filteredBlogPosts, filteredShopItems } = useMemo(() => {
      const normalizedQuery = deferredSearchQuery.trim().toLowerCase();
      if (!normalizedQuery) {
        return {
          filteredTrips: [] as typeof TRIPS,
          filteredBlogPosts: [] as (typeof BLOG_POST_SUMMARIES)[number][],
          filteredShopItems: [] as typeof SHOP_ITEMS,
        };
      }

      return {
        filteredTrips: INDEXED_TRIPS.filter((entry) => entry.searchText.includes(normalizedQuery)).map(
          (entry) => entry.trip
        ),
        filteredBlogPosts: INDEXED_BLOG_POSTS.filter((entry) =>
          entry.searchText.includes(normalizedQuery)
        ).map((entry) => entry.post),
        filteredShopItems: INDEXED_SHOP_ITEMS.filter((entry) =>
          entry.searchText.includes(normalizedQuery)
        ).map((entry) => entry.item),
      };
    }, [deferredSearchQuery]);

    const navigateToTrip = (id: number) => {
      setIsMobileMenuOpen(false);
      setSearchQuery("");
      const mappedView = TRIP_ID_TO_VIEW_MAP[id] as AppView | undefined;
      if (mappedView) {
        onNavigate(mappedView);
      } else if (TRIP_ID_TO_BLOG_ID_MAP[id] && onSelectPost) {
        onSelectPost(TRIP_ID_TO_BLOG_ID_MAP[id]);
      } else {
        onNavigate("home");
      }
    };

    const navigateToShopItem = () => {
      setIsMobileMenuOpen(false);
      setSearchQuery("");
      onNavigate("shop");
    };

    // Throttled scroll listener via rAF to avoid forced style recalculation on every scroll pixel
    useEffect(() => {
      let ticking = false;
      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            setIsScrolled(window.scrollY > 50);
            ticking = false;
          });
          ticking = true;
        }
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Global keyboard shortcut: Cmd/Ctrl + K toggles search modal; Escape closes it cleanly (mounted once)
    useEffect(() => {
      const handleGlobalKeyDown = (e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          setIsMobileMenuOpen((prev) => !prev);
          return;
        }
        if (e.key === "Escape") {
          setIsMobileMenuOpen((prev) => (prev ? false : prev));
        }
      };
      window.addEventListener("keydown", handleGlobalKeyDown);
      return () => window.removeEventListener("keydown", handleGlobalKeyDown);
    }, []);

    // Auto-focus search field whenever overlay opens and lock background scroll on mobile
    useEffect(() => {
      if (!isMobileMenuOpen) return;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const focusTimer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = previousOverflow;
      };
    }, [isMobileMenuOpen]);

    const handleLinkClick = (e: React.MouseEvent, item: (typeof NAV_ITEMS)[number]) => {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      if (item.name === "Blog") {
        onNavigate("blog-archive");
      } else if (item.name === "Shop") {
        onNavigate("shop");
      } else if (item.name === "Contact") {
        onNavigate("contact");
      } else {
        onNavigate("home", item.href);
      }
    };

    const handleLogoClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      onNavigate("home");
    };

    const isLightHeader = theme === "light";

    return (
      <>
        <header
          className={`fixed w-full z-50 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 sm:pb-2.5 transition-all duration-500 ${
            isLightHeader
              ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-200"
              : isScrolled
                ? "bg-black/95 backdrop-blur-md shadow-2xl always-dark text-white"
                : "bg-gradient-to-b from-black/60 via-black/20 to-transparent md:py-5 always-dark text-white"
          }`}
        >
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex justify-between items-center gap-1.5 sm:gap-2">
            <div
              onClick={handleLogoClick}
              aria-label="Lens & Latitude Home"
              className="flex items-center cursor-pointer group min-h-[44px] shrink-0"
            >
              <div
                className={`inline-flex items-center rounded-md bg-white px-1.5 sm:px-2 py-0.5 sm:py-1 shadow-sm transition-transform duration-300 group-hover:scale-[1.02] ${
                  isLightHeader ? "border border-zinc-200/90" : "border border-white/20"
                }`}
              >
                <img
                  src="/assets/aistudio/LENS___LATITUDE_Travel_Logo_b0b3620d.png"
                  width={120}
                  height={40}
                  alt="Lens & Latitude — Travel, Explore, Discover"
                  className="h-6 sm:h-8 lg:h-10 w-auto object-contain select-none"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>

            <nav className="hidden lg:flex space-x-8 xl:space-x-10 text-[11px] uppercase tracking-[0.25em] font-ui items-center">
              {NAV_ITEMS.map((item) => {
                if (item.name === "Blog") {
                  return (
                    <BlogDropdownItem
                      key={item.name}
                      item={item}
                      currentView={currentView === "blog-archive" ? "blog-archive" : "home"}
                      handleLinkClick={handleLinkClick}
                      onSelectPost={onSelectPost}
                      isLightHeader={isLightHeader}
                    />
                  );
                }
                const isActive =
                  (item.name === "Shop" && currentView === "shop") ||
                  (item.name === "Contact" && currentView === "contact");
                const linkColor = isActive
                  ? "text-accent"
                  : isLightHeader
                    ? "text-zinc-800 hover:text-accent"
                    : "text-white hover:text-accent";
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`group relative flex items-center gap-2 font-semibold transition-colors whitespace-nowrap shrink-0 ${linkColor}`}
                  >
                    <item.icon size={14} className="text-accent" />
                    {item.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center space-x-1 sm:space-x-3 md:space-x-4 shrink-0">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Search trips, guides, and prints"
                title="Search dispatches & AI expedition advisor (Ctrl/Cmd + K)"
                className={`min-w-[44px] min-h-[44px] p-2 lg:px-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 cursor-pointer ${
                  isLightHeader
                    ? "bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
                    : "bg-white/10 hover:bg-white/15 text-accent"
                }`}
              >
                <Search size={16} className="text-accent" aria-hidden="true" />
                <kbd
                  className={`hidden xl:inline-flex items-center px-1.5 py-0.5 text-[9px] font-mono rounded border ${
                    isLightHeader
                      ? "bg-white border-zinc-300 text-zinc-600"
                      : "bg-black/40 border-white/15 text-zinc-300"
                  }`}
                >
                  ⌘K
                </kbd>
                <span className="sr-only">Search</span>
              </button>

              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className={`min-w-[44px] min-h-[44px] p-2 rounded-full transition-all duration-300 flex items-center justify-center hover:scale-105 cursor-pointer ${
                  isLightHeader
                    ? "bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
                    : "bg-white/10 hover:bg-white/15 text-accent"
                }`}
              >
                {theme === "light" ? (
                  <Moon size={16} className="text-zinc-800" />
                ) : (
                  <Sun size={16} className="text-accent" />
                )}
              </button>

              {(totalCartItems > 0 || currentView === "shop" || currentView === "checkout") && (
                <button
                  onClick={() => onNavigate("checkout")}
                  aria-label={`Shopping Cart with ${totalCartItems} ${totalCartItems === 1 ? "item" : "items"}`}
                  title={`Shopping Cart (${totalCartItems} items)`}
                  className={`relative min-w-[44px] min-h-[44px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 font-ui text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    currentView === "checkout"
                      ? "text-accent"
                      : isLightHeader
                        ? "text-zinc-800 hover:text-accent"
                        : "text-white hover:text-accent"
                  }`}
                >
                  <ShoppingCart
                    size={16}
                    className="text-accent hover:scale-110 transition-transform"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Cart</span>
                  <span className="sr-only">Cart ({totalCartItems} items)</span>
                  {totalCartItems > 0 && (
                    <span
                      className="absolute top-1 right-0.5 sm:-right-1 bg-amber-500 text-zinc-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums"
                      aria-hidden="true"
                    >
                      {totalCartItems}
                    </span>
                  )}
                </button>
              )}

              {onOpenDatabaseConsole && user && (
                <button
                  type="button"
                  onClick={onOpenDatabaseConsole}
                  aria-label="Open saved routes and account"
                  title={`Account: ${user.displayName || user.email}`}
                  className={`min-w-[44px] min-h-[44px] px-2.5 rounded-full transition-colors flex items-center justify-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.18em] font-bold cursor-pointer shrink-0 ${
                    isLightHeader
                      ? "bg-zinc-100 hover:bg-zinc-200 text-zinc-900"
                      : "bg-white/10 hover:bg-white/15 text-white"
                  }`}
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      width={22}
                      height={22}
                      alt={user.displayName || "Explorer profile"}
                      className="w-5.5 h-5.5 rounded-full object-cover border border-accent/60"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <UserIcon size={15} className="text-accent" aria-hidden="true" />
                  )}
                </button>
              )}

              <button
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                title={isMobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center gap-2 text-[10px] font-bold font-ui tracking-widest backdrop-blur-sm px-2.5 sm:px-3.5 py-2 rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isLightHeader
                    ? "bg-white/90 border-zinc-200 text-zinc-900 active:bg-zinc-100"
                    : "bg-black/70 border-white/15 text-white active:bg-white/20"
                }`}
              >
                {isMobileMenuOpen ? <CloseIcon size={18} /> : <Menu size={18} />}
                <span className="hidden sm:inline">{isMobileMenuOpen ? "CLOSE" : "MENU"}</span>
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => {
                // Allow clicking desktop backdrop or mobile dimmed scrim outside sheet to dismiss
                if (e.target === e.currentTarget) {
                  setIsMobileMenuOpen(false);
                }
              }}
              className={`fixed inset-0 z-40 flex flex-col justify-end lg:justify-center overflow-y-auto overscroll-contain pt-[calc(4.75rem+env(safe-area-inset-top))] lg:py-24 px-0 lg:px-12 no-scrollbar transition-colors ${
                theme === "light" ? "bg-black/45 backdrop-blur-sm lg:bg-black/60 lg:backdrop-blur-md" : "bg-black/75 backdrop-blur-sm lg:bg-black/80 lg:backdrop-blur-md"
              }`}
            >
              {/* Centered Desktop Dialog Shell / Bottom-Anchored One-Handed Mobile Sheet */}
              <div
                className={`flex flex-col w-full max-h-[88dvh] overflow-y-auto rounded-t-3xl lg:rounded-2xl border-t lg:border px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-8 lg:p-8 shadow-2xl lg:max-w-4xl lg:mx-auto lg:max-h-[82vh] custom-scrollbar ${
                  theme === "light"
                    ? "bg-white border-zinc-200"
                    : "bg-zinc-950 border-white/15"
                }`}
              >
                {/* Mobile sheet grab handle */}
                <div className="lg:hidden flex justify-center mb-3" aria-hidden="true">
                  <div className={`w-10 h-1 rounded-full ${theme === "light" ? "bg-zinc-300" : "bg-white/20"}`} />
                </div>

                {/* Desktop Modal Header Bar with Escape Hint */}
                <div className="hidden lg:flex items-center justify-between mb-4 pb-3 border-b border-border-main">
                  <div className="flex items-center gap-2 text-xs font-ui uppercase tracking-widest text-accent font-bold">
                    <Search size={14} />
                    <span>Expedition Search &amp; Command Palette</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono text-text-dim">Press ESC to close</span>
                    <button
                      type="button"
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-label="Close search dialog"
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                        theme === "light"
                          ? "border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                          : "border-white/10 text-zinc-400 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <CloseIcon size={16} />
                    </button>
                  </div>
                </div>

                <div className="mt-1 lg:mt-0 mb-4 lg:mb-6 relative">
                  <form
                    id="expedition-search-form"
                    name="searchExpeditions"
                    toolname="searchExpeditionsForm"
                    tooldescription="Search travel expeditions, destination guides, blog articles, and photography gear across Lens & Latitude."
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (searchQuery.trim()) {
                        fetchAiAdvice(searchQuery);
                      }
                    }}
                    className="relative flex items-center"
                  >
                    <Search size={18} className="absolute left-3.5 text-zinc-400" />
                    <input
                      ref={searchInputRef}
                      id="expedition-search-input"
                      name="searchQuery"
                      type="search"
                      placeholder="Search trips, destinations, bike rentals, photo gear..."
                      aria-label="Search travel destinations, guides, and shop gear"
                      toolparamdescription="Destination, country, travel topic, or product keyword to search"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (aiAdvice) setAiAdvice(null);
                      }}
                      className={`w-full min-h-[46px] border rounded-sm py-3 pl-11 pr-12 text-sm placeholder-zinc-500 focus:outline-none focus:border-accent transition-colors font-sans ${
                        theme === "light"
                          ? "bg-zinc-100 border-zinc-200 text-zinc-900"
                          : "bg-white/5 border-white/10 text-white"
                      }`}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setAiAdvice(null);
                          searchInputRef.current?.focus();
                        }}
                        aria-label="Clear search query"
                        title="Clear search query"
                        className={`absolute right-0.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer ${
                          theme === "light" ? "text-zinc-600 hover:text-zinc-900" : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        <CloseIcon size={16} />
                      </button>
                    )}
                  </form>
                </div>

                {searchQuery.trim() !== "" ? (
                  <div className="flex-1 space-y-6 animate-fadeIn py-2">
                    {/* AI Expedition Intelligence Card */}
                    <div
                      className={`p-4 rounded-lg border transition-all ${
                        theme === "light"
                          ? "bg-amber-500/5 border-amber-500/20"
                          : "bg-amber-400/5 border-amber-400/20"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-accent">
                          <Sparkles size={14} className="text-accent" aria-hidden="true" />
                          AI Expedition Intelligence
                        </span>
                        <button
                          onClick={() => fetchAiAdvice(searchQuery)}
                          disabled={isAiLoading}
                          className="text-[10px] uppercase font-mono font-bold px-2 py-1 rounded bg-accent/20 hover:bg-accent hover:text-black text-accent transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          {isAiLoading ? (
                            <Loader2 size={10} className="animate-spin" />
                          ) : (
                            <Sparkles size={10} />
                          )}
                          {isAiLoading ? "Consulting..." : "Consult Advisor"}
                        </button>
                      </div>

                      {aiAdvice ? (
                        <p
                          className={`text-xs leading-relaxed font-sans ${
                            theme === "light" ? "text-zinc-700" : "text-zinc-300"
                          }`}
                        >
                          {aiAdvice}
                        </p>
                      ) : (
                        <p className={`text-xs font-sans ${theme === "light" ? "text-zinc-500" : "text-zinc-400"}`}>
                          Tap "Consult Advisor" or press Enter for instant route logistics, bike rentals, camera gear tips, and packing blueprints for "{searchQuery}".
                        </p>
                      )}
                    </div>

                    {filteredBlogPosts.length > 0 && (
                      <div>
                        <h3
                          id="search-guides-heading"
                          className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold mb-3"
                        >
                          Field Guides &amp; Notes ({filteredBlogPosts.length})
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                          {filteredBlogPosts.slice(0, 4).map((post) => (
                            <div
                              key={post.id}
                              onClick={() => {
                                setIsMobileMenuOpen(false);
                                setSearchQuery("");
                                if (onSelectPost) onSelectPost(post.id);
                              }}
                              className={`flex items-center gap-3 p-2.5 rounded border transition-all cursor-pointer group ${
                                theme === "light"
                                  ? "bg-zinc-100 hover:bg-zinc-200 border-zinc-200"
                                  : "bg-white/5 hover:bg-white/10 border-white/5"
                              }`}
                            >
                              <img
                                src={post.img}
                                width={48}
                                height={48}
                                alt={post.title}
                                title={`${post.title} — ${post.tag} Field Guide`}
                                className="w-12 h-12 object-cover rounded-sm group-hover:scale-105 transition-transform shrink-0"
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                              />
                              <div className="flex-1 min-w-0">
                                <span className="text-[9px] uppercase tracking-wider text-accent font-mono font-bold">
                                  {post.tag}
                                </span>
                                <p
                                  className={`text-sm font-serif line-clamp-1 group-hover:text-accent transition-colors ${
                                    theme === "light" ? "text-zinc-900" : "text-white"
                                  }`}
                                >
                                  {post.title}
                                </p>
                                <p
                                  className={`text-[10px] font-sans line-clamp-1 ${
                                    theme === "light" ? "text-zinc-500" : "text-zinc-400"
                                  }`}
                                >
                                  {post.excerpt}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h3
                          id="search-trips-heading"
                          className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold mb-3"
                        >
                          Trip Diaries ({filteredTrips.length})
                        </h3>
                        {filteredTrips.length > 0 ? (
                          <div className="grid gap-2">
                            {filteredTrips.map((trip) => (
                              <div
                                key={trip.id}
                                onClick={() => navigateToTrip(trip.id)}
                                className={`flex items-center gap-3 p-2 rounded border transition-all cursor-pointer group ${
                                  theme === "light"
                                    ? "bg-zinc-100 hover:bg-zinc-200 border-zinc-200"
                                    : "bg-white/5 hover:bg-white/10 border-white/5"
                                }`}
                              >
                                <img
                                  src={trip.img}
                                  width={48}
                                  height={48}
                                  alt={`Thumbnail of ${trip.title} - ${trip.subtitle}`}
                                  title={`${trip.title} — ${trip.subtitle} Expedition Diary`}
                                  className="w-12 h-12 object-cover rounded-sm group-hover:scale-105 transition-transform shrink-0"
                                  loading="lazy"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="min-w-0 flex-1">
                                  <p
                                    className={`text-sm font-serif truncate group-hover:text-accent transition-colors ${
                                      theme === "light" ? "text-zinc-900" : "text-white"
                                    }`}
                                  >
                                    {trip.title}
                                  </p>
                                  <p
                                    className={`text-[10px] font-mono uppercase tracking-wider ${
                                      theme === "light" ? "text-zinc-500" : "text-zinc-400"
                                    }`}
                                  >
                                    {trip.subtitle}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-500 italic">No matching trip diaries found</p>
                        )}
                      </div>

                      <div>
                        <h3
                          id="search-shop-heading"
                          className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold mb-3"
                        >
                          Shop Items ({filteredShopItems.length})
                        </h3>
                        {filteredShopItems.length > 0 ? (
                          <div className="grid gap-2">
                            {filteredShopItems.map((item) => (
                              <div
                                key={item.name}
                                onClick={() => navigateToShopItem()}
                                className={`flex items-center gap-3 p-2 rounded border transition-all cursor-pointer group ${
                                  theme === "light"
                                    ? "bg-zinc-100 hover:bg-zinc-200 border-zinc-200"
                                    : "bg-white/5 hover:bg-white/10 border-white/5"
                                }`}
                              >
                                <img
                                  src={item.img}
                                  width={48}
                                  height={48}
                                  alt={`Search item thumbnail for ${item.name}`}
                                  title={`${item.name} — Lens & Latitude Travel Shop`}
                                  className="w-12 h-12 object-cover rounded-sm group-hover:scale-105 transition-transform shrink-0"
                                  loading="lazy"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="flex-1 min-w-0">
                                  <p
                                    className={`text-sm font-sans truncate group-hover:text-accent transition-colors font-medium ${
                                      theme === "light" ? "text-zinc-900" : "text-white"
                                    }`}
                                  >
                                    {item.name}
                                  </p>
                                  <p className="text-[10px] font-mono text-accent font-bold">{item.price}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-500 italic">No matching shop items found</p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <nav className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-4 space-y-1.5 lg:space-y-0 text-lg sm:text-xl lg:text-xl font-serif tracking-tight mt-1 sm:mt-2">
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item)}
                        className={`min-h-[52px] lg:min-h-[48px] flex items-center gap-4 font-semibold transition-all cursor-pointer px-3.5 py-2.5 lg:p-3 rounded-xl lg:rounded-lg active:scale-[0.99] ${
                          theme === "light"
                            ? "text-zinc-900 bg-zinc-50 hover:text-accent hover:bg-zinc-100 lg:bg-transparent lg:hover:bg-zinc-100"
                            : "text-white bg-white/[0.04] hover:text-accent hover:bg-white/10 lg:bg-transparent lg:hover:bg-white/5"
                        }`}
                      >
                        <item.icon size={20} className="text-accent shrink-0" />
                        {item.name}
                      </a>
                    ))}

                    <a
                      href="#cart"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        onNavigate("checkout");
                      }}
                      className={`min-h-[52px] lg:min-h-[48px] flex items-center gap-4 font-semibold transition-all cursor-pointer px-3.5 py-2.5 lg:p-3 rounded-xl lg:rounded-lg active:scale-[0.99] ${
                        currentView === "checkout"
                          ? "text-accent bg-accent/10 lg:bg-transparent"
                          : theme === "light"
                            ? "text-zinc-900 bg-zinc-50 hover:text-accent hover:bg-zinc-100 lg:bg-transparent lg:hover:bg-zinc-100"
                            : "text-white bg-white/[0.04] hover:text-accent hover:bg-white/10 lg:bg-transparent lg:hover:bg-white/5"
                      }`}
                    >
                      <ShoppingCart size={20} className="text-accent shrink-0" />
                      Shopping Cart ({totalCartItems})
                    </a>

                    {onOpenDatabaseConsole && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          onOpenDatabaseConsole();
                        }}
                        className={`min-h-[52px] lg:min-h-[48px] flex items-center gap-4 font-semibold transition-all cursor-pointer text-left px-3.5 py-2.5 lg:p-3 rounded-xl lg:rounded-lg active:scale-[0.99] ${
                          theme === "light"
                            ? "text-zinc-900 bg-zinc-50 hover:text-accent hover:bg-zinc-100 lg:bg-transparent lg:hover:bg-zinc-100"
                            : "text-white bg-white/[0.04] hover:text-accent hover:bg-white/10 lg:bg-transparent lg:hover:bg-white/5"
                        }`}
                      >
                        <UserIcon size={20} className="text-accent shrink-0" />
                        {isAdmin ? "Admin Console" : user ? "Saved Routes & Account" : "Sign In & Saved Routes"}
                      </button>
                    )}

                    <button
                      onClick={toggleTheme}
                      className={`min-h-[52px] lg:min-h-[48px] flex items-center gap-4 font-semibold transition-all cursor-pointer text-left px-3.5 py-2.5 lg:p-3 rounded-xl lg:rounded-lg active:scale-[0.99] ${
                        theme === "light"
                          ? "text-zinc-900 bg-zinc-50 hover:text-accent hover:bg-zinc-100 lg:bg-transparent lg:hover:bg-zinc-100"
                          : "text-white bg-white/[0.04] hover:text-accent hover:bg-white/10 lg:bg-transparent lg:hover:bg-white/5"
                      }`}
                    >
                      {theme === "light" ? (
                        <>
                          <Moon size={20} className="text-zinc-800 shrink-0" />
                          Switch to Dark Mode
                        </>
                      ) : (
                        <>
                          <Sun size={20} className="text-accent shrink-0" />
                          Switch to Light Mode
                        </>
                      )}
                    </button>
                  </nav>
                )}

                <div
                  className={`mt-6 lg:mt-8 pt-5 border-t flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 font-ui text-xs ${
                    theme === "light" ? "border-zinc-200 text-zinc-500" : "border-white/10 text-zinc-500"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-4 min-w-0">
                    <p
                      className={`uppercase tracking-[0.22em] sm:tracking-[0.3em] font-semibold ${
                        theme === "light" ? "text-zinc-600" : "text-zinc-400"
                      }`}
                    >
                      Collaborate with Khilesh
                    </p>
                    <a
                      href="mailto:khileshsammal.business@gmail.com"
                      title="Email Khilesh Sammal for brand collaborations and photography licensing"
                      className={`transition-colors break-all sm:break-normal ${
                        theme === "light" ? "text-zinc-800 hover:text-accent" : "text-white hover:text-accent"
                      }`}
                    >
                      khileshsammal.business@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center justify-between lg:justify-end gap-2 mt-1 lg:mt-0">
                    <div className="flex gap-1.5">
                      {SOCIAL_LINKS.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Follow Khilesh Sammal on ${link.label}`}
                          title={`Follow Khilesh Sammal on ${link.label}`}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-zinc-500 hover:text-accent transition-colors"
                        >
                          <link.icon size={20} aria-hidden="true" />
                          <span className="sr-only">Follow Khilesh Sammal on {link.label}</span>
                        </a>
                      ))}
                    </div>

                    {/* One-handed thumb-zone dismiss button on mobile/tablet */}
                    <button
                      type="button"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`lg:hidden min-h-[44px] px-4 rounded-xl border text-[11px] font-ui font-bold uppercase tracking-widest flex items-center gap-2 transition-colors active:scale-95 cursor-pointer ${
                        theme === "light"
                          ? "bg-zinc-100 border-zinc-300 text-zinc-900"
                          : "bg-white/10 border-white/15 text-white"
                      }`}
                    >
                      <CloseIcon size={15} />
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }
);

Header.displayName = "Header";
