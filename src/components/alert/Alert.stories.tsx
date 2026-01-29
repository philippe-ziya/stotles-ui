import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Alert from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Design System v4 / Alert",
  component: Alert,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    type: {
      options: ["info", "warning", "error"],
      control: { type: "inline-radio" },
    },
    children: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    type: "info",
    children: "This is an info alert",
  },
};

export const Warning: Story = {
  args: {
    type: "warning",
    children: (
      <span>
        This is an warning alert <a href="#warning">With a link in it</a>
      </span>
    ),
  },
};

export const Error: Story = {
  args: {
    type: "error",
    children: (
      <span>
        This is an error alert
        <br />
        Which has multiple lines
      </span>
    ),
  },
};
