import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { SITE, waLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Mahmood Haghzadeh Dubai" },
      { name: "description", content: "Book a Dubai real estate consultation. WhatsApp, Instagram, and form contact. Sheikh Zayed Road." },
      { property: "og:title", content: "Contact Mahmood Haghzadeh" },
      { property: "og:description", content: "Book a Dubai real estate consultation." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", phone: "", lang: "English", budget: "", goal: "Investment", timeline: "Immediate", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `New inquiry%0A%0AName: ${form.name}%0APhone: ${form.phone}%0ALang: ${form.lang}%0ABudget: ${form.budget}%0AGoal: ${form.goal}%0ATimeline: ${form.timeline}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank");
  };
  const inp = "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/30 transition";

  return (
    <div className="pt-24 md:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Contact</div>
          <h1 className="text-4xl md:text-5xl font-semibold">{t("contact.title")}</h1>
          <p className="text-muted-foreground">{t("contact.sub")}</p>
          <div className="mt-6 space-y-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition">
              <MessageCircle className="size-5 text-[#25D366]" /> <div><div className="font-semibold text-sm">WhatsApp</div><div className="text-xs text-muted-foreground">{SITE.whatsappNumber}</div></div>
            </a>
            <a href={`tel:${SITE.whatsapp}`} className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition">
              <Phone className="size-5 text-[var(--gold)]" /> <div><div className="font-semibold text-sm">Phone</div><div className="text-xs text-muted-foreground">{SITE.whatsappNumber}</div></div>
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition">
              <Instagram className="size-5 text-[var(--gold)]" /> <div><div className="font-semibold text-sm">Instagram</div><div className="text-xs text-muted-foreground">{SITE.instagramHandle}</div></div>
            </a>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border">
              <MapPin className="size-5 text-[var(--gold)]" /> <div><div className="font-semibold text-sm">{t("contact.location")}</div><div className="text-xs text-muted-foreground">{SITE.company}</div></div>
            </div>
          </div>
        </div>
        <form onSubmit={submit} className="lg:col-span-3 rounded-3xl bg-card border border-border p-6 md:p-10 shadow-glass space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.name")}</span><input required maxLength={100} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`${inp} mt-1`} /></label>
            <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.phone")}</span><input required maxLength={30} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={`${inp} mt-1`} /></label>
            <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.lang")}</span>
              <select value={form.lang} onChange={e => setForm({ ...form, lang: e.target.value })} className={`${inp} mt-1`}><option>English</option><option>فارسی</option><option>العربية</option></select>
            </label>
            <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.budget")}</span>
              <select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} className={`${inp} mt-1`}><option value="">—</option><option>Under 1M AED</option><option>1M – 2.5M AED</option><option>2.5M – 5M AED</option><option>5M+ AED</option></select>
            </label>
            <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.goal")}</span>
              <select value={form.goal} onChange={e => setForm({ ...form, goal: e.target.value })} className={`${inp} mt-1`}>
                <option>{t("contact.goalInvest")}</option><option>{t("contact.goalLive")}</option><option>{t("contact.goalResidency")}</option><option>{t("contact.goalCommercial")}</option><option>{t("contact.goalLuxury")}</option>
              </select>
            </label>
            <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.timeline")}</span>
              <select value={form.timeline} onChange={e => setForm({ ...form, timeline: e.target.value })} className={`${inp} mt-1`}>
                <option>{t("contact.timeNow")}</option><option>{t("contact.time13")}</option><option>{t("contact.time36")}</option><option>{t("contact.timeLater")}</option>
              </select>
            </label>
          </div>
          <label className="block"><span className="text-xs font-medium text-muted-foreground">{t("contact.message")}</span><textarea maxLength={1000} rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inp} mt-1`} /></label>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-[var(--navy)] px-6 py-3.5 text-sm font-semibold shadow-gold hover:scale-[1.01] transition">
            <MessageCircle className="size-4" /> {t("contact.submit")}
          </button>
        </form>
      </div>
    </div>
  );
}
