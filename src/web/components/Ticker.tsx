import { useState, useEffect } from "react";

const TICKER_ITEMS = [
  "Bitcoin (BTC)", "Ethereum (ETH)", "Tether (USDT)", "Solana (SOL)",
  "TON Network", "BNB", "USD Dollar", "Euro", "Turkish Lira",
  "Russian Ruble", "Kazakhstani Tenge", "USDC", "Ripple (XRP)",
];

export default function Ticker() {
  return (
    <div style={{
      background: "#111",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      padding: "14px 0",
      overflow: "hidden",
      whiteSpace: "nowrap",
    }}>
      <div style={{
        display: "inline-flex",
        animation: "marquee 30s linear infinite",
        gap: 0,
      }}>
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} style={{
            color: "#555",
            fontSize: 13,
            fontWeight: 500,
            padding: "0 32px",
          }}>
            <span style={{ color: "#D4A843", marginRight: 10 }}>◆</span>
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
