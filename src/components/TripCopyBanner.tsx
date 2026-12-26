import React, { useState, memo } from "react";
import { Mail, ArrowRight, Instagram, CheckCircle, X, Send } from "lucide-react";
import { submitTravelInquiryInDb } from "../services/database";
import { useAuth } from "../context/AuthContext";

interface TripCopyBannerProps {
  destination?: string;
  className?: string;
}

/**
 * TripCopyBanner Component:
 * Captures custom itinerary requests directly in Supabase via a clean inline modal,
 * while keeping Instagram DM and direct email as quiet secondary options.
 */
export const TripCopyBanner = memo(
  ({ destination = "this destination", className = "" }: TripCopyBannerProps) => {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [travelDates, setTravelDates] = useState("");
    const [travelers, setTravelers] = useState("2 travelers");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const instagramDmUrl = "https://ig.me/m/mr.khilesh__";
    const mailSubject = encodeURIComponent(`Custom Itinerary Request — ${destination}`);
    const mailtoUrl = `mailto:khileshsammal.business@gmail.com?subject=${mailSubject}`;

    const handleOpen = () => {
      if (user) {
        if (!name && user.displayName) setName(user.displayName);
        if (!email && user.email) setEmail(user.email);
      }
      setError("");
      setSubmitted(false);
      setIsOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      if (!name.trim() || !email.trim()) {
        setError("Please enter your name and email.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Please enter a valid email address.");
        return;
      }

      setSubmitting(true);
      try {
        await submitTravelInquiryInDb({
          name: name.trim(),
          email: email.trim(),
          destination,
          travelers: travelers.trim() || "2 travelers",
          travelWindow: travelDates.trim() || "Flexible",
          inquiryType: "Custom Itinerary",
          message:
            message.trim() || `Interested in a custom day-by-day itinerary for ${destination}.`,
          userId: user?.emailVerified ? user.uid : null,
        });
        setSubmitted(true);
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not save your request right now. Try email or Instagram DM."
        );
      } finally {
        setSubmitting(false);
      }
    };

    return (
      <>
        <section
          aria-label="Custom Itinerary Planner"
          className={`relative my-12 overflow-hidden rounded-2xl border border-border-main bg-card-bg p-6 sm:p-8 md:p-10 print:hidden ${className}`}
        >
          <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-center text-left">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-accent font-ui text-xs font-semibold uppercase tracking-[0.2em]">
                Custom Trip Planning
              </p>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-text-main tracking-tight leading-tight text-balance">
                Want to copy this trip?
              </h3>

              <p className="text-text-dim text-sm sm:text-base font-sans leading-relaxed max-w-2xl">
                We turn routes like this into a day-by-day planner — flights, Google Maps pins,
                stays, and rupee budgets tailored to your dates for{" "}
                <span className="text-text-main font-semibold">{destination}</span>.
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-text-dim font-ui">
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-accent" aria-hidden="true" /> Day-by-Day
                  Timelines
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-accent" aria-hidden="true" /> Verified Maps
                  Pins
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-accent" aria-hidden="true" /> Clear INR
                  Budget
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3 w-full">
              <button
                type="button"
                onClick={handleOpen}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:opacity-90 text-zinc-950 font-ui font-bold text-xs uppercase tracking-[0.14em] rounded-lg transition-opacity cursor-pointer"
              >
                <span>Request Custom Plan</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-dim font-ui">
                <a
                  href={instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Instagram size={13} aria-hidden="true" /> Instagram DM
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Mail size={13} aria-hidden="true" /> Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Request custom ${destination} itinerary`}
            className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-card-bg border border-border-main p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 shadow-2xl space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border-main pb-4">
                <div>
                  <p className="text-xs font-ui font-semibold uppercase tracking-widest text-accent">
                    Custom Plan
                  </p>
                  <h4 className="text-xl font-serif text-text-main mt-0.5">{destination}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close modal"
                  className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center text-text-dim hover:text-text-main cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {submitted ? (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle size={32} className="text-accent mx-auto" aria-hidden="true" />
                  <h5 className="font-serif text-xl text-text-main">Request received</h5>
                  <p className="text-sm text-text-dim max-w-sm mx-auto">
                    Khilesh will reply to <span className="text-text-main font-semibold">{email}</span>{" "}
                    with custom route details for {destination}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="mt-2 min-h-[42px] px-6 py-2 bg-accent text-zinc-950 font-ui font-bold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-ui font-semibold text-text-dim block">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-border-main bg-bg px-3 py-2.5 text-sm text-text-main focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-ui font-semibold text-text-dim block">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-border-main bg-bg px-3 py-2.5 text-sm text-text-main focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-ui font-semibold text-text-dim block">
                        Target Dates
                      </label>
                      <input
                        type="text"
                        value={travelDates}
                        onChange={(e) => setTravelDates(e.target.value)}
                        placeholder="e.g. Oct 12–19"
                        className="w-full rounded-lg border border-border-main bg-bg px-3 py-2.5 text-sm text-text-main focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-ui font-semibold text-text-dim block">
                        Group Size
                      </label>
                      <input
                        type="text"
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        placeholder="2 travelers"
                        className="w-full rounded-lg border border-border-main bg-bg px-3 py-2.5 text-sm text-text-main focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-ui font-semibold text-text-dim block">
                      Notes &amp; Budget Preferences
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Pace, budget per person, must-see stops..."
                      className="w-full rounded-lg border border-border-main bg-bg px-3 py-2.5 text-sm text-text-main focus:border-accent focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent text-zinc-950 font-ui font-bold text-xs uppercase tracking-widest rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                  >
                    <Send size={14} aria-hidden="true" />
                    <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </>
    );
  }
);

TripCopyBanner.displayName = "TripCopyBanner";
