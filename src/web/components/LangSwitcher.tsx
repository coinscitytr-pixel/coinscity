import { useLang } from "../i18n/LanguageContext";
import type { Language } from "../i18n/translations";

const LANGS: { code: Language; label: string; flag: string }[] = [
  { code: "ru", label: "RU", flag: "🇷🇺" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "tr", label: "TR", flag: "🇹🇷" },
];

export default function LangSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
      {LANGS.map(l => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          style={{
            background: lang === l.code ? "rgba(212,168,67,0.15)" : "transparent",
            border: lang === l.code ? "1px solid rgba(212,168,67,0.4)" : "1px solid transparent",
            borderRadius: 6,
            padding: "4px 9px",
            color: lang === l.code ? "#D4A843" : "#666",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s",
            fontFamily: "Inter, sans-serif",
            letterSpacing: 0.3,
          }}
          onMouseEnter={e => { if (lang !== l.code) e.currentTarget.style.color = "#aaa"; }}
          onMouseLeave={e => { if (lang !== l.code) e.currentTarget.style.color = "#666"; }}
        >
          {l.flag} {l.label}
        </button>
      ))}
    </div>
  );
}
