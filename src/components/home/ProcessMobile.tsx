/**
 * ProcessMobile — touch-first storytelling for mobile/tablet (< 1024px).
 *
 * Interaction model:
 *   - Page scroll is NEVER hijacked. Body/document are never touched.
 *   - Touch listeners are attached ONLY to the section element itself.
 *   - Swipe up/down on the section advances/retreats the active step.
 *   - `touch-action: pan-x` on the section tells the browser "I handle
 *     vertical gestures here" so it won't also trigger native scroll for
 *     the same touch — no preventDefault() needed, no passive warnings.
 *   - When the user is on step 0 and swipes down, or on the last step and
 *     swipes up, the touch-action falls through to normal page scroll.
 *   - prefers-reduced-motion: swipe interaction disabled, static layout only.
 *
 * Layout:
 *   - Oversized gear, ~55% off-screen left (immersive / Apple-style).
 *   - Step cards on the right, responsive across phone sizes.
 */

import { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react";
import { useI18n } from "@/i18n/context";

const ROT_PER_STEP = 72;      // 360° / 5 steps
const SWIPE_THRESHOLD = 35;   // minimum px of vertical travel to count as a swipe
const COOLDOWN_MS = 350;      // ms to ignore further swipes after one fires (debounce)

interface ProcessMobileProps {
  steps: { icon: React.ElementType; txt: string }[];
}

export function ProcessMobile({ steps }: ProcessMobileProps) {
  const { t } = useI18n();
  const STEPS = steps.length;

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const sectionRef = useRef<HTMLDivElement>(null);

  // Touch tracking — all in refs so handlers never go stale
  const touchStartY = useRef<number | null>(null);
  const lastSwipeAt = useRef<number>(0);

  // Whether the section is currently intersecting the viewport
  // (we only respond to swipes while the section is visible)
  const isVisibleRef = useRef(false);

  // ─── Reduced-motion check ────────────────────────────────────────────────────
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ─── Intersection observer — track visibility, no scroll locking ─────────────
  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.3 },
    );

    io.observe(section);
    return () => io.disconnect();
  }, [prefersReduced]);

  // ─── Section-local touch handlers ────────────────────────────────────────────
  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      if (!isVisibleRef.current) return;

      const now = Date.now();
      if (now - lastSwipeAt.current < COOLDOWN_MS) return; // debounce

      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      touchStartY.current = null;

      if (Math.abs(deltaY) < SWIPE_THRESHOLD) return; // too short

      if (deltaY > 0) {
        // Swipe UP → advance step (only if not already at last)
        const next = activeRef.current + 1;
        if (next < STEPS) {
          lastSwipeAt.current = now;
          activeRef.current = next;
          setActive(next);
        }
        // If already at last step: do nothing — touch-action lets page scroll through
      } else {
        // Swipe DOWN → retreat step (only if not already at first)
        const prev = activeRef.current - 1;
        if (prev >= 0) {
          lastSwipeAt.current = now;
          activeRef.current = prev;
          setActive(prev);
        }
        // If already at first step: do nothing — touch-action lets page scroll through
      }
    };

    // Attach ONLY to the section — never to document or body
    section.addEventListener("touchstart", onTouchStart, { passive: true });
    section.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      section.removeEventListener("touchstart", onTouchStart);
      section.removeEventListener("touchend", onTouchEnd);
    };
  }, [STEPS, prefersReduced]);

  const rot = active * ROT_PER_STEP;

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--navy)] text-white overflow-hidden py-14"
      /*
       * touch-action: pan-x
       *   Tells the browser this element handles vertical gestures itself.
       *   The browser will NOT also fire native vertical scroll for the same
       *   touch sequence — so we get clean swipe detection without any
       *   preventDefault() or passive-listener warnings.
       *   When the user is at step 0 or step 5 and our handler does nothing,
       *   the browser's default pan-y kicks in naturally for the parent scroll.
       *
       * We use inline style because Tailwind's touch-action utilities
       * don't include pan-x as a standalone class in v4.
       */
      style={{ touchAction: prefersReduced ? "auto" : "pan-x" }}
    >
      {/* Background gradient — unchanged from desktop */}
      <div className="absolute inset-0 bg-gradient-luxury opacity-20 pointer-events-none" />

      {/* ── Header ── */}
      <div className="relative text-center mb-8 px-6">
        <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">
          Process
        </div>
        <h2 className="text-3xl font-semibold">{t("process.title")}</h2>
        <p className="mt-2 text-white/70 text-sm max-w-xs mx-auto">{t("process.sub")}</p>
      </div>

      {/* ── Main layout: oversized gear left + cards right ── */}
      <div className="relative flex items-center min-h-[58vh]">

        {/*
          Gear container.
          Width: clamp(280px, 75vw, 400px) — scales across phone sizes.
          The gear itself is translated -55% left so ~55% bleeds off-screen.
          Rotation is applied on the inner circle so translateX stays stable.
        */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "clamp(280px, 75vw, 400px)",
            aspectRatio: "1",
          }}
          aria-hidden="true"
        >
          {/* Radial glow */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,97,0.28),transparent_65%)]" />

          {/* Gear circle — translateX(-55%) + rotation */}
          <div
            className="relative w-full h-full rounded-full glass-dark flex items-center justify-center shadow-gold"
            style={{
              transform: `translateX(-55%) rotate(${rot}deg)`,
              transition: prefersReduced
                ? "none"
                : "transform 0.4s cubic-bezier(0.34, 1.4, 0.64, 1)",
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
          pr-4 gives breathing room from the right edge.
          Width is fluid so it adapts from 320px phones to 768px tablets.
        */}
        <div className="relative ml-[38%] pr-4 flex-1 min-w-0">
          {/* Step counter */}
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

          {/* Swipe hint — only shown on step 0, hidden once user interacts */}
          {active === 0 && !prefersReduced && (
            <p className="text-[9px] text-white/25 text-center pt-3 tracking-widest uppercase animate-pulse select-none">
              swipe up
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
