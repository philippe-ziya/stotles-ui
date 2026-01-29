import type { Meta, StoryObj } from "@storybook/react";

import NewFeatureTag from "./NewFeatureTag";

const meta: Meta<typeof NewFeatureTag> = {
  title: "Design System v4 / NewFeatureTag",
  component: NewFeatureTag,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof NewFeatureTag>;

export const Default: Story = {
  args: {
    NewFeature: "bids",
  },
};
