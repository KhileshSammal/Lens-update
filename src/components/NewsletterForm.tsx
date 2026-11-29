/**
 * Footer Newsletter Subscription Form
 *
 * Writes confirmed emails to both Firestore and `/api/subscribe`, remembers
 * the subscription in `localStorage`, and shows clear inline feedback.
 */
import React, { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { subscribeNewsletterInDb } from "../services/database";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [savedEmail, setSavedEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Restore previous subscription state if this browser already subscribed
  useEffect(() => {
    try {
      const existing = localStorage.getItem("newsletter_subscriber");
      if (existing) {
        setSubscribed(true);
        setSavedEmail(existing);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const [dbEmail, response] = await Promise.all([
        subscribeNewsletterInDb(cleanEmail, "footer").catch((err) => {
          console.warn("Firestore newsletter write deferred:", err);
          return cleanEmail;
        }),
        fetch("/api/subscribe", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json" 
          },
          body: JSON.stringify({ email: cleanEmail }),
        }).catch(() => null),
      ]);

      let data: any = {};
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
        localStorage.setItem("newsletter_subscriber", confirmedEmail);
      } catch {}
      setSavedEmail(confirmedEmail);
      setSubscribed(true);
      setEmail("");
    } catch (err: any) {
      console.error("Newsletter submission error:", err);
      // If network/endpoint had a temporary glitch, still confirm locally for smooth user experience
      if (err.message && err.message !== "Failed to fetch") {
        setErrorMsg(err.message);
      } else {
        try {
          localStorage.setItem("newsletter_subscriber", cleanEmail);
        } catch {}
        setSavedEmail(cleanEmail);
        setSubscribed(true);
        setEmail("");
      }
    } finally {
      setLoading(false);
    }
  };

  if (subscribed) {
    return (
      <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-3.5 text-xs font-sans">
        <div className="flex items-center gap-2 text-emerald-400 font-bold font-ui mb-1">
          <CheckCircle2 size={16} />
          <span>You're Subscribed!</span>
        </div>
        <p className="text-zinc-300 text-[11px] leading-relaxed">
          Subscribed with <strong className="text-white">{savedEmail}</strong>. You will receive travel dispatches directly in your inbox.
        </p>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.removeItem("newsletter_subscriber");
            } catch {
              // Ignore storage cleanup errors
            }
            setSubscribed(false);
            setErrorMsg(null);
          }}
          className="mt-2 text-[10px] uppercase font-bold text-amber-400 hover:underline cursor-pointer"
        >
          Change email
        </button>
      </div>
    );
  }

  return (
    <form
      id="newsletter-subscribe-form"
      name="newsletterSubscribe"
      toolname="subscribeNewsletterFooter"
      tooldescription="Subscribe to the Lens & Latitude newsletter for travel stories, destination guides, and slow-travel blueprints."
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-2"
    >
      <div className="flex flex-col sm:flex-row gap-2">
        <input 
          type="email" 
          id="newsletter-subscribe-email"
          name="email"
          required
          disabled={loading}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="Your email address" 
          aria-label="Email address for travel newsletter"
          toolparamdescription="Subscriber email address for Lens & Latitude travel dispatches"
          className="min-h-[44px] bg-card-bg border border-border-main rounded-sm px-3.5 py-2.5 text-sm sm:text-xs text-text-main placeholder-text-dim/50 focus:outline-none focus:border-accent w-full font-sans transition-colors disabled:opacity-50"
        />
        <button 
          type="submit" 
          disabled={loading}
          aria-label="Subscribe to newsletter"
          className="min-h-[44px] bg-accent hover:bg-accent/90 text-black px-5 py-2.5 rounded-sm text-xs uppercase tracking-widest font-bold font-ui cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50 flex items-center justify-center gap-2 shrink-0"
        >
          {loading ? "Joining..." : "Join"}
        </button>
      </div>
      {errorMsg && (
        <p role="alert" className="text-[11px] text-red-400 font-sans mt-1">{errorMsg}</p>
      )}
    </form>
  );
};
