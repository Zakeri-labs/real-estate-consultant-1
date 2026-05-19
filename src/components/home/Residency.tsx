import { Link } from "@tanstack/react-router";
import { FileCheck, Search, Compass, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { Reveal } from "@/components/shared/Reveal";
import img from "@/assets/residency-lifestyle.jpg";

export function Residency() {
  const { t } = useI18n();
  const cards = [
    { icon: FileCheck, t: t("residency.c1t"), s: t("residency.c1d") },
    { icon: Search, t: t("residency.c2t"), s: t("residency.c2d") },
    { icon: Compass, t: t("residency.c3t"), s: t("residency.c3d") },
  ];
  return (
    <section className="py-20 md:py-28 bg-gradient-sand">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="relative aspect-[5/4] rounded-3xl overflow-hidden shadow-elevated">
            <img src={img} alt="Family in Dubai home" loading="lazy" width={1280} height={960} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/40 to-transparent" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">UAE Residency</div>
            <h2 className="text-3xl md:text-5xl font-semibold">{t("residency.title")}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t("residency.sub")}</p>
          </Reveal>
          <div className="mt-8 space-y-4">
            {cards.map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border shadow-glass hover:shadow-elevated transition">
                  <div className="size-11 rounded-xl bg-[var(--gold)]/15 flex items-center justify-center shrink-0"><c.icon className="size-5 text-[var(--gold)]" /></div>
                  <div><div className="font-semibold">{c.t}</div><div className="text-sm text-muted-foreground mt-1">{c.s}</div></div>
                </div>
              </Reveal>
            ))}
          </div>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] text-white px-6 py-3 text-sm font-semibold hover:bg-[var(--navy)]/85 transition">
            {t("cta.checkResidency")} <ArrowRight className="size-4 rtl-flip" />
          </Link>
        </div>
      </div>
    </section>
  );
}
