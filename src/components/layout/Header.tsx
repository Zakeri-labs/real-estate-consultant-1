import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logo from "@/assets/logo.png";

export function Header() {
  const { t } = useI18n();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      if (next === scrolledRef.current) return;
      scrolledRef.current = next;
      setScrolled(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const transparent = isHome && !scrolled;
  const nav = [
    { to: "/", label: t("nav.home") },
    { to: "/services", label: t("nav.services") },
    { to: "/projects", label: t("nav.projects") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          transparent
            ? "bg-transparent"
            : "bg-background/85 backdrop-blur-xl shadow-glass border-b border-border"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="MH"
              className="size-9 md:size-10"
              width={40}
              height={40}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="leading-tight">
              <div
                className={`text-sm md:text-base font-semibold ${transparent ? "text-white" : "text-foreground"}`}
              >
                {t("brand.name")}
              </div>
              <div
                className={`text-[10px] md:text-xs ${transparent ? "text-white/70" : "text-muted-foreground"}`}
              >
                {t("brand.subname")}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`text-sm font-medium transition hover:text-[var(--gold)] ${transparent ? "text-white/90" : "text-foreground/80"}`}
                activeProps={{ className: "text-[var(--gold)]" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher light={transparent} />
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-gradient-gold text-[var(--navy)] px-5 py-2.5 text-sm font-semibold shadow-gold hover:scale-[1.03] transition"
            >
              {t("nav.book")}
            </Link>
            <button
              className={`lg:hidden inline-flex items-center justify-center rounded-md p-2 ${transparent ? "text-white" : "text-foreground"}`}
              onClick={() => setOpen(true)}
              aria-label="Menu"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-[var(--navy)]/70 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute top-0 end-0 h-full w-[82%] max-w-sm bg-card shadow-elevated transition-transform duration-300 ${open ? "translate-x-0" : "rtl:-translate-x-full ltr:translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-border">
            <div className="flex items-center gap-2">
              <img src={logo} alt="MH" className="size-8" width={32} height={32} decoding="async" />
              <span className="font-semibold">{t("brand.name")}</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close">
              <X className="size-6" />
            </button>
          </div>
          <nav className="flex flex-col p-5 gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-lg px-4 py-3 text-base font-medium hover:bg-muted"
                activeProps={{ className: "bg-muted text-[var(--gold)]" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-gold text-[var(--navy)] px-5 py-3 text-sm font-semibold shadow-gold"
            >
              {t("nav.book")}
            </Link>
          </nav>
        </aside>
      </div>
    </>
  );
}
