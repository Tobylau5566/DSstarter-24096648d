import type { Meta, StoryObj } from "@storybook/react";
import { PillBadge } from "./PillBadge";

const meta = {
  title: "Soft/PillBadge",
  component: PillBadge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Fully rounded pill badge with soft pastel tones. Optional dot indicator for status. Six tones: sage, peach, blue, lavender, coral, neutral.",
      },
    },
  },
  args: {
    tone: "sage",
    dot: false,
    children: "Badge",
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["sage", "peach", "blue", "lavender", "coral", "neutral"] },
    dot: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof PillBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sage: Story = { args: { tone: "sage", children: "Sage" } };
export const Peach: Story = { args: { tone: "peach", children: "Peach" } };
export const Blue: Story = { args: { tone: "blue", children: "Blue" } };
export const Lavender: Story = { args: { tone: "lavender", children: "Lavender" } };
export const Coral: Story = { args: { tone: "coral", children: "Coral" } };
export const Neutral: Story = { args: { tone: "neutral", children: "Neutral" } };

export const WithDot: Story = {
  args: { dot: true, children: "Active" },
  name: "With Dot Indicator",
};

export const AllTones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {(["sage", "peach", "blue", "lavender", "coral", "neutral"] as const).map((tone) => (
        <PillBadge key={tone} tone={tone} dot>
          {tone.charAt(0).toUpperCase() + tone.slice(1)}
        </PillBadge>
      ))}
    </div>
  ),
};
