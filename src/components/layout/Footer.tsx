import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { SITE, waLink } from "@/data/site";
import logo from "@/assets/logo.png";
import portrait from "@/assets/mahmood-portrait.jpg";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative bg-[var(--navy)] text-white/85 pt-16 pb-8 mt-20">
      <div className="absolute inset-0 bg-gradient-luxury opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="MH" className="size-10" width={40} height={40} />
            <div>
              <div className="font-semibold text-white">{t("brand.name")}</div>
              <div className="text-xs text-white/60">{t("brand.subname")}</div>
            </div>
          </div>
          <p className="text-sm text-white/70 max-w-md leading-relaxed">{t("brand.slogan")}</p>
          <img src={portrait} alt="Mahmood Haghzadeh" loading="lazy" width={120} height={120} className="mt-6 size-24 rounded-full object-cover border-2 border-[var(--gold)]/40" />
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">{t("footer.explore")}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-[var(--gold)]">{t("nav.home")}</Link></li>
            <li><Link to="/services" className="hover:text-[var(--gold)]">{t("nav.services")}</Link></li>
            <li><Link to="/projects" className="hover:text-[var(--gold)]">{t("nav.projects")}</Link></li>
            <li><Link to="/blog" className="hover:text-[var(--gold)]">{t("nav.blog")}</Link></li>
            <li><Link to="/about" className="hover:text-[var(--gold)]">{t("nav.about")}</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--gold)]">{t("nav.contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 text-[var(--gold)]" /><span>{SITE.location}</span></li>
            <li><a href={`tel:${SITE.whatsapp}`} className="flex items-center gap-2 hover:text-[var(--gold)]"><Phone className="size-4 text-[var(--gold)]" />{SITE.whatsappNumber}</a></li>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[var(--gold)]"><MessageCircle className="size-4 text-[var(--gold)]" />WhatsApp</a></li>
            <li><a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[var(--gold)]"><Instagram className="size-4 text-[var(--gold)]" />{SITE.instagramHandle}</a></li>
          </ul>
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-6 mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
        <div>© {new Date().getFullYear()} {t("brand.name")}. {t("footer.rights")}</div>
        <div>{SITE.company}</div>
      </div>
    </footer>
  );
}
