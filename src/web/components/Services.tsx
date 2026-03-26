import { useLang } from "../i18n/LanguageContext";

export default function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section id="services" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.01)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
            <span style={{ color: "#D4A843", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{s.badge}</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", marginBottom: 16 }}>{s.title}</h2>
          <p style={{ color: "#888", fontSize: 17, maxWidth: 520, margin: "0 auto" }}>{s.sub}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {s.items.map((item, i) => (
            <div key={i}
              style={{ background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "32px", transition: "border-color 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,168,67,0.35)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(212,168,67,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 36, marginBottom: 20 }}>{item.icon}</div>
              <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{item.title}</h3>
              <p style={{ color: "#888", fontSize: 15, lineHeight: 1.6, marginBottom: 20 }}>{item.desc}</p>
              <div style={{ display: "inline-flex", padding: "5px 12px", background: "rgba(212,168,67,0.1)", borderRadius: 6, color: "#D4A843", fontSize: 12, fontWeight: 600 }}>
                {item.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
