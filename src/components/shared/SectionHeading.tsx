import { Reveal } from "./Reveal";
export function SectionHeading({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <Reveal>
      <div className={`mb-12 ${center ? "text-center" : ""}`}>
        {eyebrow && <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">{eyebrow}</div>}
        <h2 className="text-3xl md:text-5xl font-semibold text-foreground">{title}</h2>
        {sub && <p className={`mt-4 text-base md:text-lg text-muted-foreground ${center ? "max-w-2xl mx-auto" : "max-w-2xl"}`}>{sub}</p>}
      </div>
    </Reveal>
  );
}
