import { Award, MapPin, Building2, Languages, Play } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/context";
import { StatCounter } from "@/components/shared/StatCounter";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import portrait from "@/assets/mahmood-portrait.jpg";

export function Trust() {
  const { t } = useI18n();
   const [playVideo, setPlayVideo] = useState(false);
  const cards = [
    { icon: Award, t: t("trust.c1"), s: t("trust.c1s"), num: 2025, suffix: "" },
    { icon: MapPin, t: t("trust.c2"), s: t("trust.c2s"), num: 100, suffix: "%" },
    { icon: Building2, t: t("trust.c3"), s: t("trust.c3s"), num: 12, suffix: "+" },
    { icon: Languages, t: t("trust.c4"), s: t("trust.c4s"), num: 3, suffix: "" },
  ];
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Trusted advisory" title={t("trust.title")} sub={t("trust.sub")} />
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
  <div className="relative aspect-[4/5] md:aspect-[5/6] rounded-3xl overflow-hidden shadow-elevated group">

    {!playVideo ? (
      <>
        <img
          src={portrait}
          alt="Mahmood Haghzadeh"
          loading="lazy"
          width={1024}
          height={1024}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/80 via-transparent" />

        <button
          aria-label="Play video"
          onClick={() => setPlayVideo(true)}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex items-center justify-center size-20 rounded-full bg-white/90 backdrop-blur shadow-elevated group-hover:scale-110 transition">
            <Play className="size-7 text-[var(--navy)] ms-1" fill="currentColor" />
          </span>
        </button>

        <div className="absolute bottom-0 inset-x-0 p-6 text-white">
          <div className="text-xs text-[var(--gold)] uppercase tracking-wider mb-1">
            Mahmood Haghzadeh
          </div>
          <div className="text-lg font-semibold">
            {t("brand.subname")}
          </div>
        </div>
      </>
    ) : (
      <video
        controls
        autoPlay
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video/intro.mp4" type="video/mp4" />
      </video>
    )}

  </div>
</Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {cards.map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="glass rounded-2xl p-6 shadow-glass hover:shadow-elevated transition">
                  <c.icon className="size-7 text-[var(--gold)] mb-4" />
                  <div className="text-3xl font-semibold text-foreground"><StatCounter to={c.num} suffix={c.suffix} /></div>
                  <div className="mt-2 font-medium text-foreground text-sm">{c.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.s}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
