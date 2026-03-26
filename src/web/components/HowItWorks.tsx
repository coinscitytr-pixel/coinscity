import { useLang } from "../i18n/LanguageContext";

export default function HowItWorks() {
  const { t } = useLang();
  const h = t.howItWorks;

  return (
    <section id="how-it-works" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
              <span style={{ color: "#D4A843", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{h.badge}</span>
            </div>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", marginBottom: 20, lineHeight: 1.1 }}>
              {h.title1}<br />
              <span style={{ background: "linear-gradient(135deg, #D4A843, #F5C842)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {h.title2}
              </span>
            </h2>
            <p style={{ color: "#888", fontSize: 16, lineHeight: 1.7, maxWidth: 420, marginBottom: 40 }}>{h.sub}</p>
            <a href="https://t.me/coinscity" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "linear-gradient(135deg, #D4A843, #F5C842)", color: "#000", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: 10, textDecoration: "none" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
              </svg>
              {h.btn}
            </a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {h.steps.map((step, i) => (
              <div key={i}
                style={{ display: "flex", gap: 24, alignItems: "flex-start", background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "28px", transition: "border-color 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(212,168,67,0.3)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}>
                <div style={{ minWidth: 52, height: 52, borderRadius: 12, background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#D4A843", fontWeight: 800, fontSize: 16 }}>
                  {step.number}
                </div>
                <div>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ color: "#888", fontSize: 14, lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
