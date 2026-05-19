import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { SERVICES } from "@/data/services";
import { waLink } from "@/data/site";

export function Services() {
  const { t } = useI18n();
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Services" title={t("services.title")} sub={t("services.sub")} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 70}>
              <div className="min-w-[85%] md:min-w-0 snap-center group rounded-3xl overflow-hidden bg-card border border-border shadow-glass hover:shadow-elevated transition-all hover:-translate-y-1 h-full flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={s.image} alt="" loading="lazy" width={1024} height={640} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/70 via-transparent" />
                  <div className="absolute top-4 start-4 size-11 rounded-xl glass-dark flex items-center justify-center">
                    <s.icon className="size-5 text-[var(--gold)]" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-foreground">{t(`services.${s.tKey}t`)}</h3>
                  <p className="text-sm text-muted-foreground mt-2 flex-1">{t(`services.${s.tKey}d`)}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link to="/services" hash={s.id} className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--navy)] rounded-full bg-secondary px-4 py-2 hover:bg-[var(--gold)]/20 transition">
                      {t("cta.learnMore")} <ArrowRight className="size-3 rtl-flip" />
                    </Link>
                    <a href={waLink(`Hello, I'm interested in ${t(`services.${s.tKey}t`)}`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-white rounded-full bg-[var(--navy)] px-4 py-2 hover:bg-[var(--navy)]/85 transition">
                      {t("cta.book")}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:border-[var(--gold)] transition">
            {t("cta.seeMore")} <ArrowRight className="size-4 rtl-flip" />
          </Link>
        </div>
      </div>
    </section>
  );
}
