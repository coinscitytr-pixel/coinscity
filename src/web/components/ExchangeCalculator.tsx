import { useState, useEffect } from "react";
import { useLang } from "../i18n/LanguageContext";

const CRYPTOS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", icon: "₿" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", icon: "Ξ" },
  { id: "tether", symbol: "USDT", name: "Tether", icon: "₮" },
  { id: "solana", symbol: "SOL", name: "Solana", icon: "◎" },
  { id: "the-open-network", symbol: "TON", name: "TON", icon: "◈" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", icon: "⬡" },
];

const FIAT = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "TRY", symbol: "₺" },
  { code: "RUB", symbol: "₽" },
  { code: "KZT", symbol: "₸" },
];

export default function ExchangeCalculator() {
  const { t } = useLang();
  const c = t.calc;
  const [prices, setPrices] = useState<Record<string, Record<string, number>>>({});
  const [loading, setLoading] = useState(true);
  const [fromAmount, setFromAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCrypto, setToCrypto] = useState("bitcoin");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const ids = CRYPTOS.map(c => c.id).join(",");
        const currencies = FIAT.map(f => f.code.toLowerCase()).join(",");
        const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=${currencies}`);
        if (res.ok) { setPrices(await res.json()); setLastUpdated(new Date()); }
      } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, []);

  const getResult = () => {
    const price = prices[toCrypto]?.[fromCurrency.toLowerCase()];
    const amount = parseFloat(fromAmount);
    if (!price || isNaN(amount)) return null;
    return (amount / price).toFixed(8);
  };

  const selectedCrypto = CRYPTOS.find(c => c.id === toCrypto);
  const selectedFiat = FIAT.find(f => f.code === fromCurrency);
  const result = getResult();

  return (
    <section id="exchange" style={{ padding: "100px 24px", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
            <span style={{ color: "#D4A843", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{c.badge}</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", marginBottom: 16 }}>{c.title}</h2>
          <p style={{ color: "#888", fontSize: 17, maxWidth: 500, margin: "0 auto" }}>{c.sub}</p>
        </div>

        <div style={{ maxWidth: 680, margin: "0 auto", background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "40px", boxShadow: "0 0 60px rgba(212,168,67,0.06)" }}>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", color: "#888", fontSize: 13, fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>{c.youPay}</label>
            <div style={{ display: "flex", gap: 12 }}>
              <input type="number" value={fromAmount} onChange={e => setFromAmount(e.target.value)}
                style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "14px 18px", color: "#fff", fontSize: 20, fontWeight: 700, outline: "none", fontFamily: "Inter, sans-serif" }} />
              <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)}
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "14px 18px", color: "#fff", fontSize: 15, fontWeight: 600, outline: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", minWidth: 110 }}>
                {FIAT.map(f => <option key={f.code} value={f.code} style={{ background: "#111" }}>{f.symbol} {f.code}</option>)}
              </select>
            </div>
          </div>

          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: "50%", background: "rgba(212,168,67,0.15)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", fontSize: 18 }}>↓</div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <label style={{ display: "block", color: "#888", fontSize: 13, fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>{c.youReceive}</label>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1, background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 10, padding: "14px 18px", color: "#F5C842", fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>
                {loading ? c.loading : result ? `≈ ${result}` : "—"}
              </div>
              <select value={toCrypto} onChange={e => setToCrypto(e.target.value)}
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "14px 18px", color: "#fff", fontSize: 15, fontWeight: 600, outline: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", minWidth: 110 }}>
                {CRYPTOS.map(cr => <option key={cr.id} value={cr.id} style={{ background: "#111" }}>{cr.icon} {cr.symbol}</option>)}
              </select>
            </div>
          </div>

          {!loading && prices[toCrypto] && (
            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "14px 18px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <span style={{ color: "#888", fontSize: 13 }}>
                1 {selectedCrypto?.symbol} = {selectedFiat?.symbol}{prices[toCrypto]?.[fromCurrency.toLowerCase()]?.toLocaleString() ?? "N/A"} {fromCurrency}
              </span>
              {lastUpdated && <span style={{ color: "#555", fontSize: 12 }}>{c.updated} {lastUpdated.toLocaleTimeString()}</span>}
            </div>
          )}

          <a href="https://t.me/coinscity" target="_blank" rel="noopener noreferrer"
            style={{ display: "block", textAlign: "center", background: "linear-gradient(135deg, #D4A843, #F5C842)", color: "#000", fontWeight: 700, fontSize: 16, padding: "16px", borderRadius: 10, textDecoration: "none" }}>
            {c.cta}
          </a>
        </div>

        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
          {CRYPTOS.map(crypto => {
            const price = prices[crypto.id]?.usd;
            return (
              <div key={crypto.id}
                style={{ background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 20px", textAlign: "center", transition: "border-color 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(212,168,67,0.3)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>{crypto.icon}</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{crypto.symbol}</div>
                <div style={{ color: "#D4A843", fontSize: 13, marginTop: 4 }}>
                  {loading ? "..." : price ? `$${price.toLocaleString()}` : "N/A"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
