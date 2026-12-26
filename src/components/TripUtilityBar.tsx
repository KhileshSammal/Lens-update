import React, { useState, useEffect, memo } from "react";
import { ArrowLeftRight, CheckSquare, Square, Printer, RotateCcw } from "lucide-react";

export interface CurrencyConfig {
  code: string;
  symbol: string;
  label: string;
  /** How many INR equal 1 unit of foreign currency (e.g. 2.78 for THB, 0.00335 for VND) */
  rateToInr: number;
  defaultForeignAmount: number;
  note?: string;
}

interface TripUtilityBarProps {
  tripId: string;
  tripTitle: string;
  currency?: CurrencyConfig;
  checklistItems?: string[];
}

const DEFAULT_CHECKLIST_INTERNATIONAL = [
  "Passport validity checked (6+ months) & e-visa / arrival card",
  "Travel insurance active & policy PDF saved offline",
  "eSIM activated & roaming settings ready",
  "Offline Google Maps area downloaded for each stop",
  "Flight tickets, hotel confirmations & emergency cash packed",
];

const DEFAULT_CHECKLIST_DOMESTIC = [
  "Government ID & train/bus/flight tickets saved offline",
  "Stay check-in details & host contact confirmed",
  "Offline Google Maps route downloaded",
  "Power bank, chargers & basic first-aid packed",
  "Weather-appropriate layers & rain protection",
];

function getStorageKey(tripId: string) {
  return `ll_trip_checklist_${tripId}`;
}

/**
 * Shared Trip Utility Bar:
 * Provides a consistent local-currency converter (for international trips),
 * a locally persisted pre-trip checklist, and one-click Print / Save PDF export.
 */
export const TripUtilityBar = memo(
  ({ tripId, tripTitle, currency, checklistItems }: TripUtilityBarProps) => {
    const items =
      checklistItems && checklistItems.length > 0
        ? checklistItems
        : currency
          ? DEFAULT_CHECKLIST_INTERNATIONAL
          : DEFAULT_CHECKLIST_DOMESTIC;

    const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
    const [showChecklist, setShowChecklist] = useState(false);

    // Currency converter state
    const [foreignStr, setForeignStr] = useState(
      currency ? String(currency.defaultForeignAmount) : ""
    );
    const [inrStr, setInrStr] = useState(
      currency ? String(Math.round(currency.defaultForeignAmount * currency.rateToInr)) : ""
    );

    useEffect(() => {
      try {
        const raw = localStorage.getItem(getStorageKey(tripId));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            setCheckedMap(parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }, [tripId]);

    const persistChecked = (next: Record<string, boolean>) => {
      setCheckedMap(next);
      try {
        localStorage.setItem(getStorageKey(tripId), JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
    };

    const toggleItem = (label: string) => {
      persistChecked({
        ...checkedMap,
        [label]: !checkedMap[label],
      });
    };

    const resetChecklist = () => {
      persistChecked({});
    };

    const completedCount = items.filter((item) => Boolean(checkedMap[item])).length;

    const handleForeignChange = (val: string) => {
      setForeignStr(val);
      if (!currency) return;
      const num = parseFloat(val);
      if (Number.isFinite(num) && num >= 0) {
        setInrStr(String(Math.round(num * currency.rateToInr)));
      } else {
        setInrStr("");
      }
    };

    const handleInrChange = (val: string) => {
      setInrStr(val);
      if (!currency) return;
      const num = parseFloat(val);
      if (Number.isFinite(num) && num >= 0) {
        const converted = num / currency.rateToInr;
        setForeignStr(converted >= 100 ? String(Math.round(converted)) : converted.toFixed(1));
      } else {
        setForeignStr("");
      }
    };

    return (
      <section
        aria-label={`${tripTitle} planning utilities`}
        className="my-8 rounded-xl border border-border-main bg-card-bg p-5 sm:p-6 space-y-5 print:hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-ui font-semibold uppercase tracking-widest text-accent">
              Trip Toolkit
            </p>
            <h2 className="text-lg sm:text-xl font-serif text-text-main mt-0.5">
              Plan &amp; Save {tripTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowChecklist((prev) => !prev)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg border border-border-main bg-bg text-text-main hover:border-accent hover:text-accent transition-colors text-xs font-ui font-semibold cursor-pointer tabular-nums"
            >
              <CheckSquare size={14} className="text-accent shrink-0" aria-hidden="true" />
              <span className="truncate">
                Checklist ({completedCount}/{items.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-accent text-zinc-950 hover:opacity-90 transition-opacity text-xs font-ui font-bold cursor-pointer"
            >
              <Printer size={14} className="shrink-0" aria-hidden="true" />
              <span className="truncate">Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Optional Currency Converter */}
        {currency && (
          <div className="border-t border-border-main pt-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-dim font-ui">
              <span className="font-semibold text-text-main flex items-center gap-1.5">
                <ArrowLeftRight size={13} className="text-accent" aria-hidden="true" />
                Quick Converter ({currency.code} ⇄ INR)
              </span>
              <span className="tabular-nums">
                {currency.note || `1 ${currency.code} ≈ ₹${currency.rateToInr.toFixed(currency.rateToInr < 0.05 ? 5 : 2)}`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="min-h-[44px] flex items-center gap-2 rounded-lg border border-border-main bg-bg px-3 py-2 focus-within:border-accent transition-colors">
                <span className="text-xs font-ui font-bold text-text-dim shrink-0">
                  {currency.symbol} {currency.code}
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={foreignStr}
                  onChange={(e) => handleForeignChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-mono tabular-nums text-text-main focus:outline-none text-right"
                  aria-label={`Amount in ${currency.label}`}
                />
              </label>

              <label className="min-h-[44px] flex items-center gap-2 rounded-lg border border-border-main bg-bg px-3 py-2 focus-within:border-accent transition-colors">
                <span className="text-xs font-ui font-bold text-text-dim shrink-0">₹ INR</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={inrStr}
                  onChange={(e) => handleInrChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-mono tabular-nums text-text-main focus:outline-none text-right"
                  aria-label="Amount in Indian Rupees"
                />
              </label>
            </div>
          </div>
        )}

        {/* Collapsible Interactive Checklist */}
        {showChecklist && (
          <div className="border-t border-border-main pt-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-ui text-text-dim">
                Saved automatically in your browser for offline reference.
              </p>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1 text-xs font-ui font-semibold text-text-dim hover:text-accent cursor-pointer"
                >
                  <RotateCcw size={12} aria-hidden="true" /> Reset
                </button>
              )}
            </div>

            <ul className="space-y-2">
              {items.map((label) => {
                const isDone = Boolean(checkedMap[label]);
                return (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => toggleItem(label)}
                      className="w-full flex items-start gap-3 p-2.5 rounded-lg border border-border-main bg-bg hover:border-accent/50 transition-colors text-left cursor-pointer"
                    >
                      {isDone ? (
                        <CheckSquare
                          size={16}
                          className="text-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          size={16}
                          className="text-text-dim shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-sm font-sans leading-snug ${
                          isDone ? "line-through text-text-dim" : "text-text-main"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
    );
  }
);

TripUtilityBar.displayName = "TripUtilityBar";
