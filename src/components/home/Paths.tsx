import { Coins, TrendingUp, Crown, Sparkles, Home, Briefcase, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function Paths() {
  const { t } = useI18n();
  const items = [
    { icon: Coins, t: t("paths.p1t"), s: t("paths.p1d") },
    { icon: TrendingUp, t: t("paths.p2t"), s: t("paths.p2d") },
    { icon: Sparkles, t: t("paths.p3t"), s: t("paths.p3d") },
    { icon: Crown, t: t("paths.p4t"), s: t("paths.p4d") },
    { icon: Home, t: t("paths.p5t"), s: t("paths.p5d") },
    { icon: Briefcase, t: t("paths.p6t"), s: t("paths.p6d") },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="By goal & budget" title={t("paths.title")} sub={t("paths.sub")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((x, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="group relative h-full rounded-2xl p-6 bg-card border border-border hover:border-[var(--gold)] shadow-glass hover:shadow-elevated transition overflow-hidden">
                <div className="absolute -top-10 -end-10 size-32 rounded-full bg-gradient-gold opacity-0 group-hover:opacity-20 blur-2xl transition" />
                <x.icon className="size-7 text-[var(--gold)] mb-4" />
                <h3 className="text-lg font-semibold">{x.t}</h3>
                <p className="text-sm text-muted-foreground mt-2">{x.s}</p>
                <Link to="/contact" className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--navy)]">{t("cta.findPath")} <ArrowRight className="size-3 rtl-flip" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
