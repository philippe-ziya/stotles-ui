import React from "react";
import { Meta, StoryObj } from "@storybook/react/*";

import TooltipComponent from "./Tooltip";

const meta: Meta<typeof TooltipComponent> = {
  title: "Design System v4 / Tooltip",
  component: TooltipComponent,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;

type Story = StoryObj<typeof TooltipComponent>;

export const Default: Story = {
  args: {
    children: <button>Hover me</button>,
    content: <p>This is a tooltip</p>,
  },
};

export const WithLongDelay: Story = {
  args: {
    children: <button>Hover me</button>,
    content: <p>This is a tooltip</p>,
    delayDuration: 2000,
  },
};

export const WithShortDelay: Story = {
  args: {
    children: <button>Hover me</button>,
    content: <p>This is a tooltip</p>,
    delayDuration: 100,
  },
};

export const WithMoreContent: Story = {
  args: {
    children: <button>Hover me</button>,
    content: (
      <div>
        <h2>Heading</h2>
        <p>This is a tooltip</p>
      </div>
    ),
    side: "right",
  },
};
