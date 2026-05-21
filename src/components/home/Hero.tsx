import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, MapPin, Building2, Languages } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { InteractiveBackground } from "@/components/shared/InteractiveBackground";
import hero from "@/assets/hero-dubai.jpg";
import heroDubaiRTL from "@/assets/hero-dubai-rtl.jpg";

export function Hero() {
  const { t, language } = useI18n();

  const isRTL = language === "fa" || language === "ar";

  const stats = [
    { icon: Award, label: t("hero.stat1") },
    { icon: MapPin, label: t("hero.stat2") },
    { icon: Building2, label: t("hero.stat3") },
    { icon: Languages, label: t("hero.stat4") },
  ];
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      <img
        key={isRTL ? "rtl" : "ltr"}
        src={isRTL ? heroDubaiRTL : hero}
        alt="Dubai skyline at golden hour"
        width={1920}
        height={1080}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <InteractiveBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy)]/55 via-[var(--navy)]/45 to-[var(--navy)]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)]/70 via-transparent rtl:from-transparent rtl:to-[var(--navy)]/70" />

      <div className="relative mx-auto max-w-7xl w-full px-6 pt-24 pb-16">
        <div className="max-w-2xl text-start animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/20 px-3 py-1.5 text-xs text-white/90 mb-6">
            <span className="size-1.5 rounded-full bg-[var(--gold)]" />
            {t("brand.subname")} · Dubai
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05]">
            {t("hero.headline")}
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/85 max-w-[220px] md:max-w-xl leading-relaxed">{t("hero.sub")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-[var(--navy)] px-7 py-3.5 text-sm font-semibold shadow-gold hover:scale-[1.03] transition">
              {t("cta.book")} <ArrowRight className="size-4 rtl-flip" />
            </Link>
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur text-white px-7 py-3.5 text-sm font-semibold hover:bg-white/10 transition">
              {t("cta.viewProjects")}
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl">
            {stats.map((s, i) => (
              <div key={i} className="glass-dark rounded-xl p-4 flex items-center gap-3">
                <s.icon className="size-5 text-[var(--gold)] shrink-0" />
                <span className="text-xs md:text-sm text-white font-medium leading-tight">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none">
        <div className="h-10 w-px bg-gradient-to-b from-transparent to-white/40 animate-pulse" />
      </div>
    </section>
  );
}
