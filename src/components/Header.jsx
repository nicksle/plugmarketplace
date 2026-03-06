export default function Header({ title, subtitle }) {
  return (
    <div className="fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
      <div>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 34, color: "#0A0A0B", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
          {title}
        </h1>
        <p style={{ fontSize: 13, color: "#999", marginTop: 6 }}>{subtitle}</p>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn-ghost">↓ Export</button>
        <button className="btn-primary">+ New Campaign</button>
      </div>
    </div>
  );
}
