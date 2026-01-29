import type { Meta, StoryObj } from "@storybook/react";

import QuickActionButton from "./QuickActionButton";

const meta: Meta<typeof QuickActionButton> = {
  title: "Design System v4 / Quick Action Button",
  component: QuickActionButton,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  tags: ["autodocs"],
} as Meta<typeof QuickActionButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    icon: "folderPlus",
    text: "New folder",
    onClick: () => console.log("Button clicked"),
  },
};
