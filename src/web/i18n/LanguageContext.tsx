import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Language, translations } from "./translations";

interface LangContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: typeof translations["en"];
}

const LangContext = createContext<LangContextType>({
  lang: "ru",
  setLang: () => {},
  t: translations["ru"],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("cc_lang") as Language;
      if (saved && ["en", "ru", "tr"].includes(saved)) return saved;
    }
    return "en";
  });

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("cc_lang", l);
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
