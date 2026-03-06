export default function StatCard({ label, value, delta, up }) {
  return (
    <div className="stat-card">
      <div style={{ fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 28, fontFamily: "'Instrument Serif', serif", color: "#0A0A0B", letterSpacing: "-0.02em", lineHeight: 1 }}>{value}</div>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: up ? "#1A7F3C" : "#C4340A" }}>{delta}</span>
        <span style={{ fontSize: 11, color: "#bbb" }}>vs last month</span>
      </div>
    </div>
  );
}
