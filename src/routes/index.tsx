import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { Trust } from "@/components/home/Trust";
import { Problem } from "@/components/home/Problem";
import { Services } from "@/components/home/Services";
import { Projects } from "@/components/home/Projects";
import { Paths } from "@/components/home/Paths";
import { Residency } from "@/components/home/Residency";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { InteractiveBackground } from "@/components/shared/InteractiveBackground";
import { FAQS } from "@/data/faqs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dubai Real Estate Consultant — Mahmood Haghzadeh" },
      { name: "description", content: "Buy, invest, and build your future in Dubai real estate. Persian-speaking advisory for luxury, off-plan, ready properties, and UAE residency." },
      { property: "og:title", content: "Dubai Real Estate Consultant — Mahmood Haghzadeh" },
      { property: "og:description", content: "Persian-speaking real estate advisory in Dubai." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(f => ({
          "@type": "Question",
          name: f.en.q,
          acceptedAnswer: { "@type": "Answer", text: f.en.a },
        })),
      }),
    }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-10">
        <InteractiveBackground />
        <div className="relative min-h-[500vh]">
          <Trust />
          <Problem />
          <Services />
          <Projects />
          <Paths />
          <Residency />
          <Process />
          <Testimonials />
          <FAQ />
          <FinalCTA />
        </div>
      </div>
    </>
  );
}
