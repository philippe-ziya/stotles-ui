import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Drawer, { DrawerProps } from "./Drawer";

const meta: Meta<typeof Drawer> = {
  title: "Design System v4 / Drawer",
  component: Drawer,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    open: {
      control: { disable: true, type: "boolean" },
    },
    padding: {
      control: { type: "number" },
    },
    width: {
      control: { type: "number" },
    },
  },
  args: {
    open: true,
    padding: undefined,
    width: 400,
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

const Wrapper = ({ open: isOpen = false, ...args }: DrawerProps) => {
  const [open, setOpen] = useState(isOpen);
  return (
    <div onClick={(e) => e.stopPropagation()}>
      <button type="button" onClick={() => setOpen(true)} autoFocus>
        Open Drawer
      </button>
      <Drawer {...args} open={open} onOpenChange={setOpen}>
        {args.children}
      </Drawer>
    </div>
  );
};

export const Default: Story = {
  render: Wrapper,
  args: {
    open: true,
    children: (
      <div>
        {/* For context, having a margin at the top forces a scrollbar to appear due to margin collapse */}
        <h1 style={{ marginTop: 0 }}>Drawer</h1>
        <p>This is a drawer</p>
        <p>
          This is a long line long line long line long line long line long line long line long line
          long line long line
        </p>
      </div>
    ),
  },
};

export const BasicText: Story = {
  render: Wrapper,
  args: {
    open: true,
    children: "This is a drawer",
  },
};
