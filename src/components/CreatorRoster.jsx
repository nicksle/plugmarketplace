const tierColor = (t) => t === "Top" ? { bg: "#FFF0EC", text: "#C4340A" } : { bg: "#F0F4FF", text: "#2D4DB5" };
const AVATAR_COLORS = ["#FFD6CC", "#CCE5FF", "#D6F5D6", "#FFF3CC"];

function CreatorCard({ creator, index }) {
  const tc = tierColor(creator.tier);
  return (
    <div className="creator-card" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px" }}>
      <div className="avatar" style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length], color: "#333", fontSize: 12 }}>
        {creator.name.split(" ").map(n => n[0]).join("")}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#0A0A0B" }}>{creator.name}</span>
          <span className="badge" style={{ background: tc.bg, color: tc.text, fontSize: 10 }}>{creator.tier}</span>
        </div>
        <div style={{ fontSize: 12, color: "#aaa", marginTop: 1 }}>{creator.handle} · {creator.niche}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#0A0A0B" }}>{creator.followers}</div>
        <div style={{ fontSize: 11, color: "#1A7F3C", fontWeight: 500 }}>{creator.eng} eng</div>
      </div>
      <div style={{ textAlign: "right", minWidth: 60 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>{creator.rate}</div>
        <div style={{ fontSize: 11, color: "#bbb" }}>per post</div>
      </div>
    </div>
  );
}

export default function CreatorRoster({ creators }) {
  return (
    <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAE7E1", padding: "20px", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0A0A0B" }}>Creator Roster</div>
          <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>138 active · 24 pending</div>
        </div>
        <button className="btn-ghost" style={{ fontSize: 12, padding: "7px 14px" }}>Discover →</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {creators.map((c, i) => (
          <CreatorCard key={i} creator={c} index={i} />
        ))}
      </div>
    </div>
  );
}
