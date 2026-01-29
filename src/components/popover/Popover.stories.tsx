import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Button from "../button/Button";
import Popover from "./Popover";

const meta: Meta<typeof Popover> = {
  title: "Design System v4 / Popover",
  component: Popover,
  parameters: {
    backgrounds: { default: "light" },
    layout: "centered",
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    open: {
      control: { type: "boolean" },
    },
    side: {
      control: { type: "inline-radio" },
      options: ["top", "right", "bottom", "left", undefined],
    },
    sideOffset: {
      control: {
        type: "number",
      },
    },
    align: {
      control: { type: "inline-radio" },
      options: ["start", "center", "end", undefined],
    },
    alignOffset: {
      control: {
        type: "number",
      },
    },
    avoidCollisions: {
      control: {
        type: "boolean",
      },
    },
    arrowPadding: {
      control: {
        type: "number",
      },
    },
    sticky: {
      control: { type: "inline-radio" },
      options: ["partial", "always", undefined],
    },
    hideArrow: {
      control: { type: "boolean" },
    },
  },
  args: {
    side: "bottom",
    align: "center",
    alignOffset: 0,
    avoidCollisions: true,
    arrowPadding: 4,
    sticky: "partial",
    hideArrow: false,
    trigger: <Button>Click me</Button>,
  },
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  args: {
    children: (
      <div>
        <h1>Popover</h1>
        <p>This is a popover</p>
        <p>
          This is a long line long line long line long line long line long line long line long line
          long line long line
        </p>
      </div>
    ),
  },
};

export const BasicText: Story = {
  args: {
    children: "This is a popover",
  },
};
