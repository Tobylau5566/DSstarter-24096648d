import type { Meta, StoryObj } from "@storybook/react";
import { SoftButton } from "../SoftButton/SoftButton";
import { SoftCard } from "../SoftCard/SoftCard";
import { Avatar } from "../Avatar/Avatar";
import { PillBadge } from "../PillBadge/PillBadge";
import { SoftProgress } from "../SoftProgress/SoftProgress";
import { TabPillGroup } from "../TabPill/TabPill";
import { BottomNav } from "../BottomNav/BottomNav";
import { IllustrationBlock } from "../IllustrationBlock/IllustrationBlock";

const meta = {
  title: "Soft/Phone Mockup",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Composite phone-screen mockup combining all Soft components. Demonstrates the full design system in context — inspired by the water-tracking and travel app reference images.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Icon primitives ── */
function HomeIcon({ active }: { active?: boolean }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12l9-9 9 9" /><path d="M5 10v10a1 1 0 001 1h3v-6h6v6h3a1 1 0 001-1V10" />
    </svg>
  );
}
function StatsIcon({ active }: { active?: boolean }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x={3} y={12} width={4} height={9} rx={1} /><rect x={10} y={6} width={4} height={15} rx={1} /><rect x={17} y={3} width={4} height={18} rx={1} />
    </svg>
  );
}
function ShopIcon({ active }: { active?: boolean }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 7v11a2 2 0 002 2h14a2 2 0 002-2V7l-3-5z" /><path d="M3 7h18" /><path d="M16 11a4 4 0 01-8 0" />
    </svg>
  );
}
function GiftIcon({ active }: { active?: boolean }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x={3} y={8} width={18} height={4} rx={1} /><path d="M12 8v13" /><path d="M19 12v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 010-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 010 5" />
    </svg>
  );
}
function ProfileIcon({ active }: { active?: boolean }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={12} cy={8} r={4} /><path d="M4 21v-1a6 6 0 0112 0v1" />
    </svg>
  );
}

/* ── Screen 1: Home (water tracking style) ── */
export const HomeScreen: Story = {
  render: () => (
    <div style={{
      width: 375, minHeight: 720, background: "#F0F7F4", borderRadius: 36, overflow: "hidden",
      display: "flex", flexDirection: "column", fontFamily: "system-ui, sans-serif", position: "relative",
      boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
    }}>
      {/* Header */}
      <div style={{ padding: "20px 24px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#2D5A4A" }}>🐟 Pond</span>
        <Avatar size="s" initials="U" variant="ring" />
      </div>

      {/* Progress circle area */}
      <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 140, height: 140, borderRadius: "50%", background: "#FFFFFF",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "3px solid #E8F0EC",
        }}>
          <span style={{ fontSize: 36, fontWeight: 300, color: "#5A7A6A" }}>0%</span>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#7A9E8E" }}>
          <span>🎯 Goal: 0 ml</span>
          <span>💧 Intake: 0 ml</span>
        </div>
      </div>

      {/* Illustration */}
      <div style={{ padding: "0 16px", flex: 1 }}>
        <IllustrationBlock scene="underwater" tone="sage" />
      </div>

      {/* Bottom Nav */}
      <BottomNav
        items={[
          { label: "Home", icon: <HomeIcon active />, active: true },
          { label: "Stats", icon: <StatsIcon /> },
          { label: "Pond", icon: <ShopIcon /> },
          { label: "Shop", icon: <GiftIcon />, badge: 2 },
          { label: "Me", icon: <ProfileIcon /> },
        ]}
      />
    </div>
  ),
};

/* ── Screen 2: Stats (chart style) ── */
export const StatsScreen: Story = {
  render: () => (
    <div style={{
      width: 375, minHeight: 720, background: "#F0F7F4", borderRadius: 36, overflow: "hidden",
      display: "flex", flexDirection: "column", fontFamily: "system-ui, sans-serif",
      boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
    }}>
      <div style={{ padding: "20px 24px 12px", textAlign: "center" }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#2D5A4A" }}>Drinking Record</span>
      </div>

      {/* Tab pills */}
      <div style={{ padding: "8px 24px", display: "flex", justifyContent: "center" }}>
        <TabPillGroup tabs={[
          { label: "Day", active: false },
          { label: "Week", active: true },
          { label: "Month", active: false },
        ]} />
      </div>

      {/* Chart card */}
      <div style={{ padding: "16px 24px" }}>
        <SoftCard variant="elevated">
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140, padding: "8px 0" }}>
            {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: "100%", height: h, background: "#A8D5C4", borderRadius: 6,
                  transition: "height 0.3s ease",
                }} />
                <span style={{ fontSize: 10, color: "#8BA898" }}>{i + 1}</span>
              </div>
            ))}
          </div>
        </SoftCard>
      </div>

      {/* Progress bars */}
      <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <SoftCard variant="default">
          <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "#2D5A4A" }}>Intake by Drink</h4>
          <SoftProgress value={72} tone="sage" label="Water" />
          <SoftProgress value={45} tone="peach" label="Tea" />
          <SoftProgress value={30} tone="blue" label="Milk" />
        </SoftCard>
      </div>

      <div style={{ flex: 1 }} />

      <BottomNav
        items={[
          { label: "Home", icon: <HomeIcon /> },
          { label: "Stats", icon: <StatsIcon active />, active: true },
          { label: "Pond", icon: <ShopIcon /> },
          { label: "Shop", icon: <GiftIcon /> },
          { label: "Me", icon: <ProfileIcon /> },
        ]}
      />
    </div>
  ),
};

