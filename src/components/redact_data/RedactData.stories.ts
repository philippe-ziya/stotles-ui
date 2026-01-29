import type { Meta, StoryObj } from "@storybook/react";

import RedactData from "./RedactData";

const meta: Meta<typeof RedactData> = {
  title: "Design System v4 / RedactCell",
  component: RedactData,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof RedactData>;

export const Default: Story = {
  args: {
    isRedacted: true,
  },
};
