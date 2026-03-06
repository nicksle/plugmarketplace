const SPEND_ITEMS = [
  { label: "Content Creation", pct: 38, amount: "$32,041", color: "#E8FF47" },
  { label: "Paid Amplification", pct: 29, amount: "$24,452", color: "#7EB8FF" },
  { label: "Creator Fees", pct: 22, amount: "$18,550", color: "#FF9A7B" },
  { label: "Platform Fee", pct: 11, amount: "$9,277", color: "rgba(255,255,255,0.2)" },
];

function SpendItem({ label, pct, amount, color }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{label}</span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{pct}%</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{amount}</span>
        </div>
      </div>
      <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 99, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
    </div>
  );
}

export default function SpendBreakdown({ total, budgetLeft }) {
  return (
    <div style={{ background: "#0A0A0B", borderRadius: 16, padding: "24px", color: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Spend Breakdown</div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 24 }}>This quarter</div>

      {SPEND_ITEMS.map((item, i) => (
        <SpendItem key={i} {...item} />
      ))}

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 18, marginTop: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>TOTAL Q1 SPEND</div>
            <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 30, letterSpacing: "-0.02em" }}>{total}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>BUDGET LEFT</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#E8FF47" }}>{budgetLeft}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