/* ── Screen 3: Profile (travel app style) ── */
export const ProfileScreen: Story = {
  render: () => (
    <div style={{
      width: 375, minHeight: 720, background: "linear-gradient(180deg, #FDE8DA 0%, #FFF5EE 40%)", borderRadius: 36,
      overflow: "hidden", display: "flex", flexDirection: "column", fontFamily: "system-ui, sans-serif",
      boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
    }}>
      <div style={{ padding: "24px 24px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Avatar size="xl" initials="JD" variant="solid" />
        <span style={{ fontSize: 18, fontWeight: 700, color: "#5E4A3E" }}>Jane Doe</span>
        <span style={{ fontSize: 13, color: "#8B6F5E" }}>Water lover 🌊</span>
      </div>

      {/* Stats row */}
      <div style={{ padding: "0 24px", display: "flex", gap: 8, justifyContent: "center" }}>
        {[
          { val: "0", label: "Days" },
          { val: "0", label: "Avg ml" },
          { val: "0", label: "Avg times" },
        ].map((s) => (
          <div key={s.label} style={{
            flex: 1, background: "rgba(255,255,255,0.6)", borderRadius: 16, padding: "12px 8px",
            textAlign: "center", backdropFilter: "blur(8px)",
          }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#5E4A3E" }}>{s.val}</div>
            <div style={{ fontSize: 11, color: "#8B6F5E" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Menu cards */}
      <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
        <SoftCard variant="elevated">
          <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "#5E4A3E" }}>My Orders</h4>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
            {["Pay", "Ship", "Receive", "Review"].map((t) => (
              <div key={t} style={{ textAlign: "center", fontSize: 11, color: "#8B6F5E" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#FDE8DA", margin: "0 auto 4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 16 }}>📦</span>
                </div>
                {t}
              </div>
            ))}
          </div>
        </SoftCard>

        <SoftCard variant="default">
          {["Notification Settings", "Privacy Settings", "Widget Settings"].map((item) => (
            <div key={item} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F0E8E0" }}>
              <span style={{ fontSize: 13, color: "#5E4A3E" }}>{item}</span>
              <span style={{ color: "#C4A898", fontSize: 18 }}>›</span>
            </div>
          ))}
        </SoftCard>
      </div>

      <div style={{ flex: 1 }} />

      <BottomNav
        items={[
          { label: "Home", icon: <HomeIcon /> },
          { label: "Stats", icon: <StatsIcon /> },
          { label: "Pond", icon: <ShopIcon /> },
          { label: "Shop", icon: <GiftIcon /> },
          { label: "Me", icon: <ProfileIcon active />, active: true },
        ]}
      />
    </div>
  ),
};

/* ── Screen 4: Shop / Marketplace ── */
export const ShopScreen: Story = {
  render: () => (
    <div style={{
      width: 375, minHeight: 720, background: "#F0F7F4", borderRadius: 36, overflow: "hidden",
      display: "flex", flexDirection: "column", fontFamily: "system-ui, sans-serif",
      boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
    }}>
      {/* Banner */}
      <div style={{ padding: "16px 24px 0" }}>
        <IllustrationBlock scene="garden" tone="warm" />
      </div>

      {/* Category pills */}
      <div style={{ padding: "16px 24px 8px" }}>
        <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
          {["Thermos", "Glass", "Plastic", "Ceramic", "Sports"].map((c, i) => (
            <PillBadge key={c} tone={i === 0 ? "sage" : "neutral"}>{c}</PillBadge>
          ))}
        </div>
      </div>

      {/* Product cards */}
      <div style={{ padding: "8px 24px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <SoftCard variant="elevated">
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ width: 80, height: 80, borderRadius: 16, background: "#F0F5F2", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 32 }}>🍶</span>
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 600, color: "#2D5A4A" }}>Steel Thermos Bottle</h4>
              <p style={{ margin: "0 0 8px", fontSize: 12, color: "#7A9E8E" }}>High-value large capacity 304 stainless</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#E8967A" }}>¥35.8</span>
                <SoftButton size="s" shape="pill" variant="primary">Add</SoftButton>
              </div>
            </div>
          </div>
        </SoftCard>

        <SoftCard variant="elevated">
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ width: 80, height: 80, borderRadius: 16, background: "#FDF0EC", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 32 }}>🫙</span>
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 600, color: "#2D5A4A" }}>Ceramic Travel Cup</h4>
              <p style={{ margin: "0 0 8px", fontSize: 12, color: "#7A9E8E" }}>High-value large capacity 304 stainless</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#E8967A" }}>¥39.8</span>
                <SoftButton size="s" shape="pill" variant="accent">Add</SoftButton>
              </div>
            </div>
          </div>
        </SoftCard>
      </div>

      <BottomNav
        items={[
          { label: "Home", icon: <HomeIcon /> },
          { label: "Stats", icon: <StatsIcon /> },
          { label: "Pond", icon: <ShopIcon /> },
          { label: "Shop", icon: <GiftIcon active />, active: true },
          { label: "Me", icon: <ProfileIcon /> },
        ]}
      />
    </div>
  ),
};
