import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "bordered", "light", "flat", "faded", "shadow", "ghost"],
    },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "warning", "danger"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "solid",
    color: "primary",
    children: "Primary Button",
  },
};

export const Secondary: Story = {
  args: {
    variant: "solid",
    color: "secondary",
    children: "Secondary Button",
  },
};

export const Success: Story = {
  args: {
    variant: "solid",
    color: "success",
    children: "Success Button",
  },
};

export const Danger: Story = {
  args: {
    variant: "solid",
    color: "danger",
    children: "Danger Button",
  },
};

export const Bordered: Story = {
  args: {
    variant: "bordered",
    color: "primary",
    children: "Bordered Button",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    color: "primary",
    children: "Ghost Button",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    children: "Small Button",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    children: "Large Button",
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
    children: "Loading...",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled Button",
  },
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: "Full Width Button",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "300px" }}>
        <Story />
      </div>
    ),
  ],
};

export const WithIcons: Story = {
  args: {
    children: "Button with Icons",
    startContent: <span>🚀</span>,
    endContent: <span>✨</span>,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button variant="solid" color="primary">
        Solid
      </Button>
      <Button variant="bordered" color="primary">
        Bordered
      </Button>
      <Button variant="light" color="primary">
        Light
      </Button>
      <Button variant="flat" color="primary">
        Flat
      </Button>
      <Button variant="faded" color="primary">
        Faded
      </Button>
      <Button variant="shadow" color="primary">
        Shadow
      </Button>
      <Button variant="ghost" color="primary">
        Ghost
      </Button>
    </div>
  ),
};

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button color="default">Default</Button>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="danger">Danger</Button>
    </div>
  ),
};
