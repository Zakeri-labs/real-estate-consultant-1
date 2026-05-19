import { useI18n, type Lang } from "@/i18n/context";
import { Globe } from "lucide-react";
import { useState } from "react";

const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "fa", label: "فارسی", short: "فا" },
  { code: "ar", label: "العربية", short: "ع" },
];

export function LanguageSwitcher({ light = false }: { light?: boolean }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const cur = LANGS.find(l => l.code === lang) ?? LANGS[0];
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition ${light ? "text-white/90 hover:bg-white/10 border border-white/20" : "text-foreground hover:bg-muted border border-border"}`}
        aria-label="Language"
      >
        <Globe className="size-4" /> {cur.short}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute end-0 mt-2 w-36 rounded-lg border border-border bg-card shadow-elevated z-50 overflow-hidden">
            {LANGS.map(l => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`block w-full text-start px-4 py-2 text-sm hover:bg-muted ${l.code === lang ? "text-[var(--gold)] font-medium" : "text-foreground"}`}
              >{l.label}</button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
