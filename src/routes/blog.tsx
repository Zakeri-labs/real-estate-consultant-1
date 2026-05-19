import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, ArrowRight } from "lucide-react";
import { POSTS } from "@/data/blog";
import { useI18n, type Lang } from "@/i18n/context";
import { Reveal } from "@/components/shared/Reveal";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Dubai Real Estate Guides" },
      { name: "description", content: "Guides on buying, investing, and residency in Dubai for Persian-speaking buyers." },
      { property: "og:title", content: "Blog — Dubai Real Estate Guides" },
      { property: "og:description", content: "Dubai property guides and insights." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { t, lang } = useI18n();
  const l = lang as Lang;
  return (
    <div className="pt-24 md:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] mb-3">Insights</div>
          <h1 className="text-4xl md:text-6xl font-semibold">{t("blog.title")}</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t("blog.sub")}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 50}>
              <article className="group rounded-2xl overflow-hidden bg-card border border-border shadow-glass hover:shadow-elevated transition h-full flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt="" loading="lazy" width={1024} height={640} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground"><time>{new Date(p.date).toLocaleDateString(l === "fa" ? "fa-IR" : l === "ar" ? "ar-AE" : "en-US", { year: "numeric", month: "short", day: "numeric" })}</time><span className="flex items-center gap-1"><Clock className="size-3" /> {p.readMin} min</span></div>
                  <h2 className="mt-3 text-lg font-semibold leading-snug">{p.title[l]}</h2>
                  <p className="mt-2 text-sm text-muted-foreground flex-1">{p.excerpt[l]}</p>
                  <Link to="/blog" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--navy)]">{t("cta.learnMore")} <ArrowRight className="size-3 rtl-flip" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
