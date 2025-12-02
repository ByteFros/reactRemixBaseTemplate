import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "./Button";

const meta = {
  title: "UI/Card",
  component: Card,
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
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Card Title",
    description: "This is a card description with some text.",
  },
};

export const WithSubtitle: Story = {
  args: {
    title: "Card Title",
    subtitle: "Card Subtitle",
    description: "This is a card with a subtitle.",
  },
};

export const WithChildren: Story = {
  args: {
    title: "Interactive Card",
    children: (
      <div className="space-y-3">
        <p className="text-gray-600">Custom content inside the card body.</p>
        <div className="flex gap-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Tag 1</span>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Tag 2</span>
        </div>
      </div>
    ),
  },
};

export const WithFooter: Story = {
  args: {
    title: "Card with Footer",
    description: "This card has a footer with action buttons.",
    footer: (
      <div className="flex gap-2">
        <Button size="sm" variant="light">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </div>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    title: "Hoverable Card",
    description: "Hover over this card to see the effect.",
    isHoverable: true,
  },
};

export const Pressable: Story = {
  args: {
    title: "Pressable Card",
    description: "Click this card to see the press effect.",
    isPressable: true,
  },
};

export const WithShadow: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full">
      <Card title="No Shadow" shadow="none" description="Card without shadow" />
      <Card title="Small Shadow" shadow="sm" description="Card with small shadow" />
      <Card title="Medium Shadow" shadow="md" description="Card with medium shadow" />
      <Card title="Large Shadow" shadow="lg" description="Card with large shadow" />
    </div>
  ),
};

export const CompleteExample: Story = {
  args: {
    title: "Complete Card",
    subtitle: "With all features",
    isHoverable: true,
    shadow: "md",
    children: (
      <div className="space-y-3">
        <p className="text-gray-600">
          This card demonstrates all available features including title, subtitle, custom content,
          and footer actions.
        </p>
        <div className="flex gap-2">
          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Featured</span>
          <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">New</span>
        </div>
      </div>
    ),
    footer: (
      <div className="flex justify-between w-full">
        <Button size="sm" variant="light">
          Learn More
        </Button>
        <Button size="sm" color="primary">
          Get Started
        </Button>
      </div>
    ),
  },
};
