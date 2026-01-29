import type { Meta, StoryObj } from "@storybook/react";

import Badge from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Design System v4 / Badge",
  component: Badge,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: 4,
  },
};

export const Secondary: Story = {
  args: {
    children: 4,
    badgeType: "secondary",
  },
};
