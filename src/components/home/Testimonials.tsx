import { Star } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  const { t } = useI18n();
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Client voices" title={t("testimonials.title")} sub={t("testimonials.sub")} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide">
          {TESTIMONIALS.map((x, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="min-w-[85%] md:min-w-0 snap-center h-full rounded-2xl bg-card border border-border p-6 shadow-glass hover:shadow-elevated transition flex flex-col">
                <div className="flex gap-1 mb-3">{Array.from({ length: x.rating }).map((_, k) => <Star key={k} className="size-4 fill-[var(--gold)] text-[var(--gold)]" />)}</div>
                <p className="text-sm text-foreground/85 leading-relaxed flex-1">"{x.text}"</p>
                <div className="mt-4 flex items-center gap-3 pt-4 border-t border-border">
                  <div className="size-10 rounded-full bg-gradient-luxury flex items-center justify-center text-white font-semibold">{x.name.charAt(0)}</div>
                  <div><div className="text-sm font-semibold">{x.name}</div><div className="text-xs text-muted-foreground">{x.lang}</div></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
