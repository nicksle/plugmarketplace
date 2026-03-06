import { useState } from "react";

export function Logo() {
  return (
    <div style={{ paddingLeft: 12, marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 28, height: 28, background: "#E8FF47", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800 }}>P</div>
        <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em", color: "#0A0A0B" }}>The Plug</span>
      </div>
      <div style={{ fontSize: 10, color: "#aaa", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 2, paddingLeft: 36 }}>Marketplace</div>
    </div>
  );
}

export function NavItem({ icon, label, active, onClick }) {
  return (
    <button
      className={`nav-item${active ? " active" : ""}`}
      onClick={onClick}
      style={{ background: active ? "#0A0A0B" : undefined }}
    >
      <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{icon}</span>
      {label}
    </button>
  );
}

export function BrandProfile({ initials, name, plan }) {
  return (
    <div style={{ borderTop: "1px solid #EAE7E1", paddingTop: 16, display: "flex", alignItems: "center", gap: 10 }}>
      <div className="avatar" style={{ background: "#E8FF47", color: "#0A0A0B" }}>{initials}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
        <div style={{ fontSize: 11, color: "#aaa" }}>{plan}</div>
      </div>
    </div>
  );
}

export default function Sidebar({ nav, activeNav, onNavChange }) {
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <div style={{ width: 220, background: "#fff", borderRight: "1px solid #EAE7E1", display: "flex", flexDirection: "column", padding: "24px 16px", flexShrink: 0 }}>
      <Logo />
      <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
        {nav.map((n) =>
          n.children ? (
            <div key={n.label}>
              <button
                className={`nav-item`}
                onClick={() => setToolsOpen(!toolsOpen)}
                style={{ justifyContent: "space-between" }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{n.icon}</span>
                  {n.label}
                </span>
                <span style={{ fontSize: 10, transition: "transform 0.15s", transform: toolsOpen ? "rotate(90deg)" : "rotate(0deg)" }}>▶</span>
              </button>
              {toolsOpen && (
                <div style={{ display: "flex", flexDirection: "column", gap: 1, marginTop: 1 }}>
                  {n.children.map((child) => (
                    <button
                      key={child.label}
                      className={`nav-item${activeNav === child.label ? " active" : ""}`}
                      onClick={() => onNavChange(child.label)}
                      style={{
                        background: activeNav === child.label ? "#0A0A0B" : undefined,
                        paddingLeft: 40,
                        fontSize: 12,
                      }}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <NavItem key={n.label} icon={n.icon} label={n.label} active={activeNav === n.label} onClick={() => onNavChange(n.label)} />
          )
        )}
      </div>
      <BrandProfile initials="NK" name="Nike Brand" plan="Pro Plan" />
    </div>
  );
}
