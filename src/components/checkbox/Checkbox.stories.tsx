import type { Meta, StoryObj } from "@storybook/react";

import Checkbox from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Design System v4 / Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    checked: {
      control: { type: "boolean" },
    },
    disabled: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    checked: undefined,
    disabled: false,
  },
};

export const disabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
  },
};
