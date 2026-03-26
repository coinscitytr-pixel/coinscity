import { useLang } from "../i18n/LanguageContext";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center",
      padding: "120px 24px 80px", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212,168,67,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 100, padding: "6px 16px", marginBottom: 32, position: "relative" }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#D4A843" }} />
        <span style={{ color: "#D4A843", fontSize: 13, fontWeight: 600 }}>{h.badge}</span>
      </div>

      <h1 style={{ fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-2px", marginBottom: 24, maxWidth: 900, color: "#fff", position: "relative" }}>
        {h.headline1}{" "}
        <span style={{ background: "linear-gradient(135deg, #D4A843, #F5C842)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          {h.headline2}
        </span>
        <br />{h.headline3}
      </h1>

      <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "#888", maxWidth: 580, lineHeight: 1.7, marginBottom: 48, position: "relative" }}>
        {h.sub}
      </p>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", position: "relative" }}>
        <a href="#exchange" style={{ background: "linear-gradient(135deg, #D4A843, #F5C842)", color: "#000", fontWeight: 700, fontSize: 16, padding: "14px 32px", borderRadius: 10, textDecoration: "none" }}>
          {h.btn1}
        </a>
        <a href="https://t.me/coinscitytr" target="_blank" rel="noopener noreferrer"
          style={{ background: "transparent", color: "#fff", fontWeight: 600, fontSize: 16, padding: "14px 32px", borderRadius: 10, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>
          {h.btn2}
        </a>
      </div>

      <div style={{ display: "flex", gap: 48, marginTop: 80, flexWrap: "wrap", justifyContent: "center", position: "relative" }}>
        {[
          { value: "856+", label: h.stat1 },
          { value: "5", label: h.stat2 },
          { value: "24/7", label: h.stat3 },
          { value: "0%", label: h.stat4 },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 800, background: "linear-gradient(135deg, #D4A843, #F5C842)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-1px" }}>
              {stat.value}
            </div>
            <div style={{ color: "#666", fontSize: 13, marginTop: 4 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
