/* Toby's Storybook — compositions inspired by an organic mobile-app style.
   Uses the existing Airbnb/Figma components (Button, Card, Badge, Tag,
   ProgressBar, IconButton, Icon, Text) arranged in rounded-card, grid,
   circular-progress, bottom-nav and list compositions. */
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Badge } from "../components/Badge";
import { Tag } from "../components/Tag";
import { ProgressBar } from "../components/ProgressBar";
import { IconButton } from "../components/IconButton";
import { Icon } from "../components/Icon";
import { Text } from "../components/Text";

/* ─── Inline SVG glyphs used as decorative / icon placeholders ─── */
const FishIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
    <path d="M2 12c3-4 7-6 10-6s5 2 7 4c1 1 2 1 3 0-1 3-3 5-6 6s-6 1-8 0-4-2-6-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="11" r="1" fill="currentColor" />
  </svg>
);
const PlantIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
    <path d="M12 22V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 12c-3-1-5-4-5-7 3 0 5 2 5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 14c3-1 5-4 5-7-3 0-5 2-5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const DropIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
    <path d="M12 3s-6 7-6 12a6 6 0 0012 0c0-5-6-12-6-12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const CupIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden>
    <rect x="5" y="6" width="10" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M15 9h2a2 2 0 010 4h-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 10v4M11 10v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
  </svg>
);
const BottleIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden>
    <path d="M9 4h6v3l2 4v9a2 2 0 01-2 2H9a2 2 0 01-2-2v-9l2-4V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 4h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const TeaIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden>
    <path d="M4 8h12v6a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M16 10h1a2 2 0 010 4h-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M7 4c0 1 1 2 1 3M10 3c0 1 1 2 1 4M13 4c0 1 1 2 1 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
  </svg>
);
const BeerIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden>
    <rect x="5" y="6" width="10" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <path d="M15 9h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M7 6V4M10 6V3M13 6V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
  </svg>
);
const HomeIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
    <path d="M3 12l9-9 9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
    <path d="M4 20V10M10 20V4M16 20v-6M22 20H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const ShopIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
    <path d="M3 7l2-4h14l2 4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M3 7v12a2 2 0 002 2h14a2 2 0 002-2V7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9 11a3 3 0 006 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const UserIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const FishPondIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
    <path d="M2 16c3-2 6-3 10-3s7 1 10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M2 12c3-2 6-3 10-3s7 1 10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M8 8c1-2 3-3 4-3s2 1 1 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
const ChevronRight = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden>
    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const WalletIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
    <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17" cy="14" r="1.5" fill="currentColor" />
  </svg>
);
const GiftIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
    <rect x="3" y="10" width="18" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 14h18" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 10v11" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 10c-2-2-4-3-4-1s2 2 4 1c2 1 4 1 4-1s-2-1-4 1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const StarIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
    <path d="M12 3l2.5 6.5L21 10l-5 4.5L17.5 21 12 17.5 6.5 21 8 14.5 3 10l6.5-.5L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

/* ─── Shared style tokens (organic / rounded feel, NOT color-mapped to Figma) ─── */
const S = {
  radius: 20,
  radiusSm: 14,
  radiusLg: 28,
  shadow: "0 2px 16px rgba(0,0,0,0.06)",
  shadowMd: "0 4px 24px rgba(0,0,0,0.08)",
  gap: 16,
  pad: 20,
};

