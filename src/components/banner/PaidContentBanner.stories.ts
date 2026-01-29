import type { Meta, StoryObj } from "@storybook/react";

import PaidContentBanner from "./PaidContentBanner";

const meta: Meta<typeof PaidContentBanner> = {
  title: "Design System v4 / PaidContentBanner",
  component: PaidContentBanner,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof PaidContentBanner>;

export const Default: Story = {
  args: {
    paidPlanType: "basic",
    description: "Example banner content",
  },
};
