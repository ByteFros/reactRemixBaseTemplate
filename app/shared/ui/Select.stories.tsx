import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select";

const meta = {
  title: "UI/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "400px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const countries = [
  { key: "ar", label: "Argentina", value: "ar" },
  { key: "br", label: "Brazil", value: "br" },
  { key: "mx", label: "Mexico", value: "mx" },
  { key: "us", label: "United States", value: "us" },
  { key: "ca", label: "Canada", value: "ca" },
];

export const Default: Story = {
  args: {
    label: "Country",
    placeholder: "Select a country",
    options: countries,
  },
};

export const WithDefaultValue: Story = {
  args: {
    label: "Country",
    placeholder: "Select a country",
    options: countries,
    defaultValue: "us",
  },
};

export const Required: Story = {
  args: {
    label: "Country",
    placeholder: "Select a country",
    options: countries,
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: "Country",
    placeholder: "Select a country",
    options: countries,
    isInvalid: true,
    errorMessage: "Please select a country",
  },
};

export const Disabled: Story = {
  args: {
    label: "Country",
    placeholder: "Select a country",
    options: countries,
    disabled: true,
  },
};

export const WithDescription: Story = {
  args: {
    label: "Country",
    placeholder: "Select a country",
    options: countries,
    description: "Choose your country of residence",
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full">
      <Select size="sm" label="Small" options={countries} placeholder="Small select" />
      <Select size="md" label="Medium" options={countries} placeholder="Medium select" />
      <Select size="lg" label="Large" options={countries} placeholder="Large select" />
    </div>
  ),
};
