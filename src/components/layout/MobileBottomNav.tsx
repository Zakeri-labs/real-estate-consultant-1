import { Link } from "@tanstack/react-router";
import { Home as HomeIcon, Building2, LayoutGrid, Phone, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/context";
import { waLink } from "@/data/site";

export function MobileBottomNav() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const showRef = useRef(false);
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 200;
      if (next === showRef.current) return;
      showRef.current = next;
      setShow(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav
      className={`lg:hidden fixed bottom-0 inset-x-0 z-30 transition-transform ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="mx-2 mb-2 rounded-2xl bg-card/95 backdrop-blur-xl shadow-elevated border border-border grid grid-cols-5 items-center px-2 py-2">
        <Link
          to="/"
          className="flex flex-col items-center gap-0.5 py-1 text-[10px] text-foreground/80"
          activeProps={{ className: "text-[var(--gold)]" }}
          activeOptions={{ exact: true }}
        >
          <HomeIcon className="size-5" />
          <span>{t("nav.home")}</span>
        </Link>
        <Link
          to="/services"
          className="flex flex-col items-center gap-0.5 py-1 text-[10px] text-foreground/80"
          activeProps={{ className: "text-[var(--gold)]" }}
        >
          <LayoutGrid className="size-5" />
          <span>{t("nav.services")}</span>
        </Link>
        <Link
          to="/projects"
          className="flex flex-col items-center gap-0.5 py-1 text-[10px] text-foreground/80"
          activeProps={{ className: "text-[var(--gold)]" }}
        >
          <Building2 className="size-5" />
          <span>{t("nav.projects")}</span>
        </Link>
        <Link
          to="/contact"
          className="flex flex-col items-center gap-0.5 py-1 text-[10px] text-foreground/80"
          activeProps={{ className: "text-[var(--gold)]" }}
        >
          <Phone className="size-5" />
          <span>{t("nav.contact")}</span>
        </Link>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 py-1 text-[10px] text-[#25D366]"
        >
          <MessageCircle className="size-5" fill="currentColor" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
