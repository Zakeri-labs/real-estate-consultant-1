import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import en from "./en.json";
import fa from "./fa.json";
import ar from "./ar.json";

export type Lang = "en" | "fa" | "ar";
type Dict = typeof en;

const DICTS: Record<Lang, Dict> = { en, fa: fa as Dict, ar: ar as Dict };
const RTL: Lang[] = ["fa", "ar"];

interface I18nCtx {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (path: string) => string;
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof localStorage !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved && DICTS[saved]) setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof localStorage !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (path: string): string => {
    const parts = path.split(".");
    let cur: unknown = DICTS[lang];
    for (const p of parts) {
      if (cur && typeof cur === "object" && p in (cur as Record<string, unknown>)) {
        cur = (cur as Record<string, unknown>)[p];
      } else { cur = undefined; break; }
    }
    if (typeof cur === "string") return cur;
    // fallback to english
    let f: unknown = DICTS.en;
    for (const p of parts) {
      if (f && typeof f === "object" && p in (f as Record<string, unknown>)) {
        f = (f as Record<string, unknown>)[p];
      } else { f = undefined; break; }
    }
    return typeof f === "string" ? f : path;
  };

  return (
    <Ctx.Provider value={{ lang, dir: RTL.includes(lang) ? "rtl" : "ltr", setLang, t }}>
      {children}
    </Ctx.Provider>
  );
}

export const useI18n = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n outside provider");
  return c;
};
