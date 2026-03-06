const statusColor = (s) => {
  if (s === "Live") return { bg: "#EDFBF0", text: "#1A7F3C" };
  if (s === "Review") return { bg: "#FFF8E6", text: "#92660A" };
  return { bg: "#F2F2F2", text: "#777" };
};

function CampaignRow({ campaign }) {
  const sc = statusColor(campaign.status);
  return (
    <div className="campaign-row">
      <div style={{ fontWeight: 600, color: "#0A0A0B", fontSize: 13 }}>{campaign.name}</div>
      <div style={{ color: "#555", fontSize: 13 }}>{campaign.creator}</div>
      <div><span className="badge" style={{ background: sc.bg, color: sc.text }}>{campaign.status}</span></div>
      <div style={{ color: "#111", fontWeight: 500 }}>{campaign.spend}</div>
      <div style={{ color: campaign.roas !== "—" ? "#1A7F3C" : "#ccc", fontWeight: campaign.roas !== "—" ? 600 : 400 }}>{campaign.roas}</div>
      <div style={{ color: "#555" }}>{campaign.reach}</div>
      <div style={{ color: "#999", fontSize: 12 }}>{campaign.end}</div>
    </div>
  );
}

export default function CampaignsTable({ campaigns }) {
  return (
    <div className="fade-up" style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAE7E1", marginBottom: 24, overflow: "hidden", animationDelay: "0.1s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 20px 16px" }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0A0A0B" }}>Active Campaigns</div>
          <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>14 campaigns · 3 pending review</div>
        </div>
        <button className="btn-ghost" style={{ fontSize: 12, padding: "7px 14px" }}>View all →</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 0.8fr 1fr 1fr 1fr 0.8fr", padding: "10px 20px", background: "#FAF9F7", borderTop: "1px solid #F0EDE8", borderBottom: "1px solid #F0EDE8" }}>
        {["Campaign", "Creator(s)", "Status", "Spend", "ROAS", "Reach", "Ends"].map((h, i) => (
          <div key={i} style={{ fontSize: 11, fontWeight: 600, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.07em" }}>{h}</div>
        ))}
      </div>

      {campaigns.map((c, i) => (
        <CampaignRow key={i} campaign={c} />
      ))}
    </div>
  );
}
