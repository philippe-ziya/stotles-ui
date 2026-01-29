import type { Meta, StoryObj } from "@storybook/react";

import DisplayDate from "./DisplayDate";

const meta: Meta<typeof DisplayDate> = {
  title: "Design System v4 / DisplayDate",
  component: DisplayDate,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof DisplayDate>;

export const Default: Story = {
  args: {
    value: new Date(),
  },
};
