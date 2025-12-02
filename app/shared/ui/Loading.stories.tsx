import type { Meta, StoryObj } from "@storybook/react";
import { Loading } from "./Loading";

const meta = {
  title: "UI/Loading",
  component: Loading,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Loading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithLabel: Story = {
  args: {
    label: "Loading...",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    label: "Small",
  },
};

export const Medium: Story = {
  args: {
    size: "md",
    label: "Medium",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    label: "Large",
  },
};

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 items-center">
      <Loading color="default" label="Default" />
      <Loading color="primary" label="Primary" />
      <Loading color="secondary" label="Secondary" />
      <Loading color="success" label="Success" />
      <Loading color="warning" label="Warning" />
      <Loading color="danger" label="Danger" />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex gap-8 items-center">
      <Loading size="sm" label="Small" />
      <Loading size="md" label="Medium" />
      <Loading size="lg" label="Large" />
    </div>
  ),
};
