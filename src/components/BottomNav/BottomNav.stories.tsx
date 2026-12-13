import type { Meta, StoryObj } from "@storybook/react";
import { BottomNav } from "./BottomNav";

const meta = {
  title: "Soft/BottomNav",
  component: BottomNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Bottom navigation bar with circular icon buttons. Active item gets a sage-green circle background. Includes optional badge counter. Inspired by the 5-icon bottom nav in both reference images.",
      },
    },
  },
  args: {
    items: [
      { label: "Home", icon: <HomeIcon />, active: true },
      { label: "Stats", icon: <StatsIcon /> },
      { label: "Shop", icon: <ShopIcon /> },
      { label: "Gift", icon: <GiftIcon />, badge: 3 },
      { label: "Profile", icon: <ProfileIcon /> },
    ],
  },
} satisfies Meta<typeof BottomNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithBadge: Story = {
  args: {
    items: [
      { label: "Home", icon: <HomeIcon />, active: true },
      { label: "Stats", icon: <StatsIcon /> },
      { label: "Shop", icon: <ShopIcon /> },
      { label: "Gift", icon: <GiftIcon />, badge: 5 },
      { label: "Profile", icon: <ProfileIcon /> },
    ],
  },
};

/* ── Simple SVG icon primitives ── */
function HomeIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12l9-9 9 9" />
      <path d="M5 10v10a1 1 0 001 1h3v-6h6v6h3a1 1 0 001-1V10" />
    </svg>
  );
}

function StatsIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x={3} y={12} width={4} height={9} rx={1} />
      <rect x={10} y={6} width={4} height={15} rx={1} />
      <rect x={17} y={3} width={4} height={18} rx={1} />
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 7v11a2 2 0 002 2h14a2 2 0 002-2V7l-3-5z" />
      <path d="M3 7h18" />
      <path d="M16 11a4 4 0 01-8 0" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x={3} y={8} width={18} height={4} rx={1} />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 010-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 010 5" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={12} cy={8} r={4} />
      <path d="M4 21v-1a6 6 0 0112 0v1" />
    </svg>
  );
}
