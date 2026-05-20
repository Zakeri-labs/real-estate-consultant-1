import { useEffect, useRef, useState } from "react";
import { Settings, Target, ListChecks, GitCompare, Eye, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/i18n/context";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProcessMobile } from "./ProcessMobile";

gsap.registerPlugin(ScrollTrigger);

const ROT_PER_STEP = 72; // 360 / 5 steps

export function Process() {
  const { t } = useI18n();
  const steps = [
    { icon: Target, txt: t("process.s1") },
    { icon: ListChecks, txt: t("process.s2") },
    { icon: GitCompare, txt: t("process.s3") },
    { icon: Eye, txt: t("process.s4") },
    { icon: CheckCircle2, txt: t("process.s5") },
  ];

  // ─── Desktop state ──────────────────────────────────────────────────────────
  const [active, setActive] = useState(0);
  const [rot, setRot] = useState(0);
  const activeRef = useRef(0);
  const rotRef = useRef(0);

  // outerRef  = the tall scroll-distance container (trigger + pin-spacer)
  // innerRef  = the visible section that gets pinned
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  // ─── Desktop GSAP ScrollTrigger — UNCHANGED ─────────────────────────────────
  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 1024;

    if (prefersReduced || isMobile) return;

    const STEPS = steps.length;
    const SCROLL_DISTANCE = window.innerHeight * STEPS;

    outer.style.height = `${SCROLL_DISTANCE}px`;

    const st = ScrollTrigger.create({
      trigger: outer,
      start: "top top",
      end: `bottom bottom`,
      pin: inner,
      pinSpacing: false,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const rawStep = progress * STEPS;
        const nextActive = Math.min(STEPS - 1, Math.floor(rawStep));
        const nextRot = Math.round(nextActive * ROT_PER_STEP);

        if (nextActive !== activeRef.current) {
          activeRef.current = nextActive;
          setActive(nextActive);
        }
        if (Math.abs(nextRot - rotRef.current) >= 1) {
          rotRef.current = nextRot;
          setRot(nextRot);
        }
      },
    });

    return () => {
      st.kill();
      outer.style.height = "";
    };
  }, [steps.length]);

  return (
    <>
      {/* ── MOBILE / TABLET (< 1024px) ── rendered via CSS, no GSAP ── */}
      <div className="lg:hidden">
        <ProcessMobile steps={steps} />
      </div>

      {/* ── DESKTOP (≥ 1024px) — original GSAP pinned implementation ── */}
      <div ref={outerRef} className="hidden lg:block">
        <section
          ref={innerRef}
          className="py-20 md:py-28 bg-[var(--navy)] text-white relative"
        >
          <div className="absolute inset-0 bg-gradient-luxury opacity-20 pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Process</div>
              <h2 className="text-3xl md:text-5xl font-semibold">{t("process.title")}</h2>
              <p className="mt-3 text-white/70 max-w-2xl mx-auto">{t("process.sub")}</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              {/* Left: rotating circular graphic */}
              <div className="relative flex items-center justify-center min-h-[320px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,169,97,0.25),transparent_60%)]" />
                <div
                  className="relative size-64 md:size-80 rounded-full glass-dark flex items-center justify-center shadow-gold"
                  style={{ transform: `rotate(${rot}deg)`, transition: "transform .3s ease-out" }}
                >
                  <div className="absolute inset-4 rounded-full border border-[var(--gold)]/30 border-dashed" />
                  <div className="absolute inset-10 rounded-full border border-[var(--gold)]/20" />
                  <Settings className="size-24 md:size-32 text-[var(--gold)]" />
                </div>
                <div className="absolute -bottom-2 inset-x-0 text-center text-xs text-white/60 uppercase tracking-widest">
                  Step {active + 1} / {steps.length}
                </div>
              </div>

              {/* Right: step list */}
              <ol className="space-y-3">
                {steps.map((s, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition ${
                      active === i
                        ? "border-[var(--gold)] bg-[var(--gold)]/10 shadow-gold"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <div
                      className={`size-11 rounded-xl flex items-center justify-center shrink-0 transition ${
                        active === i
                          ? "bg-gradient-gold text-[var(--navy)]"
                          : "bg-white/10 text-[var(--gold)]"
                      }`}
                    >
                      <s.icon className="size-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[var(--gold)] font-semibold">
                        Step {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="text-sm md:text-base text-white/90">{s.txt}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
