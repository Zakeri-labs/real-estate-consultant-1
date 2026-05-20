
import wrongAreaImg from "@/assets/Wrong.jpg";
import weakDeveloperImg from "@/assets/Weak.jpg";
import paymentPlanImg from "@/assets/Poor.jpg";
import legalResidencyImg from "@/assets/Legal.jpg";
import buying from "@/assets/Buying.jpg";
import { useI18n } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function Problem() {
  const { t } = useI18n();
  const cards = [
  { image: wrongAreaImg, t: t("problem.c1"), s: t("problem.c1s") },
  { image: weakDeveloperImg, t: t("problem.c2"), s: t("problem.c2s") },
  { image: paymentPlanImg, t: t("problem.c3"), s: t("problem.c3s") },
  { image: legalResidencyImg, t: t("problem.c4"), s: t("problem.c4s") },
  { image: buying, t: t("problem.c5"), s: t("problem.c5s") },
];
  return (
    <section className="relative py-20 md:py-28 bg-gradient-sand">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Risk awareness" title={t("problem.title")} sub={t("problem.sub")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="group h-full rounded-2xl bg-card border border-border px-6 py-3 shadow-glass hover:shadow-elevated hover:-translate-y-1 transition">
                <div className="mb-2 flex justify-center">
  <img
    src={c.image}
    alt={c.t}
    loading="lazy"
    decoding="async"
    width={440}
    height={293}
    className="w-full max-w-[220px] h-32 object-contain"
  />
</div>
                <h3 className="text-base font-semibold text-foreground text-center">{c.t}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed text-center">{c.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
