import type { Meta, StoryObj } from "@storybook/react";

import Divider from "./Divider";

const meta: Meta<typeof Divider> = {
  title: "Design System v4 / Divider",
  component: Divider,
  parameters: {
    // layout: "centered",
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    margin: {
      control: { type: "text" },
    },
    type: {
      control: { type: "select", options: ["horizontal"] },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  args: {
    margin: "8px 0",
    type: "horizontal",
  },
};
