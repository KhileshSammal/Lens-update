/**
 * Timed Newsletter Invitation Modal
 *
 * Waits 15 seconds (`EXPLORATION_DELAY_MS`) before inviting new visitors to
 * subscribe. Stays hidden permanently once a visitor subscribes or dismisses it.
 */
import React, { memo, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Compass, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { subscribeNewsletterInDb } from "../services/database";

const EXPLORATION_DELAY_MS = 15_000;
const DISMISSED_STORAGE_KEY = "lens_newsletter_prompt_dismissed";
const SUBSCRIBER_STORAGE_KEY = "newsletter_subscriber";

export const NewsletterPromptModal = memo(() => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Check if the user has already subscribed or dismissed this modal earlier
  const shouldSuppressPrompt = useCallback(() => {
    try {
      if (localStorage.getItem(SUBSCRIBER_STORAGE_KEY)) return true;
      if (localStorage.getItem(DISMISSED_STORAGE_KEY)) return true;
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return false;
  }, []);

  // Show the modal after the exploration delay, cleaning up the timer on unmount
  useEffect(() => {
    if (shouldSuppressPrompt()) return;

    const timer = window.setTimeout(() => {
      if (!shouldSuppressPrompt()) {
        setIsOpen(true);
      }
    }, EXPLORATION_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [shouldSuppressPrompt]);

  // Remember dismissal so the user isn't prompted again on future page views
  const handleDismiss = useCallback(() => {
    setIsOpen(false);
    try {
      localStorage.setItem(DISMISSED_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  // Allow closing with the Escape key while open
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleDismiss]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const [dbEmail, response] = await Promise.all([
        subscribeNewsletterInDb(cleanEmail, "modal").catch((err) => {
          console.warn("Supabase newsletter modal write deferred:", err);
          return cleanEmail;
        }),
        fetch("/api/subscribe", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({ email: cleanEmail }),
        }).catch(() => null),
      ]);

      let data: { email?: string; error?: string } = {};
      if (response) {
        const responseText = await response.text();
        if (responseText) {
          try {
            data = JSON.parse(responseText);
          } catch {
            // Non-JSON response text
          }
        }
        if (!response.ok && data.error) {
          throw new Error(data.error);
        }
      }

      const confirmedEmail = dbEmail || data.email || cleanEmail;
      try {
        localStorage.setItem(SUBSCRIBER_STORAGE_KEY, confirmedEmail);
      } catch {
        // Ignore storage write errors
      }
      setSubscribedEmail(confirmedEmail);
      setEmail("");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unable to subscribe right now.";
      if (message && message !== "Failed to fetch") {
        setErrorMsg(message);
      } else {
        try {
          localStorage.setItem(SUBSCRIBER_STORAGE_KEY, cleanEmail);
        } catch {
          // Ignore storage write errors
        }
        setSubscribedEmail(cleanEmail);
        setEmail("");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleDismiss}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/45 backdrop-blur-[2px]"
        >
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-labelledby="newsletter-prompt-heading"
            aria-describedby="newsletter-prompt-desc"
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md bg-card-bg border border-border-main rounded-t-2xl sm:rounded-xl shadow-2xl p-5 sm:p-7 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-7 text-text-main"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-2 text-xs text-text-dim font-sans">
                <Compass size={14} className="text-accent shrink-0" aria-hidden="true" />
                <span>Lens &amp; Latitude</span>
                <span aria-hidden="true">·</span>
                <span className="text-accent font-medium">Field Dispatches</span>
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Dismiss newsletter invitation"
                title="Close newsletter prompt"
                className="-mt-1.5 -mr-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-text-dim hover:text-text-main hover:bg-border-main/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {subscribedEmail ? (
              <div className="space-y-3">
                <div className={`flex items-center gap-2 font-ui text-xs font-semibold ${theme === "light" ? "text-emerald-700" : "text-emerald-400"}`}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Blueprint Access Confirmed</span>
                </div>
                <h2
                  id="newsletter-prompt-heading"
                  className="text-xl font-serif font-semibold leading-snug text-text-main text-balance"
                >
                  Welcome to the Dispatch List
                </h2>
                <p
                  id="newsletter-prompt-desc"
                  className="text-sm text-text-dim font-sans leading-relaxed"
                >
                  Exclusive travel blueprints and photography notes will arrive at{" "}
                  <strong className="text-text-main font-medium">{subscribedEmail}</strong>.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="text-xs font-ui font-semibold text-accent hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    Continue exploring
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div>
                  <h2
                    id="newsletter-prompt-heading"
                    className="text-xl font-serif font-semibold leading-snug text-text-main mb-1.5 text-balance"
                  >
                    Exclusive Travel Blueprints
                  </h2>
                  <p
                    id="newsletter-prompt-desc"
                    className="text-sm text-text-dim font-sans leading-relaxed"
                  >
                    Join fellow explorers for field-tested India &amp; Southeast Asia routes, cost breakdowns, and slow-travel dispatches.
                  </p>
                </div>

                <form
                  id="newsletter-modal-form"
                  name="newsletterModalSubscribe"
                  toolname="subscribeNewsletterModal"
                  tooldescription="Subscribe to exclusive Lens & Latitude travel blueprints from the dispatch modal."
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-2.5"
                >
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      id="newsletter-modal-email"
                      name="email"
                      type="email"
                      required
                      disabled={loading}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="you@example.com"
                      aria-label="Email address for exclusive travel blueprints"
                      toolparamdescription="Email address to receive exclusive travel blueprints"
                      className="w-full min-h-[44px] bg-bg border border-border-main rounded-lg px-3.5 py-2 text-sm text-text-main placeholder:text-text-dim/60 focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 font-sans transition-colors disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="min-h-[44px] px-4 py-2 bg-[#ffcc00] hover:bg-[#f5c400] text-zinc-950 rounded-lg text-xs font-ui font-bold tracking-wider uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{loading ? "Joining..." : "Subscribe"}</span>
                      {!loading && <ArrowRight size={13} aria-hidden="true" />}
                    </button>
                  </div>

                  {errorMsg && (
                    <p role="alert" className={`text-xs font-sans ${theme === "light" ? "text-red-700" : "text-red-400"}`}>
                      {errorMsg}
                    </p>
                  )}
                </form>

                <div className="pt-2 border-t border-border-main flex items-center justify-between gap-3 text-xs text-text-dim font-sans">
                  <span>Unsubscribe anytime</span>
                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="text-text-dim hover:text-text-main underline-offset-4 hover:underline cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

NewsletterPromptModal.displayName = "NewsletterPromptModal";
