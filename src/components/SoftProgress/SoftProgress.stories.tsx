import type { Meta, StoryObj } from "@storybook/react";
import { SoftProgress } from "./SoftProgress";

const meta = {
  title: "Soft/SoftProgress",
  component: SoftProgress,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Rounded progress bar with soft fill colors. Shows label and percentage. Four tones: sage, peach, blue, coral.",
      },
    },
  },
  args: {
    value: 65,
    tone: "sage",
    label: "Daily Goal",
    showLabel: true,
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    tone: { control: "inline-radio", options: ["sage", "peach", "blue", "coral"] },
    label: { control: "text" },
    showLabel: { control: "boolean" },
  },
} satisfies Meta<typeof SoftProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sage: Story = { args: { tone: "sage" } };
export const Peach: Story = { args: { tone: "peach" } };
export const Blue: Story = { args: { tone: "blue" } };
export const Coral: Story = { args: { tone: "coral" } };

export const AllTones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 320 }}>
      <SoftProgress value={80} tone="sage" label="Water Intake" />
      <SoftProgress value={55} tone="peach" label="Steps" />
      <SoftProgress value={40} tone="blue" label="Sleep" />
      <SoftProgress value={90} tone="coral" label="Exercise" />
    </div>
  ),
};

export const NoLabel: Story = {
  args: { value: 72, showLabel: false },
  name: "Without Label",
};
