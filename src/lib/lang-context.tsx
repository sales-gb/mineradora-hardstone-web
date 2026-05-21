"use client";
import { createContext, useContext } from "react";
import { i18n, type Lang, type Translations } from "./i18n";

export const LangContext = createContext<Translations>(i18n.pt);

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={i18n[lang]}>{children}</LangContext.Provider>;
}

export function useLang(): Translations {
  return useContext(LangContext);
}
