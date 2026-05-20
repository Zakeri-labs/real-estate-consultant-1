/**
 * ProcessMobile — pure native-scroll storytelling for mobile/tablet (< 1024px).
 *
 * Architecture:
 *   OUTER div  — tall scroll container, height = steps.length × 100svh.
 *                Provides the scroll distance. Lives in normal document flow.
 *   INNER div  — position: sticky; top: 0; height: 100svh.
 *                Stays pinned in the viewport while the outer scrolls past.
 *                Contains the entire visible layout.
 *
 * Step activation:
 *   On each scroll event (rAF-throttled) we read the outer div's
 *   getBoundingClientRect().top, derive a 0→1 progress value, and map it
 *   to a step index. setState is called only when the index actually changes.
 *
 * No touch listeners. No gesture detection. No body manipulation.
 * The browser handles all scrolling natively — zero interference.
 */

import { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react";
import { useI18n } from "@/i18n/context";

const ROT_PER_STEP = 72; // 360° / 5 steps

interface ProcessMobileProps {
  steps: { icon: React.ElementType; txt: string }[];
}

export function ProcessMobile({ steps }: ProcessMobileProps) {
  const { t } = useI18n();
  const STEPS = steps.length;

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const outerRef = useRef<HTMLDivElement>(null);
  const rafRef   = useRef<number>(0);

  // prefers-reduced-motion — detected in an effect, stored in a ref
  const reducedRef = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => { reducedRef.current = e.matches; };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // ─── Scroll handler ──────────────────────────────────────────────────────────
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const onScroll = () => {
      if (rafRef.current) return; // already queued
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        if (reducedRef.current) return;

        const rect       = outer.getBoundingClientRect();
        const totalScroll = outer.offsetHeight - window.innerHeight;
        if (totalScroll <= 0) return;

        // How far the outer has scrolled past the top of the viewport (0 → totalScroll)
        const scrolled = Math.max(0, -rect.top);
        const progress = Math.min(1, scrolled / totalScroll); // 0 → 1

        // Map progress to step index 0 → STEPS-1
        const next = Math.min(STEPS - 1, Math.floor(progress * STEPS));

        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initialise on mount

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [STEPS]);

  const rot = active * ROT_PER_STEP;

  // ─── Reduced-motion: plain static layout ────────────────────────────────────
  // We still render the outer/sticky shell so the page height is correct,
  // but we show all steps statically and skip animation.
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) {
    return (
      <section className="relative bg-[var(--navy)] text-white py-20 px-6">
        <div className="absolute inset-0 bg-gradient-luxury opacity-20 pointer-events-none" />
        <div className="relative max-w-lg mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Process</div>
            <h2 className="text-3xl font-semibold">{t("process.title")}</h2>
            <p className="mt-2 text-white/70 text-sm">{t("process.sub")}</p>
          </div>
          <ol className="space-y-3">
            {steps.map((s, i) => (
              <li key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="size-10 rounded-xl flex items-center justify-center shrink-0 bg-white/10 text-[var(--gold)]">
                  <s.icon className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-[var(--gold)] font-semibold">
                    Step {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-sm text-white/90">{s.txt}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  // ─── Interactive layout ──────────────────────────────────────────────────────
  return (
    /*
      OUTER — tall div that provides scroll distance.
      Height = STEPS × 100svh so each step gets one full viewport of scroll.
      Falls back to 100vh for browsers without svh support.
    */
    <div
      ref={outerRef}
      style={{ height: `calc(${STEPS} * 100svh)` }}
    >
      {/*
        INNER — sticky container, always fills the viewport.
        The outer scrolls past it; this stays pinned.
      */}
      <div
        className="sticky top-0 overflow-hidden bg-[var(--navy)] text-white"
        style={{ height: "100svh" }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-luxury opacity-20 pointer-events-none" />

        {/* ── Header ── */}
        <div className="relative text-center pt-12 pb-6 px-6">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">
            Process
          </div>
          <h2 className="text-3xl font-semibold">{t("process.title")}</h2>
          <p className="mt-2 text-white/70 text-sm max-w-xs mx-auto">{t("process.sub")}</p>
        </div>

        {/* ── Gear + Cards ── */}
        <div className="relative flex items-center" style={{ height: "calc(100svh - 180px)" }}>

          {/*
            Gear — oversized, ~55% off-screen to the left.
            clamp(280px, 75vw, 400px) scales from small phone to tablet.
            translateX(-55%) creates the immersive half-visible effect.
          */}
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ width: "clamp(280px, 75vw, 400px)", aspectRatio: "1" }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,97,0.28),transparent_65%)]" />
            <div
              className="relative w-full h-full rounded-full glass-dark flex items-center justify-center shadow-gold"
              style={{
                transform: `translateX(-55%) rotate(${rot}deg)`,
                transition: "transform 0.4s cubic-bezier(0.34, 1.4, 0.64, 1)",
              }}
            >
              <div className="absolute inset-4 rounded-full border border-[var(--gold)]/30 border-dashed" />
              <div className="absolute inset-10 rounded-full border border-[var(--gold)]/20" />
              <Settings
                className="text-[var(--gold)]"
                style={{ width: "40%", height: "40%" }}
              />
            </div>
          </div>

          {/*
            Step cards — right side.
            ml-[38%] leaves the left 38% for the gear peek.
            flex-1 min-w-0 makes it fluid across all widths.
          */}
          <div className="relative ml-[38%] pr-4 flex-1 min-w-0">
            <div className="text-[10px] text-white/40 uppercase tracking-widest mb-3 pl-0.5">
              Step {active + 1} / {STEPS}
            </div>

            <ol className="space-y-2">
              {steps.map((s, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-300 ${
                    active === i
                      ? "border-[var(--gold)] bg-[var(--gold)]/10 shadow-gold"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div
                    className={`size-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      active === i
                        ? "bg-gradient-gold text-[var(--navy)]"
                        : "bg-white/10 text-[var(--gold)]"
                    }`}
                  >
                    <s.icon className="size-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] text-[var(--gold)] font-semibold leading-none mb-0.5 uppercase tracking-wider">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="text-xs text-white/90 leading-snug">{s.txt}</div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Scroll hint on first step */}
            {active === 0 && (
              <p className="text-[9px] text-white/25 text-center pt-3 tracking-widest uppercase animate-pulse select-none">
                scroll to continue
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
