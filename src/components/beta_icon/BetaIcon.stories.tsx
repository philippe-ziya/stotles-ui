import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import BetaIcon from "./BetaIcon";

const meta: Meta<typeof BetaIcon> = {
  title: "Design System v4 / BetaIcon",
  component: BetaIcon,
  decorators: [
    (Story) => (
      <div style={{ display: "flex" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof BetaIcon>;

export const Default: Story = {
  args: {},
};

export const Framework: Story = {
  args: {
    BetaFeature: "frameworks",
  },
};

export const SpendData: Story = {
  args: {
    BetaFeature: "spendData",
  },
};
