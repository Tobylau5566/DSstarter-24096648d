import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";

const meta = {
  title: "Soft/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Circular avatar with soft pastel backgrounds auto-derived from initials. Three variants: plain (no decoration), ring (soft outer ring), solid (deeper shadow).",
      },
    },
  },
  args: {
    size: "m",
    variant: "plain",
    initials: "AB",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["xs", "s", "m", "l", "xl"] },
    variant: { control: "inline-radio", options: ["plain", "ring", "solid"] },
    initials: { control: "text" },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = { args: { variant: "plain" } };
export const Ring: Story = { args: { variant: "ring" } };
export const Solid: Story = { args: { variant: "solid" } };

export const AllSizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Avatar {...args} size="xs" initials="XS" />
      <Avatar {...args} size="s" initials="SM" />
      <Avatar {...args} size="m" initials="MD" />
      <Avatar {...args} size="l" initials="LG" />
      <Avatar {...args} size="xl" initials="XL" />
    </div>
  ),
};

export const Group: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar size="m" initials="AL" variant="ring" />
      <Avatar size="m" initials="BO" variant="ring" />
      <Avatar size="m" initials="CA" variant="ring" />
      <Avatar size="m" initials="DI" variant="ring" />
      <Avatar size="m" initials="+3" variant="solid" />
    </div>
  ),
};
