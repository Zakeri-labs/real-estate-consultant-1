import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, Building2, MessageCircle, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { PROJECTS, type ProjectType } from "@/data/projects";
import { waLink } from "@/data/site";

const FILTERS: { key: ProjectType | "all"; tKey: string }[] = [
  { key: "all", tKey: "all" }, { key: "apartment", tKey: "apartment" }, { key: "villa", tKey: "villa" },
  { key: "offplan", tKey: "offplan" }, { key: "ready", tKey: "ready" }, { key: "commercial", tKey: "commercial" }, { key: "luxury", tKey: "luxury" },
];

export function Projects() {
  const { t } = useI18n();
  const [f, setF] = useState<ProjectType | "all">("all");
  const list = f === "all" ? PROJECTS.slice(0, 6) : PROJECTS.filter(p => p.type.includes(f)).slice(0, 6);

  return (
    <section className="relative py-20 md:py-28 bg-[var(--navy)] text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-luxury opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Curated</div>
          <h2
  className="text-3xl md:text-5xl font-semibold text-white"
  style={{
    textShadow: `
      0 0 12px rgba(201, 169, 97, 0.85),
      0 0 28px rgba(201, 169, 97, 0.75),
      0 0 55px rgba(201, 169, 97, 0.55)
    `
  }}
>
  {t("projects.title")}
</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">{t("projects.sub")}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map(x => (
            <button key={x.key} onClick={() => setF(x.key)} className={`text-xs md:text-sm px-4 py-2 rounded-full border transition ${f === x.key ? "bg-gradient-gold text-[var(--navy)] border-transparent" : "border-white/20 text-white/80 hover:border-[var(--gold)]"}`}>
              {t(`projects.${x.tKey}`)}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <a
                href={p.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl overflow-hidden glass-dark hover:shadow-gold transition h-full flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" width={1024} height={768} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute top-3 end-3 rounded-full bg-[var(--gold)]/95 text-[var(--navy)] text-[10px] px-3 py-1 font-semibold uppercase tracking-wider">{p.developer}</div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-white/70"><MapPin className="size-3.5 text-[var(--gold)]" />{p.location}</div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div><div className="text-white/50 uppercase tracking-wider text-[10px]">{t("projects.from")}</div><div className="text-[var(--gold)] font-semibold mt-1">{p.price}</div></div>
                    <div><div className="text-white/50 uppercase tracking-wider text-[10px]">{t("projects.plan")}</div><div className="text-white/90 mt-1">{p.plan}</div></div>
                  </div>
                  <a
                    href={waLink(`Hello, please send details for ${p.name} (${p.location})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-[var(--navy)] px-4 py-2.5 text-xs font-semibold hover:scale-[1.02] transition"
                  >
                    <MessageCircle className="size-4" /> {t("cta.whatsapp")}
                  </a>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--gold)]/10 transition">
            {t("cta.viewAll")} <ArrowRight className="size-4 rtl-flip" />
          </Link>
        </div>
      </div>
    </section>
  );
}
