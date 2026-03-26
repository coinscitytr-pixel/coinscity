import { useLang } from "../i18n/LanguageContext";

export default function Countries() {
  const { t } = useLang();
  const c = t.countries;

  return (
    <section id="countries" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.01)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
            <span style={{ color: "#D4A843", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{c.badge}</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", marginBottom: 16 }}>{c.title}</h2>
          <p style={{ color: "#888", fontSize: 17, maxWidth: 500, margin: "0 auto" }}>{c.sub}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {c.items.map((item, i) => (
            <div key={i}
              style={{ background: item.active ? "rgba(212,168,67,0.06)" : "#111", border: `1px solid ${item.active ? "rgba(212,168,67,0.35)" : "rgba(255,255,255,0.07)"}`, borderRadius: 16, padding: "28px 24px", textAlign: "center", transition: "border-color 0.3s, box-shadow 0.3s", position: "relative" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,168,67,0.4)"; e.currentTarget.style.boxShadow = "0 0 20px rgba(212,168,67,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = item.active ? "rgba(212,168,67,0.35)" : "rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; }}>
              {item.active && (
                <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(212,168,67,0.15)", borderRadius: 4, padding: "2px 8px", color: "#D4A843", fontSize: 10, fontWeight: 700 }}>HQ</div>
              )}
              <div style={{ fontSize: 48, marginBottom: 12 }}>{item.flag}</div>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{item.name}</h3>
              <p style={{ color: "#888", fontSize: 13, lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
