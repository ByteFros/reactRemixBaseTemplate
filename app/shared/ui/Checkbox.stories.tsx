import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Accept terms and conditions",
  },
};

export const Checked: Story = {
  args: {
    children: "Checked by default",
    defaultSelected: true,
  },
};

export const Disabled: Story = {
  args: {
    children: "Disabled checkbox",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    children: "Disabled and checked",
    disabled: true,
    defaultSelected: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox size="sm">Small checkbox</Checkbox>
      <Checkbox size="md">Medium checkbox</Checkbox>
      <Checkbox size="lg">Large checkbox</Checkbox>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox color="default" defaultSelected>
        Default
      </Checkbox>
      <Checkbox color="primary" defaultSelected>
        Primary
      </Checkbox>
      <Checkbox color="secondary" defaultSelected>
        Secondary
      </Checkbox>
      <Checkbox color="success" defaultSelected>
        Success
      </Checkbox>
      <Checkbox color="warning" defaultSelected>
        Warning
      </Checkbox>
      <Checkbox color="danger" defaultSelected>
        Danger
      </Checkbox>
    </div>
  ),
};
