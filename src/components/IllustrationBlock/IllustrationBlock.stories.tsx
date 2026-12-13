import type { Meta, StoryObj } from "@storybook/react";
import { IllustrationBlock } from "./IllustrationBlock";

const meta = {
  title: "Soft/IllustrationBlock",
  component: IllustrationBlock,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Simple geometric SVG illustration scenes built from circles, triangles, rectangles, and organic curves. Five scenes (mountains, underwater, garden, sunset, abstract) with tone variants. All shapes are basic primitives — no complex paths.",
      },
    },
  },
  args: {
    scene: "mountains",
    tone: "sage",
  },
  argTypes: {
    scene: { control: "inline-radio", options: ["mountains", "underwater", "garden", "sunset", "abstract"] },
    tone: { control: "inline-radio", options: ["sage", "peach", "blue", "warm"] },
  },
} satisfies Meta<typeof IllustrationBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mountains: Story = { args: { scene: "mountains" } };
export const Underwater: Story = { args: { scene: "underwater" } };
export const Garden: Story = { args: { scene: "garden" } };
export const Sunset: Story = { args: { scene: "sunset" } };
export const Abstract: Story = { args: { scene: "abstract" } };

export const AllScenes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 600 }}>
      <IllustrationBlock scene="mountains" tone="sage" />
      <IllustrationBlock scene="mountains" tone="peach" />
      <IllustrationBlock scene="underwater" tone="sage" />
      <IllustrationBlock scene="underwater" tone="blue" />
      <IllustrationBlock scene="garden" tone="warm" />
      <IllustrationBlock scene="sunset" tone="peach" />
    </div>
  ),
};

export const InCard: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: 340, display: "flex", flexDirection: "column", gap: 12 }}>
      <IllustrationBlock scene="mountains" tone="peach" />
      <div style={{ padding: "0 4px" }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: "#2D5A4A" }}>Mountain Retreat</h3>
        <p style={{ margin: 0, fontSize: 13, color: "#7A9E8E" }}>A peaceful escape among the peaks</p>
      </div>
    </div>
  ),
  name: "Inside a Card Layout",
};
