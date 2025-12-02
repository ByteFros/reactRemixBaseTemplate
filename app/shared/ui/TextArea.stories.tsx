import type { Meta, StoryObj } from "@storybook/react";
import { TextArea } from "./TextArea";

const meta = {
  title: "UI/TextArea",
  component: TextArea,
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
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Description",
    placeholder: "Enter your description",
  },
};

export const WithValue: Story = {
  args: {
    label: "Description",
    value: "This is a sample description text.",
  },
};

export const WithDescription: Story = {
  args: {
    label: "Bio",
    placeholder: "Tell us about yourself",
    description: "Maximum 500 characters",
    maxLength: 500,
  },
};

export const WithError: Story = {
  args: {
    label: "Description",
    placeholder: "Enter your description",
    isInvalid: true,
    errorMessage: "Description is required",
  },
};

export const Disabled: Story = {
  args: {
    label: "Description",
    value: "This textarea is disabled",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    label: "Description",
    value: "This textarea is read-only",
    readOnly: true,
  },
};
