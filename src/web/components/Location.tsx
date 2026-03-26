import { useLang } from "../i18n/LanguageContext";

export default function Location() {
  const { t } = useLang();
  const l = t.location;

  return (
    <section id="location" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
              <span style={{ color: "#D4A843", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{l.badge}</span>
            </div>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", marginBottom: 20, lineHeight: 1.1 }}>
              {l.title1}<br />
              <span style={{ background: "linear-gradient(135deg, #D4A843, #F5C842)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {l.title2}
              </span>
            </h2>
            <p style={{ color: "#888", fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>{l.sub}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
              {l.info.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 20px" }}>
                  <span style={{ fontSize: 22 }}>{item.icon}</span>
                  <div>
                    <div style={{ color: "#666", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{item.label}</div>
                    <div style={{ color: "#fff", fontSize: 15, fontWeight: 600, marginTop: 2 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href="https://t.me/coinscitytr" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "linear-gradient(135deg, #D4A843, #F5C842)", color: "#000", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: 10, textDecoration: "none" }}>
              {l.btn}
            </a>
          </div>

          <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 0 60px rgba(212,168,67,0.06)", height: 480 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d201862.36814027742!2d30.56329!3d36.89689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c39b62de82cf0f%3A0x8e6f02ade8c58c79!2sAntalya%2C%20Turkey!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%" height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Coins City"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
