import type { Meta, StoryObj } from "@storybook/react";
import { Radio } from "./Radio";

const meta = {
  title: "UI/Radio",
  component: Radio,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

const plans = [
  { value: "free", label: "Free", description: "For personal projects" },
  { value: "pro", label: "Pro", description: "For professional use" },
  { value: "enterprise", label: "Enterprise", description: "For large teams" },
];

export const Default: Story = {
  args: {
    label: "Select a plan",
    options: plans,
  },
};

export const WithDefaultValue: Story = {
  args: {
    label: "Select a plan",
    options: plans,
    defaultValue: "pro",
  },
};

export const Horizontal: Story = {
  args: {
    label: "Select a plan",
    options: plans,
    orientation: "horizontal",
  },
};

export const Disabled: Story = {
  args: {
    label: "Select a plan",
    options: plans,
    disabled: true,
  },
};
