import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import CampaignsTable from "./components/CampaignsTable";
import CreatorRoster from "./components/CreatorRoster";
import SpendBreakdown from "./components/SpendBreakdown";

const NAV = [
  { icon: "▦", label: "Overview" },
  { icon: "⚡", label: "Campaigns" },
  { icon: "◈", label: "Challenges" },
  { icon: "◎", label: "Offers" },
  { icon: "≡", label: "Tools", children: [
    { label: "Creator Sets" },
    { label: "Instruction Sets" },
    { label: "Payment Sets" },
  ]},
];

const STATS = [
  { label: "Total Spend", value: "$84,320", delta: "+12.4%", up: true },
  { label: "Active Campaigns", value: "14", delta: "+3", up: true },
  { label: "Creators Engaged", value: "138", delta: "+22", up: true },
  { label: "Avg. ROAS", value: "4.2×", delta: "-0.3×", up: false },
];

const CAMPAIGNS = [
  { name: "Summer Drop '25", creator: "Jordan Vu", status: "Live", spend: "$12,400", roas: "5.1×", reach: "2.3M", end: "Jun 30" },
  { name: "Back to School", creator: "Mia Chen + 4", status: "Live", spend: "$8,900", roas: "4.8×", reach: "1.1M", end: "Aug 15" },
  { name: "Pride Collection", creator: "Alex Rivera", status: "Review", spend: "$5,200", roas: "—", reach: "—", end: "Jun 12" },
  { name: "Q3 Brand Lift", creator: "Taylor Kim + 8", status: "Live", spend: "$21,000", roas: "3.9×", reach: "4.7M", end: "Sep 1" },
  { name: "Holiday Preview", creator: "Sam Park", status: "Draft", spend: "—", roas: "—", reach: "—", end: "Nov 28" },
];

const CREATORS = [
  { name: "Jordan Vu", handle: "@jordanvu", niche: "Fashion", followers: "1.2M", eng: "6.8%", rate: "$2,400", tier: "Top" },
  { name: "Mia Chen", handle: "@miachen", niche: "Lifestyle", followers: "890K", eng: "5.2%", rate: "$1,800", tier: "Top" },
  { name: "Alex Rivera", handle: "@alexrivera", niche: "Beauty", followers: "540K", eng: "8.1%", rate: "$1,200", tier: "Mid" },
  { name: "Taylor Kim", handle: "@taylork", niche: "Tech", followers: "320K", eng: "4.3%", rate: "$900", tier: "Mid" },
];

export default function PlugDashboard() {
  const [activeNav, setActiveNav] = useState("Overview");

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F5F3EF", fontFamily: "'Syne', sans-serif", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.12); border-radius: 99px; }
        .nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 8px; cursor: pointer; transition: all 0.15s; font-size: 13px; font-weight: 500; color: #888; width: 100%; }
        .nav-item:hover { background: rgba(0,0,0,0.04); color: #111; }
        .nav-item.active { background: #0A0A0B; color: #fff; }
        .stat-card { background: #fff; border-radius: 14px; padding: 22px 24px; border: 1px solid rgba(0,0,0,0.06); flex: 1; min-width: 0; transition: box-shadow 0.2s; }
        .stat-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.07); }
        .campaign-row { display: grid; grid-template-columns: 2fr 1.5fr 0.8fr 1fr 1fr 1fr 0.8fr; align-items: center; padding: 13px 20px; border-bottom: 1px solid #F0EDE8; font-size: 13px; transition: background 0.1s; cursor: pointer; }
        .campaign-row:hover { background: #FAF9F7; }
        .creator-card { background: #fff; border-radius: 14px; padding: 18px 20px; border: 1px solid rgba(0,0,0,0.06); transition: all 0.2s; cursor: pointer; }
        .creator-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.08); transform: translateY(-1px); }
        .badge { display: inline-flex; align-items: center; padding: 3px 9px; border-radius: 99px; font-size: 11px; font-weight: 600; letter-spacing: 0.02em; }
        .btn-primary { background: #0A0A0B; color: #fff; border: none; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Syne', sans-serif; transition: opacity 0.15s; }
        .btn-primary:hover { opacity: 0.85; }
        .btn-ghost { background: transparent; color: #888; border: 1px solid #E0DDD8; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'Syne', sans-serif; transition: all 0.15s; }
        .btn-ghost:hover { border-color: #bbb; color: #333; }
        .avatar { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.4s ease forwards; }
      `}</style>

      <Sidebar nav={NAV} activeNav={activeNav} onNavChange={setActiveNav} />

      <div style={{ flex: 1, overflow: "auto", padding: "32px 36px" }}>
        <Header
          title={<>Good morning, <em>Nike.</em></>}
          subtitle="Thursday, March 5 · Q1 sprint active"
        />

        <div className="fade-up" style={{ display: "flex", gap: 14, marginBottom: 28, animationDelay: "0.05s" }}>
          {STATS.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>

        <CampaignsTable campaigns={CAMPAIGNS} />

        <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, animationDelay: "0.15s" }}>
          <CreatorRoster creators={CREATORS} />
          <SpendBreakdown total="$84,320" budgetLeft="$15,680" />
        </div>
      </div>
    </div>
  );
}
