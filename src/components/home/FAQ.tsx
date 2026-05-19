import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n, type Lang } from "@/i18n/context";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FAQS } from "@/data/faqs";

export function FAQ() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28 bg-gradient-sand">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="FAQ" title={t("faq.title")} sub={t("faq.sub")} />
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const item = f[lang as Lang];
            const isOpen = open === i;
            return (
              <div key={i} className="rounded-2xl bg-card border border-border overflow-hidden shadow-glass">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start">
                  <span className="font-medium text-foreground">{item.q}</span>
                  <ChevronDown className={`size-5 text-[var(--gold)] shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
