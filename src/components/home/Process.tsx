import { Target, ListChecks, GitCompare, Eye, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { Reveal } from "@/components/shared/Reveal";

export function Process() {
  const { t } = useI18n();

  const steps = [
    { icon: Target,       txt: t("process.s1") },
    { icon: ListChecks,   txt: t("process.s2") },
    { icon: GitCompare,   txt: t("process.s3") },
    { icon: Eye,          txt: t("process.s4") },
    { icon: CheckCircle2, txt: t("process.s5") },
  ];

  return (
    <section className="py-20 md:py-28 bg-[var(--navy)] text-white relative overflow-hidden">
      {/* Depth gradient */}
      <div className="absolute inset-0 bg-gradient-luxury opacity-20 pointer-events-none" />
      {/* Subtle spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,oklch(0.22_0.04_255/0.7),transparent)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* ── Header ── */}
        <Reveal>
          <div className="text-center mb-16 md:mb-20">
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Process</div>
            <h2 className="text-3xl md:text-5xl font-semibold">{t("process.title")}</h2>
            <p className="mt-3 text-white/70 max-w-2xl mx-auto">{t("process.sub")}</p>
          </div>
        </Reveal>

        {/* ── Steps ── */}
        <div className="relative">


          <div className="grid lg:grid-cols-5 gap-4 lg:gap-4">
            {steps.map((s, i) => (
              <Reveal key={i} delay={i * 80} className="h-full">
                {/*
                  Mobile  → horizontal row  (flex, default direction)
                  Desktop → vertical column (lg:flex-col, items centered, text centred)
                */}
                <div className="group h-full flex lg:flex-col items-center gap-4 lg:gap-5
                                rounded-2xl border border-white/10 bg-white/[0.04]
                                px-4 py-4 lg:p-6 lg:text-center
                                transition-all duration-300
                                hover:border-[var(--gold)]/40 hover:bg-white/[0.07]">

                  {/* Icon + numbered badge */}
                  <div className="relative shrink-0">
                    <div className="size-12 lg:size-[72px] rounded-xl lg:rounded-2xl
                                    bg-[var(--gold)]/10 border border-[var(--gold)]/20
                                    flex items-center justify-center
                                    transition-all duration-300
                                    group-hover:bg-[var(--gold)]/18 group-hover:border-[var(--gold)]/40">
                      <s.icon className="size-5 lg:size-7 text-[var(--gold)]" />
                    </div>
                    {/* Step number pill */}
                    <div className="absolute -top-2.5 -right-2.5
                                    size-[22px] rounded-full
                                    bg-[var(--gold)] shadow-gold
                                    flex items-center justify-center">
                      <span className="text-[9px] font-bold text-[var(--navy)] leading-none">
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <div className="text-[10px] text-[var(--gold)] uppercase tracking-[0.18em] font-semibold mb-1.5">
                      Step {String(i + 1).padStart(2, "0")}
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed">{s.txt}</p>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
