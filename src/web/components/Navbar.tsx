import { useState, useEffect } from "react";
import { useLang } from "../i18n/LanguageContext";
import LangSwitcher from "./LangSwitcher";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: t.nav.exchange, href: "#exchange" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.howItWorks, href: "#how-it-works" },
    { label: t.nav.countries, href: "#countries" },
    { label: t.nav.location, href: "#location" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      transition: "all 0.3s ease",
      backgroundColor: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <img src="/logo-icon.png" alt="Coins City" style={{ height: 36, width: 36, objectFit: "contain" }} />
          <span style={{ fontSize: 20, fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.5px" }}>
            Coins <span style={{ color: "#D4A843" }}>City</span>
          </span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {links.map(l => (
            <a key={l.href} href={l.href}
              style={{ color: "#888", fontSize: 14, fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#888")}>
              {l.label}
            </a>
          ))}
          <LangSwitcher />
        </div>

        <a href="https://t.me/coinscity" target="_blank" rel="noopener noreferrer"
          style={{
            background: "linear-gradient(135deg, #D4A843, #F5C842)",
            color: "#000", fontWeight: 700, fontSize: 14,
            padding: "10px 22px", borderRadius: 8, textDecoration: "none",
            display: "flex", alignItems: "center", gap: 8,
          }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
          </svg>
          {t.nav.cta}
        </a>
      </div>
    </nav>
  );
}
