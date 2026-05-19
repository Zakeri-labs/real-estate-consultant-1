import { MapPinOff, ShieldAlert, Wallet, Scale, Megaphone } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function Problem() {
  const { t } = useI18n();
  const cards = [
    { icon: MapPinOff, t: t("problem.c1"), s: t("problem.c1s") },
    { icon: ShieldAlert, t: t("problem.c2"), s: t("problem.c2s") },
    { icon: Wallet, t: t("problem.c3"), s: t("problem.c3s") },
    { icon: Scale, t: t("problem.c4"), s: t("problem.c4s") },
    { icon: Megaphone, t: t("problem.c5"), s: t("problem.c5s") },
  ];
  return (
    <section className="relative py-20 md:py-28 bg-gradient-sand">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Risk awareness" title={t("problem.title")} sub={t("problem.sub")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="group h-full rounded-2xl bg-card border border-border p-6 shadow-glass hover:shadow-elevated hover:-translate-y-1 transition">
                <div className="size-12 rounded-xl bg-[var(--gold)]/15 flex items-center justify-center mb-4 group-hover:bg-[var(--gold)]/25 transition">
                  <c.icon className="size-6 text-[var(--gold)]" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{c.t}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{c.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