/* ─── Storybook meta ─── */
const meta = {
  title: "Toby's Storybook",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Compositions of the existing Airbnb/Figma components arranged in an organic, rounded mobile-app style — inspired by a fish-pond water-tracker UI. Colors are illustrative only; the structure (rounded cards, grids, circular progress, bottom nav, lists) is the takeaway.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ═══════════════════════════════════════════════════════════════
   1. HOME SCREEN — circular progress + underwater scene card
   ═══════════════════════════════════════════════════════════════ */
export const HomeScreen: Story = {
  render: () => {
    const [pct] = useState(0);
    return (
      <div style={{ maxWidth: 380, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif" }}>
        {/* Status bar area */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 4px", marginBottom: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.5 }}>☰</span>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 2 }}>鱼塘</span>
          <span style={{ fontSize: 13, opacity: 0.5 }}>⚙</span>
        </div>

        {/* Circular progress card */}
        <Card style={{ borderRadius: S.radiusLg, padding: 32, textAlign: "center", boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
          <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto 16px" }}>
            <svg viewBox="0 0 160 160" width="160" height="160">
              <circle cx="80" cy="80" r="70" fill="none" stroke="#E8F0EE" strokeWidth="10" />
              <circle
                cx="80" cy="80" r="70" fill="none" stroke="#7FB5A8" strokeWidth="10"
                strokeDasharray={`${(pct / 100) * 440} 440`}
                strokeLinecap="round" transform="rotate(-90 80 80)"
                style={{ transition: "stroke-dasharray 0.6s ease" }}
              />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 36, fontWeight: 300, color: "#5A7A72" }}>{pct}%</span>
            </div>
          </div>
          <div style={{ fontSize: 13, color: "#7FB5A8", marginBottom: 2 }}>
            <span style={{ marginRight: 4 }}>✦</span>今日目标: 0 ml
          </div>
          <div style={{ fontSize: 13, color: "#C48B9F" }}>
            <span style={{ marginRight: 4 }}>✦</span>今日摄入: 0 ml
          </div>
        </Card>

        {/* Underwater scene card */}
        <Card style={{ borderRadius: S.radiusLg, overflow: "hidden", boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
          <div style={{ height: 200, background: "linear-gradient(180deg, #D6EAE4 0%, #B8D4CC 40%, #9CC4B8 100%)", position: "relative", overflow: "hidden" }}>
            {/* Wave top */}
            <svg viewBox="0 0 380 40" width="100%" style={{ position: "absolute", top: 0, left: 0 }}>
              <path d="M0 20 Q40 0 80 20 T160 20 T240 20 T320 20 T400 20 V40 H0Z" fill="#D6EAE4" opacity="0.6" />
            </svg>
            {/* Fish */}
            <div style={{ position: "absolute", top: 60, left: 80, color: "#5A7A72", opacity: 0.7 }}><FishIcon /></div>
            <div style={{ position: "absolute", top: 100, left: 200, color: "#7FB5A8", opacity: 0.5, transform: "scale(0.7)" }}><FishIcon /></div>
            <div style={{ position: "absolute", top: 130, left: 120, color: "#5A7A72", opacity: 0.4, transform: "scale(0.5)" }}><FishIcon /></div>
            {/* Plants */}
            <div style={{ position: "absolute", bottom: 0, left: 20, color: "#6BA89A", opacity: 0.6 }}><PlantIcon /></div>
            <div style={{ position: "absolute", bottom: 0, left: 60, color: "#7FB5A8", opacity: 0.5, transform: "scale(1.3)" }}><PlantIcon /></div>
            <div style={{ position: "absolute", bottom: 0, right: 40, color: "#6BA89A", opacity: 0.6 }}><PlantIcon /></div>
            <div style={{ position: "absolute", bottom: 0, right: 80, color: "#7FB5A8", opacity: 0.4, transform: "scale(0.8)" }}><PlantIcon /></div>
            {/* Drop button */}
            <div style={{ position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)", width: 44, height: 44, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", color: "#7FB5A8" }}>
              <DropIcon />
            </div>
          </div>
        </Card>

        {/* Bottom nav */}
        <BottomNav active="home" />
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════════════════════
   2. DRINK SELECTOR — grid of drink options + slider
   ═══════════════════════════════════════════════════════════════ */
export const DrinkSelector: Story = {
  render: () => {
    const drinks = [
      { icon: <DropIcon />, label: "水" },
      { icon: <BottleIcon />, label: "酸奶" },
      { icon: <BeerIcon />, label: "啤酒" },
      { icon: <BottleIcon />, label: "红酒" },
      { icon: <TeaIcon />, label: "茶" },
      { icon: <CupIcon />, label: "奶茶" },
      { icon: <BottleIcon />, label: "果汁" },
      { icon: <CupIcon />, label: "可乐" },
      { icon: <CupIcon />, label: "冰沙" },
      { icon: <BottleIcon />, label: "能量饮料" },
      { icon: <BottleIcon />, label: "葡萄酒" },
      { icon: <CupIcon />, label: "其他" },
    ];
    return (
      <div style={{ maxWidth: 380, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", padding: "8px 4px", marginBottom: 16 }}>
          <span style={{ fontSize: 18, marginRight: 12, cursor: "pointer" }}>←</span>
          <span style={{ fontSize: 16, fontWeight: 600, flex: 1, textAlign: "center", marginRight: 30 }}>选择饮料</span>
        </div>

        {/* Drink grid card */}
        <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {drinks.map((d, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  background: "#EDF5F2", display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#5A7A72", transition: "transform 0.15s ease",
                }}>
                  {d.icon}
                </div>
                <span style={{ fontSize: 11, color: "#7A9A92" }}>{d.label}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Slider card */}
        <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ flex: 1, height: 8, borderRadius: 4, background: "#E8F0EE", position: "relative" }}>
              <div style={{ position: "absolute", left: "45%", top: -6, width: 20, height: 20, borderRadius: "50%", background: "#7FB5A8", boxShadow: "0 1px 4px rgba(0,0,0,0.15)" }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#9AB0A8" }}>
            <span>0</span><span>500mL</span><span>1L</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid #D6E4DE", display: "flex", alignItems: "center", justifyContent: "center", color: "#7FB5A8", fontSize: 20 }}>+</div>
          </div>
        </Card>

        {/* Bottom decoration */}
        <div style={{ textAlign: "center", color: "#B8D4CC", fontSize: 24 }}>
          <PlantIcon />
        </div>
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════════════════════
   3. FISH POND — background collection + fish list
   ═══════════════════════════════════════════════════════════════ */
export const FishPond: Story = {
  render: () => (
    <div style={{ maxWidth: 380, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "8px 4px", marginBottom: 16 }}>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 2 }}>鱼塘</span>
      </div>

      {/* Background collection card */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 64, height: 64, borderRadius: "50%",
              background: i === 1 ? "#D6EAE4" : "#EDF5F2",
              border: i === 1 ? "2px solid #7FB5A8" : "2px solid transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#5A7A72", flexShrink: 0,
            }}>
              <PlantIcon />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginBottom: 4 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>海底庭院</span>
        </div>
        <div style={{ textAlign: "center", fontSize: 11, color: "#9AB0A8", marginBottom: 12 }}>
          在海底庭院自由地游来游去
        </div>
        <div style={{ textAlign: "center" }}>
          <Badge tone="success" style={{ fontSize: 11 }}>使用</Badge>
        </div>
      </Card>

      {/* Owned background */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#3D5A52", marginBottom: 12 }}>已拥有背景</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#EDF5F2", display: "flex", alignItems: "center", justifyContent: "center", color: "#7FB5A8" }}>
            <PlantIcon />
          </div>
          <span style={{ fontSize: 13, color: "#5A7A72", flex: 1 }}>荷塘</span>
          <Button size="s" variant="outline" style={{ borderRadius: 20, fontSize: 11, padding: "4px 14px" }}>使用</Button>
        </div>
        {/* Wave decoration */}
        <svg viewBox="0 0 340 20" width="100%" style={{ marginTop: 12, color: "#D6E4DE" }}>
          <path d="M0 10 Q40 0 80 10 T160 10 T240 10 T340 10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </Card>

      {/* Owned fish */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#3D5A52", marginBottom: 12 }}>已拥有鱼苗</div>
        {[
          { name: "天使鱼", count: 3 },
          { name: "河豚", count: 3 },
          { name: "章鱼", count: 3 },
        ].map((fish, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid #EDF5F2" : "none" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#EDF5F2", display: "flex", alignItems: "center", justifyContent: "center", color: "#7FB5A8" }}>
              <FishIcon />
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 13, color: "#3D5A52", fontWeight: 500 }}>{fish.name}</span>
              <span style={{ fontSize: 11, color: "#9AB0A8", marginLeft: 8 }}>拥有数量: {fish.count}</span>
            </div>
            <Button size="s" variant="outline" style={{ borderRadius: 20, fontSize: 11, padding: "4px 14px" }}>投放</Button>
          </div>
        ))}
      </Card>

      <BottomNav active="pond" />
    </div>
  ),
};

/* ═══════════════════════════════════════════════════════════════
   4. STATS — bar chart + drink breakdown
   ═══════════════════════════════════════════════════════════════ */
export const Stats: Story = {
  render: () => {
    const bars = [600, 1200, 1800, 2400, 1500, 900, 400];
    const maxVal = 2500;
    return (
      <div style={{ maxWidth: 380, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif" }}>
        {/* Header */}
        <div style={{ textAlign: "center", padding: "8px 4px", marginBottom: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: "#3D5A52" }}>喝水记录</span>
        </div>

        {/* Week tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 12 }}>
          {["日", "周", "月"].map((t, i) => (
            <span key={t} style={{ fontSize: 13, color: i === 1 ? "#3D5A52" : "#9AB0A8", fontWeight: i === 1 ? 600 : 400, borderBottom: i === 1 ? "2px solid #7FB5A8" : "2px solid transparent", paddingBottom: 4, cursor: "pointer" }}>{t}</span>
          ))}
        </div>

        {/* Date range */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16, fontSize: 12, color: "#7A9A92" }}>
          <span style={{ cursor: "pointer" }}>‹</span>
          <span>2022-09-18 ~ 2022-09-24</span>
          <span style={{ cursor: "pointer" }}>›</span>
        </div>

        {/* Chart card */}
        <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 160, paddingBottom: 24, position: "relative" }}>
            {/* Y axis labels */}
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", fontSize: 9, color: "#B0C4BE" }}>
              {[2500, 2000, 1500, 1000, 500, 0].map((v) => <span key={v}>{v}</span>)}
            </div>
            {/* Bars */}
            <div style={{ display: "flex", gap: 8, flex: 1, marginLeft: 32, alignItems: "flex-end", height: "100%" }}>
              {bars.map((v, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{
                    width: "100%", maxWidth: 28, height: `${(v / maxVal) * 120}px`,
                    background: "linear-gradient(180deg, #7FB5A8 0%, #B8D4CC 100%)",
                    borderRadius: "6px 6px 2px 2px",
                    position: "relative",
                  }}>
                    {/* Plant decoration on top of bar */}
                    <div style={{ position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)", color: "#7FB5A8", opacity: 0.6 }}>
                      <svg viewBox="0 0 12 12" width="12" height="12" fill="none"><path d="M6 12V6M6 6c-2-1-3-3-3-5 2 0 3 1 3 5z" stroke="currentColor" strokeWidth="1" /><path d="M6 7c2-1 3-3 3-5-2 0-3 1-3 5z" stroke="currentColor" strokeWidth="1" /></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* X axis */}
          <div style={{ display: "flex", gap: 8, marginLeft: 32 }}>
            {bars.map((_, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 10, color: "#B0C4BE" }}>{i + 1}</div>
            ))}
          </div>
        </Card>

        {/* Drink breakdown card */}
        <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#3D5A52", marginBottom: 12 }}>各饮品摄入量</div>
          <div style={{ display: "flex", gap: 16 }}>
            {/* Legend */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12, color: "#7A9A92" }}>
              {[
                { color: "#7FB5A8", label: "水" },
                { color: "#C48B9F", label: "茶水" },
                { color: "#E8C97A", label: "牛奶" },
                { color: "#9B8EC4", label: "葡萄酒" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color }} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            {/* Whale illustration placeholder */}
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 120 100" width="120" height="100" fill="none">
                <path d="M20 60c10-20 30-30 50-25s30 15 35 30c-5 5-15 8-25 5s-20-10-30-5-20 10-30 5z" fill="#D6EAE4" opacity="0.5" />
                <path d="M30 65c8-12 22-18 38-14s22 10 26 22c-4 4-12 6-20 4s-16-8-24-4-16 8-24 4z" fill="#B8D4CC" opacity="0.4" />
                <circle cx="72" cy="42" r="3" fill="#7FB5A8" opacity="0.5" />
              </svg>
            </div>
          </div>
        </Card>

        <BottomNav active="stats" />
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════════════════════
   5. SHOP — banner + category tabs + product list
   ═══════════════════════════════════════════════════════════════ */
export const Shop: Story = {
  render: () => (
    <div style={{ maxWidth: 380, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "8px 4px", marginBottom: 12 }}>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 1 }}>鱼塘</span>
        <div style={{ flex: 1, margin: "0 12px", height: 32, borderRadius: 16, background: "#EDF5F2", display: "flex", alignItems: "center", paddingLeft: 12, fontSize: 12, color: "#9AB0A8" }}>
          🔍 搜索商品...
        </div>
        <span style={{ fontSize: 14, color: "#9AB0A8" }}>⋯</span>
      </div>

      {/* Banner card */}
      <Card style={{ borderRadius: S.radiusLg, overflow: "hidden", boxShadow: S.shadow, background: "#fff", marginBottom: S.gap, position: "relative" }}>
        <div style={{ height: 120, background: "linear-gradient(135deg, #D6EAE4 0%, #B8D4CC 100%)", display: "flex", alignItems: "center", padding: "0 20px", position: "relative" }}>
          <div style={{ position: "absolute", right: 20, top: 10, color: "#7FB5A8", opacity: 0.3 }}>
            <PlantIcon />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#3D5A52", marginBottom: 4 }}>新品半价购</div>
            <div style={{ fontSize: 11, color: "#7A9A92", marginBottom: 10 }}>限时优惠 不容错过</div>
            <Button size="s" variant="primary" style={{ borderRadius: 20, fontSize: 11, padding: "5px 16px", background: "#7FB5A8", border: "none" }}>立即购买</Button>
          </div>
        </div>
      </Card>

      {/* Category icons */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
          {[
            { icon: <WalletIcon />, label: "我的卡券" },
            { icon: <GiftIcon />, label: "我的钱箱" },
            { icon: <StarIcon />, label: "我的会员" },
            { icon: <SettingsIcon />, label: "心愿单" },
            { icon: <DropIcon />, label: "" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "#EDF5F2", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A7A72" }}>
                {item.icon}
              </div>
              {item.label && <span style={{ fontSize: 10, color: "#7A9A92" }}>{item.label}</span>}
            </div>
          ))}
        </div>
      </Card>

      {/* Category tabs */}
      <div style={{ display: "flex", gap: 16, marginBottom: 12, paddingLeft: 4 }}>
        {["保温杯", "玻璃杯", "塑料杯", "吸管杯", "马克杯"].map((t, i) => (
          <span key={t} style={{ fontSize: 12, color: i === 0 ? "#3D5A52" : "#9AB0A8", fontWeight: i === 0 ? 600 : 400, cursor: "pointer", whiteSpace: "nowrap" }}>{t}</span>
        ))}
      </div>

      {/* Product list */}
      <div style={{ display: "flex", gap: 12, marginBottom: S.gap, overflowX: "auto", paddingBottom: 4 }}>
        {[
          { name: "简约不锈钢保温杯", sub: "高颜值大容量304不锈钢杯", price: "¥35.8", original: "¥71.6" },
          { name: "简约潮流大肚保温杯", sub: "高颜值大容量304不锈钢杯", price: "¥39.8", original: "¥79.6" },
        ].map((p, i) => (
          <Card key={i} style={{ borderRadius: S.radius, padding: 12, boxShadow: S.shadow, background: "#fff", minWidth: 160, flexShrink: 0 }}>
            <div style={{ height: 80, borderRadius: 12, background: "#EDF5F2", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#7FB5A8" }}>
              <BottleIcon />
            </div>
            <Badge tone="success" style={{ fontSize: 9, marginBottom: 4, borderRadius: 8 }}>鱼塘</Badge>
            <div style={{ fontSize: 12, fontWeight: 500, color: "#3D5A52", marginBottom: 2, lineHeight: 1.3 }}>{p.name}</div>
            <div style={{ fontSize: 10, color: "#9AB0A8", marginBottom: 8, lineHeight: 1.3 }}>{p.sub}</div>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#C48B9F" }}>{p.price}</span>
              <span style={{ fontSize: 10, color: "#B0C4BE", textDecoration: "line-through" }}>{p.original}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 16, marginBottom: 12, paddingLeft: 4 }}>
        {["综合", "销量", "新品", "价格"].map((t, i) => (
          <span key={t} style={{ fontSize: 12, color: i === 0 ? "#3D5A52" : "#9AB0A8", fontWeight: i === 0 ? 600 : 400, cursor: "pointer" }}>{t}{i === 3 ? " ▾" : ""}</span>
        ))}
      </div>

      <BottomNav active="shop" />
    </div>
  ),
};

/* ═══════════════════════════════════════════════════════════════
   6. PROFILE — avatar + stats + order list + settings
   ═══════════════════════════════════════════════════════════════ */
export const Profile: Story = {
  render: () => (
    <div style={{ maxWidth: 380, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif" }}>
      {/* Header */}
      <div style={{ textAlign: "center", padding: "16px 4px 8px" }}>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 1 }}>鱼塘</span>
      </div>

      {/* Avatar card */}
      <Card style={{ borderRadius: S.radiusLg, padding: 24, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap, textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #D6EAE4, #B8D4CC)", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A7A72", fontSize: 28 }}>
          🐟
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#3D5A52", marginBottom: 2 }}>爱喝水的我</div>
        <div style={{ fontSize: 11, color: "#9AB0A8" }}>(点击登录)</div>

        {/* Stats row */}
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 16, padding: "12px 0", background: "#EDF5F2", borderRadius: S.radiusSm }}>
          {[
            { val: "0", label: "喝水天数" },
            { val: "0", label: "平均喝水量" },
            { val: "0", label: "平均次数" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#3D5A52" }}>{s.val}</div>
              <div style={{ fontSize: 10, color: "#9AB0A8" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* My orders */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#3D5A52", marginBottom: 12 }}>我的订单</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 12 }}>
          {[
            { icon: <WalletIcon />, label: "待付款" },
            { icon: <GiftIcon />, label: "待发货" },
            { icon: <ShopIcon />, label: "待收货" },
            { icon: <StarIcon />, label: "退款/售后" },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer" }}>
              <div style={{ color: "#5A7A72" }}>{item.icon}</div>
              <span style={{ fontSize: 10, color: "#7A9A92" }}>{item.label}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {[
            { icon: <SettingsIcon />, label: "退款/发货" },
            { icon: <ChartIcon />, label: "评价待生效" },
            { icon: <WalletIcon />, label: "联系我们" },
            { icon: <StarIcon />, label: "待个评价" },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer" }}>
              <div style={{ color: "#5A7A72" }}>{item.icon}</div>
              <span style={{ fontSize: 10, color: "#7A9A92" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Settings list */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        {[
          { label: "常规设置", color: "#C48B9F" },
          { label: "提醒设置", color: "#7FB5A8" },
          { label: "桌面小组件设置", color: "#5A7A72" },
        ].map((item, i) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", padding: "12px 0", borderBottom: i < 2 ? "1px solid #EDF5F2" : "none", cursor: "pointer" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: item.color, marginRight: 10 }} />
            <span style={{ fontSize: 13, color: "#3D5A52", flex: 1 }}>{item.label}</span>
            <span style={{ color: "#B0C4BE" }}><ChevronRight /></span>
          </div>
        ))}
      </Card>

      {/* Version / legal */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        {[
          { label: "版本", right: "3.4.10" },
          { label: "服务协议" },
          { label: "隐私政策" },
        ].map((item, i) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderBottom: i < 2 ? "1px solid #EDF5F2" : "none", cursor: "pointer" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#9AB0A8", marginRight: 10 }} />
            <span style={{ fontSize: 13, color: "#3D5A52", flex: 1 }}>{item.label}</span>
            {item.right && <span style={{ fontSize: 12, color: "#B0C4BE", marginRight: 4 }}>{item.right}</span>}
            <span style={{ color: "#B0C4BE" }}><ChevronRight /></span>
          </div>
        ))}
      </Card>

      <BottomNav active="profile" />
    </div>
  ),
};

/* ═══════════════════════════════════════════════════════════════
   7. COMPONENT SHOWCASE — all Airbnb components in organic style
   ═══════════════════════════════════════════════════════════════ */
export const ComponentShowcase: Story = {
  render: () => (
    <div style={{ maxWidth: 600, margin: "0 auto", fontFamily: "'Inter',system-ui,sans-serif", padding: 24 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#3D5A52", marginBottom: 8, textAlign: "center" }}>Toby's Component Showcase</h2>
      <p style={{ fontSize: 13, color: "#9AB0A8", textAlign: "center", marginBottom: 32 }}>Airbnb/Figma components composed in an organic, rounded style</p>

      {/* Buttons */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>Buttons</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <Button variant="primary" size="l" style={{ borderRadius: 24 }}>Primary Large</Button>
          <Button variant="primary" size="m" style={{ borderRadius: 20 }}>Primary</Button>
          <Button variant="primary" size="s" style={{ borderRadius: 16 }}>Primary S</Button>
          <Button variant="secondary" size="m" style={{ borderRadius: 20 }}>Secondary</Button>
          <Button variant="outline" size="m" style={{ borderRadius: 20 }}>Outline</Button>
          <Button variant="tertiary" size="m" style={{ borderRadius: 20 }}>Tertiary</Button>
        </div>
      </Card>

      {/* Badges & Tags */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>Badges & Tags</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          <Badge tone="neutral">Neutral</Badge>
          <Badge tone="info">Info</Badge>
          <Badge tone="success">Success</Badge>
          <Badge tone="warning">Warning</Badge>
          <Badge tone="danger">Danger</Badge>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <Tag tone="neutral">Water</Tag>
          <Tag tone="info">Tea</Tag>
          <Tag tone="success">Milk</Tag>
          <Tag tone="warning" dismissible>Wine</Tag>
          <Tag tone="danger" dismissible>Soda</Tag>
        </div>
      </Card>

      {/* Progress */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>Progress</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <ProgressBar label="Daily goal" value={65} max={100} size="md" />
          <ProgressBar label="Weekly average" value={40} max={100} size="sm" status="finished" />
          <ProgressBar label="Streak" value={80} max={100} size="md" status="error" />
        </div>
      </Card>

      {/* Icon Buttons */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>Icon Buttons</h3>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <IconButton variant="primary" size="md" label="Add" icon={<Icon name="add" size="md" />} style={{ borderRadius: 12 }} />
          <IconButton variant="secondary" size="md" label="Search" icon={<Icon name="search" size="md" />} style={{ borderRadius: 12 }} />
          <IconButton variant="ghost" size="md" label="Close" icon={<Icon name="close" size="md" />} style={{ borderRadius: 12 }} />
          <IconButton variant="danger" size="md" label="Close danger" icon={<Icon name="close" size="md" />} style={{ borderRadius: 12 }} />
        </div>
      </Card>

      {/* Cards composition */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff", marginBottom: S.gap }}>
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>Card Composition</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            { icon: <DropIcon />, title: "Water", count: "8 glasses" },
            { icon: <TeaIcon />, title: "Tea", count: "3 cups" },
            { icon: <CupIcon />, title: "Coffee", count: "2 cups" },
          ].map((item) => (
            <div key={item.title} style={{ borderRadius: S.radiusSm, padding: 16, background: "#EDF5F2", textAlign: "center" }}>
              <div style={{ color: "#5A7A72", marginBottom: 8, display: "flex", justifyContent: "center" }}>{item.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#3D5A52", marginBottom: 2 }}>{item.title}</div>
              <div style={{ fontSize: 11, color: "#9AB0A8" }}>{item.count}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Text variants */}
      <Card style={{ borderRadius: S.radiusLg, padding: S.pad, boxShadow: S.shadow, background: "#fff" }}>
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, color: "#3D5A52" }}>Text Variants</h3>
        <Text variant="title" as="h4">Title — 鱼塘 Water Tracker</Text>
        <Text variant="body" as="p">Body — Track your daily water intake with a beautiful aquarium theme.</Text>
        <Text variant="body-sm" as="p" tone="secondary">Body small — Stay hydrated, stay healthy. 🐟</Text>
      </Card>
    </div>
  ),
};

/* ─── Bottom navigation (reusable across screens) ─── */
function BottomNav({ active }: { active: "home" | "stats" | "pond" | "shop" | "profile" }) {
  const tabs = [
    { id: "home" as const, icon: <HomeIcon />, label: "首页" },
    { id: "stats" as const, icon: <ChartIcon />, label: "统计" },
    { id: "pond" as const, icon: <FishPondIcon />, label: "鱼塘" },
    { id: "shop" as const, icon: <ShopIcon />, label: "商城" },
    { id: "profile" as const, icon: <UserIcon />, label: "我的" },
  ];
  return (
    <div style={{
      position: "sticky", bottom: 0,
      display: "flex", justifyContent: "space-around", alignItems: "center",
      padding: "10px 0 14px",
      background: "#fff",
      borderRadius: "24px 24px 0 0",
      boxShadow: "0 -2px 16px rgba(0,0,0,0.04)",
      marginTop: 8,
    }}>
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <div key={tab.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer" }}>
            <div style={{ color: isActive ? "#5A7A72" : "#B0C4BE", transition: "color 0.2s" }}>{tab.icon}</div>
            <span style={{ fontSize: 10, color: isActive ? "#3D5A52" : "#B0C4BE", fontWeight: isActive ? 600 : 400 }}>{tab.label}</span>
          </div>
        );
      })}
    </div>
  );
}
