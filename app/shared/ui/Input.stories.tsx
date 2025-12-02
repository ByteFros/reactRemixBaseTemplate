import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta = {
  title: "UI/Input",
  component: Input,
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
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
  },
};

export const WithValue: Story = {
  args: {
    label: "Email",
    value: "user@example.com",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    label: "Password",
    placeholder: "Enter your password",
  },
};

export const WithDescription: Story = {
  args: {
    label: "Username",
    placeholder: "Choose a username",
    description: "Your username must be at least 3 characters long",
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    isInvalid: true,
    errorMessage: "Please enter a valid email address",
  },
};

export const Required: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Email",
    value: "disabled@example.com",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    label: "Email",
    value: "readonly@example.com",
    readOnly: true,
  },
};

export const WithStartContent: Story = {
  args: {
    label: "Website",
    placeholder: "yoursite.com",
    startContent: <span className="text-gray-400">https://</span>,
  },
};

export const WithEndContent: Story = {
  args: {
    label: "Email",
    placeholder: "username",
    endContent: <span className="text-gray-400">@example.com</span>,
  },
};

export const Clearable: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search...",
    onClear: () => console.log("Cleared"),
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full">
      <Input variant="flat" label="Flat" placeholder="Flat variant" />
      <Input variant="bordered" label="Bordered" placeholder="Bordered variant" />
      <Input variant="faded" label="Faded" placeholder="Faded variant" />
      <Input variant="underlined" label="Underlined" placeholder="Underlined variant" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full">
      <Input size="sm" label="Small" placeholder="Small input" />
      <Input size="md" label="Medium" placeholder="Medium input" />
      <Input size="lg" label="Large" placeholder="Large input" />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full">
      <Input color="default" label="Default" placeholder="Default color" />
      <Input color="primary" label="Primary" placeholder="Primary color" />
      <Input color="secondary" label="Secondary" placeholder="Secondary color" />
      <Input color="success" label="Success" placeholder="Success color" />
      <Input color="warning" label="Warning" placeholder="Warning color" />
      <Input color="danger" label="Danger" placeholder="Danger color" />
    </div>
  ),
};
