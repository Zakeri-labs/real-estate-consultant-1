import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { PROJECTS, type ProjectType } from "@/data/projects";
import { useI18n } from "@/i18n/context";
import { waLink } from "@/data/site";
import { Reveal } from "@/components/shared/Reveal";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Featured Dubai Projects — Mahmood Haghzadeh" },
      { name: "description", content: "Filter Dubai projects by type, budget, and developer. Apartments, villas, off-plan, ready, commercial." },
      { property: "og:title", content: "Featured Dubai Projects" },
      { property: "og:description", content: "Curated Dubai real estate projects." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const FILTERS: { key: ProjectType | "all"; tKey: string }[] = [
  { key: "all", tKey: "all" }, { key: "apartment", tKey: "apartment" }, { key: "villa", tKey: "villa" },
  { key: "offplan", tKey: "offplan" }, { key: "ready", tKey: "ready" }, { key: "commercial", tKey: "commercial" }, { key: "luxury", tKey: "luxury" },
];

function ProjectsPage() {
  const { t } = useI18n();
  const [f, setF] = useState<ProjectType | "all">("all");
  const list = f === "all" ? PROJECTS : PROJECTS.filter(p => p.type.includes(f));
  return (
    <div className="pt-24 md:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Curated</div>
          <h1 className="text-4xl md:text-6xl font-semibold">{t("projects.title")}</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t("projects.sub")}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map(x => (
            <button key={x.key} onClick={() => setF(x.key)} className={`text-xs md:text-sm px-4 py-2 rounded-full border transition ${f === x.key ? "bg-gradient-gold text-[var(--navy)] border-transparent" : "border-border hover:border-[var(--gold)]"}`}>
              {t(`projects.${x.tKey}`)}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 50}>
              <div className="group rounded-2xl overflow-hidden bg-card border border-border shadow-glass hover:shadow-elevated transition h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" width={1024} height={768} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute top-3 end-3 rounded-full bg-[var(--gold)] text-[var(--navy)] text-[10px] px-3 py-1 font-semibold uppercase">{p.developer}</div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5 text-[var(--gold)]" />{p.location}</div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div><div className="text-muted-foreground uppercase tracking-wider text-[10px]">{t("projects.from")}</div><div className="text-[var(--gold)] font-semibold mt-1">{p.price}</div></div>
                    <div><div className="text-muted-foreground uppercase tracking-wider text-[10px]">{t("projects.plan")}</div><div className="mt-1">{p.plan}</div></div>
                  </div>
                  <a href={waLink(`Send details for ${p.name}`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--navy)] text-white px-4 py-2.5 text-xs font-semibold hover:bg-[var(--navy)]/85 transition">
                    <MessageCircle className="size-4" /> {t("cta.whatsapp")}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
