import type { Meta, StoryObj } from "@storybook/react";

import HoverAction from "./HoverAction";

const meta: Meta<typeof HoverAction> = {
  title: "Design System v4 / HoverAction",
  component: HoverAction,
  tags: ["autodocs"],
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;

type Story = StoryObj<typeof HoverAction>;

export const primary: Story = {
  args: {
    link: "#",
    label: "Sample text link",
    icon: "wallet02",
    secondaryIcon: "minus",
    primaryIcon: "plus",
    onSecondaryClick: () => {
      alert("Secondary action clicked");
    },
    onPrimaryClick: () => {
      alert("Primary action clicked");
    },
  },
};
