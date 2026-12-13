import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { SoftButton } from "./SoftButton";

const meta = {
  title: "Soft/SoftButton",
  component: SoftButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Soft, minimal button with large border-radius and pastel tones. Inspired by serene aquatic and warm landscape UI aesthetics. Three shapes: pill (fully rounded), round (circular), soft (20px radius).",
      },
    },
  },
  args: {
    variant: "primary",
    size: "m",
    shape: "pill",
    hasIcon: false,
    children: "Button",
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "accent"] },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    shape: { control: "inline-radio", options: ["pill", "round", "soft"] },
    hasIcon: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof SoftButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Accent: Story = { args: { variant: "accent" } };

export const PillShape: Story = {
  args: { shape: "pill", children: "Pill Button" },
  name: "Shape: Pill",
};

export const RoundShape: Story = {
  args: { shape: "round", children: "+" },
  name: "Shape: Round",
};

export const SoftShape: Story = {
  args: { shape: "soft", children: "Soft Button" },
  name: "Shape: Soft (20px)",
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <SoftButton {...args} size="s">Small</SoftButton>
      <SoftButton {...args} size="m">Medium</SoftButton>
      <SoftButton {...args} size="l">Large</SoftButton>
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {(["primary", "secondary", "ghost", "accent"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <SoftButton {...args} variant={variant} shape="pill">Pill</SoftButton>
          <SoftButton {...args} variant={variant} shape="soft">Soft</SoftButton>
          <SoftButton {...args} variant={variant} shape="round">+</SoftButton>
        </div>
      ))}
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };
