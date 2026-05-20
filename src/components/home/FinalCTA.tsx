import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { Reveal } from "@/components/shared/Reveal";
import { waLink } from "@/data/site";
import banner from "@/assets/cta-banner.jpg";

export function FinalCTA() {
  const { t } = useI18n();
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
  <div className="relative overflow-hidden rounded-3xl shadow-elevated min-h-[520px] md:min-h-[620px]">
    <img
      src={banner}
      alt=""
      loading="lazy"
      width={1600}
      height={700}
      className="absolute inset-0 w-full h-full object-cover object-[18%_center] md:object-right-center"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)]/95 via-[var(--navy)]/80 to-[var(--navy)]/40 rtl:from-[var(--navy)]/40 rtl:to-[var(--navy)]/95" />

    <div className="relative p-10 md:p-16 max-w-xl pt-24 md:pt-32">
      <h3 className="text-2xl md:text-4xl font-semibold text-white leading-tight">
        {t("finalCta.headline")}
      </h3>

      <p className="mt-3 text-white/80">
        {t("finalCta.sub")}
      </p>

      <div className="mt-18 flex flex-wrap gap-3">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-[var(--navy)] px-6 py-3 text-sm font-semibold shadow-gold hover:scale-[1.03] transition"
        >
          {t("finalCta.btn")}
          <ArrowRight className="size-4 rtl-flip" />
        </a>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white px-6 py-3 text-sm font-semibold hover:bg-white/10 transition"
        >
          {t("cta.book")}
        </Link>
      </div>
    </div>
  </div>
</Reveal>
      </div>
    </section>
  );
}
