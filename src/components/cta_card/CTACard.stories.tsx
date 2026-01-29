import type { Meta, StoryObj } from "@storybook/react";

import CTACard from "./CTACard";

const meta: Meta<typeof CTACard> = {
  title: "Design System v4 / CTACard",
  component: CTACard,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    onButtonClick: { action: "clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof CTACard>;

export const Vertical: Story = {
  args: {
    title: "Historical buyer activity and relationships",
    description:
      "Learn more about this buyer to inform your qualification and approach to this deal.",
    buttonText: "Create report",
    imageSrc: "https://placehold.co/200x120/6366F1/FFFFFF?text=Chart",
    imageStyles: { objectFit: "contain", objectPosition: "center" },
    altText: "Bar chart illustration",
    onButtonClick: () => console.log("Vertical card clicked"),
  },
};

export const Horizontal: Story = {
  args: {
    title: "Bid / No-bid report",
    description:
      "Understand the bid requirements to qualify this bid smarter, faster, and with confidence.",
    buttonText: "Create report",
    imageSrc: "https://placehold.co/150x150/10B981/FFFFFF?text=Report",
    imageStyles: { objectFit: "contain", objectPosition: "center" },
    altText: "Report illustration",
    horizontal: true,
    height: 250,
    onButtonClick: () => console.log("Horizontal card clicked"),
  },
  decorators: [
    (Story) => (
      <div style={{ width: "500px" }}>
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: {
    title: "Premium Feature",
    description: "This feature requires a premium subscription to access.",
    buttonText: "Upgrade",
    imageSrc: "https://placehold.co/200x120/6B7280/FFFFFF?text=Locked",
    imageStyles: { objectFit: "contain", objectPosition: "center" },
    altText: "Locked feature illustration",
    disabled: true,
    height: 300,
    onButtonClick: () => console.log("Disabled clicked"),
  },
};
