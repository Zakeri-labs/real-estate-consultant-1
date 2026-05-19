import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, MapPin, Building2, Languages, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import portrait from "@/assets/mahmood-portrait.jpg";
import { Reveal } from "@/components/shared/Reveal";
import { StatCounter } from "@/components/shared/StatCounter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Mahmood Haghzadeh — Dubai Real Estate Consultant" },
      { name: "description", content: "Dubai-based real estate consultant for Persian-speaking buyers, investors, and families. Sheikh Zayed Road, Grand Vision Real Estate." },
      { property: "og:title", content: "About Mahmood Haghzadeh" },
      { property: "og:description", content: "Dubai real estate advisory for Persian-speaking buyers." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const { t } = useI18n();
  const stats = [
    { icon: Award, label: t("trust.c1"), v: 2025 },
    { icon: MapPin, label: t("trust.c2"), v: 100, sx: "%" },
    { icon: Building2, label: t("trust.c3"), v: 12, sx: "+" },
    { icon: Languages, label: t("trust.c4"), v: 3 },
  ];
  return (
    <div className="pt-24 md:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-5 gap-12 items-center">
        <Reveal className="lg:col-span-2">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elevated">
            <img src={portrait} alt="Mahmood Haghzadeh" loading="lazy" width={1024} height={1280} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/60 to-transparent" />
          </div>
        </Reveal>
        <div className="lg:col-span-3">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">About</div>
            <h1 className="text-4xl md:text-5xl font-semibold">{t("about.title")}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{t("about.sub")}</p>
            <div className="mt-6 space-y-4 text-foreground/85 leading-relaxed">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
            </div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] text-white px-6 py-3 text-sm font-semibold">{t("cta.book")} <ArrowRight className="size-4 rtl-flip" /></Link>
          </Reveal>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 70}>
            <div className="rounded-2xl bg-card border border-border p-6 shadow-glass">
              <s.icon className="size-7 text-[var(--gold)] mb-3" />
              <div className="text-3xl font-semibold"><StatCounter to={s.v} suffix={s.sx ?? ""} /></div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
