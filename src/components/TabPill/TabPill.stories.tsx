import type { Meta, StoryObj } from "@storybook/react";
import { TabPill, TabPillGroup } from "./TabPill";

const meta = {
  title: "Soft/TabPill",
  component: TabPill,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Pill-shaped tab button inside a rounded group container. Active tab gets a sage-green fill with soft shadow. Inspired by the pill tab indicators in the travel app UI.",
      },
    },
  },
  args: {
    active: false,
    children: "Tab",
  },
  argTypes: {
    active: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof TabPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inactive: Story = { args: { active: false } };
export const Active: Story = { args: { active: true } };

export const TabGroup: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <TabPillGroup
      tabs={[
        { label: "All", active: true },
        { label: "Drinks", active: false },
        { label: "Food", active: false },
        { label: "Snacks", active: false },
      ]}
    />
  ),
};

export const TabGroupWeek: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <TabPillGroup
      tabs={[
        { label: "Day", active: false },
        { label: "Week", active: true },
        { label: "Month", active: false },
      ]}
    />
  ),
  name: "Tab Group: Time Range",
};
