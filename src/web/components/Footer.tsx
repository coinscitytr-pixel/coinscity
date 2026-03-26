import { useLang } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;

  return (
    <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "60px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <img src="/logo-icon.png" alt="Coins City" style={{ height: 32, objectFit: "contain" }} />
              <span style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>Coins <span style={{ color: "#D4A843" }}>City</span></span>
            </div>
            <p style={{ color: "#666", fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>{f.desc}</p>
            <a href="https://t.me/coinscitytr" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 8, background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.2)", color: "#D4A843", textDecoration: "none" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
              </svg>
            </a>
          </div>

          <div>
            <h4 style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 20, textTransform: "uppercase", letterSpacing: 0.5 }}>{f.services}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {f.serviceItems.map(item => <span key={item} style={{ color: "#666", fontSize: 14 }}>{item}</span>)}
            </div>
          </div>

          <div>
            <h4 style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 20, textTransform: "uppercase", letterSpacing: 0.5 }}>{f.countries}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["🇹🇷 Turkey", "🇷🇺 Russia", "🇰🇿 Kazakhstan", "🇻🇳 Vietnam", "🇪🇺 EU"].map(item => (
                <span key={item} style={{ color: "#666", fontSize: 14 }}>{item}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 20, textTransform: "uppercase", letterSpacing: 0.5 }}>{f.contact}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="https://t.me/coinscitytr" target="_blank" rel="noopener noreferrer" style={{ color: "#666", fontSize: 14, textDecoration: "none" }}>@coinscitytr</a>
              <a href="https://t.me/coinscity" target="_blank" rel="noopener noreferrer" style={{ color: "#666", fontSize: 14, textDecoration: "none" }}>@coinscity</a>
              <span style={{ color: "#666", fontSize: 14 }}>Antalya, Turkey</span>
              <span style={{ color: "#666", fontSize: 14 }}>24/7</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ color: "#444", fontSize: 13 }}>{f.rights}</span>
          <span style={{ color: "#444", fontSize: 13 }}>{f.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
