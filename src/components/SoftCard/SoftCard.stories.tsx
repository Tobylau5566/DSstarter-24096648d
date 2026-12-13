import type { Meta, StoryObj } from "@storybook/react";
import { SoftCard } from "./SoftCard";

const meta = {
  title: "Soft/SoftCard",
  component: SoftCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Soft-surfaced card with large 24px border-radius and minimal shadow. Four variants: default (cream), elevated (white + shadow), outlined (border only), glass (translucent blur).",
      },
    },
  },
  args: {
    variant: "default",
    children: (
      <div>
        <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 600, color: "#2D5A4A" }}>Card Title</h3>
        <p style={{ margin: 0, fontSize: 14, color: "#5A7A6A", lineHeight: 1.6 }}>
          A soft, minimal card with generous whitespace and subtle depth.
        </p>
      </div>
    ),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "elevated", "outlined", "glass"] },
  },
} satisfies Meta<typeof SoftCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { variant: "default" } };
export const Elevated: Story = { args: { variant: "elevated" } };
export const Outlined: Story = { args: { variant: "outlined" } };
export const Glass: Story = {
  args: { variant: "glass" },
  parameters: {
    backgrounds: { default: "glass-bg" },
  },
  decorators: [
    (Story) => (
      <div style={{ background: "linear-gradient(135deg, #A8D5C4 0%, #F0C4B8 100%)", padding: 32, borderRadius: 24 }}>
        <Story />
      </div>
    ),
  ],
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 500 }}>
      {(["default", "elevated", "outlined", "glass"] as const).map((variant) => (
        <SoftCard key={variant} variant={variant}>
          <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600, color: "#2D5A4A" }}>
            {variant.charAt(0).toUpperCase() + variant.slice(1)}
          </h3>
          <p style={{ margin: 0, fontSize: 13, color: "#5A7A6A" }}>Soft card surface</p>
        </SoftCard>
      ))}
    </div>
  ),
};
