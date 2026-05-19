import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useI18n } from "@/i18n/context";
import { waLink } from "@/data/site";
import { Reveal } from "@/components/shared/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Dubai Real Estate Advisory" },
      { name: "description", content: "Apartments, villas, off-plan, ready properties, commercial, and UAE residency advisory in Dubai." },
      { property: "og:title", content: "Services — Mahmood Haghzadeh" },
      { property: "og:description", content: "End-to-end Dubai real estate advisory." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useI18n();
  return (
    <div className="pt-24 md:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Services</div>
          <h1 className="text-4xl md:text-6xl font-semibold">{t("services.title")}</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t("services.sub")}</p>
        </div>
        <div className="space-y-20">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id}>
              <div id={s.id} className={`grid lg:grid-cols-2 gap-10 items-center scroll-mt-24 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-elevated">
                  <img src={s.image} alt="" loading="lazy" width={1024} height={768} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div>
                  <div className="size-14 rounded-2xl bg-[var(--gold)]/15 flex items-center justify-center mb-5"><s.icon className="size-7 text-[var(--gold)]" /></div>
                  <h2 className="text-3xl md:text-4xl font-semibold">{t(`services.${s.tKey}t`)}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{t(`services.${s.tKey}d`)}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] text-white px-6 py-3 text-sm font-semibold">{t("cta.book")} <ArrowRight className="size-4 rtl-flip" /></Link>
                    <a href={waLink(`Hi, interested in ${t(`services.${s.tKey}t`)}`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-[var(--gold)]"><MessageCircle className="size-4" /> {t("cta.whatsapp")}</a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
