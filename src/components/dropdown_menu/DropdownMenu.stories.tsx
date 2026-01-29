import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import DropdownMenu from "./DropdownMenu";
import DropdownMenuItem from "./DropdownMenuItem";
import DropdownMenuTrigger from "./DropdownMenuTrigger";

const meta: Meta<typeof DropdownMenu> = {
  title: "Design System v4 / Dropdown Menu",
  component: DropdownMenu,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;

const items = [
  <DropdownMenuItem key="item-1">Button</DropdownMenuItem>,
  <DropdownMenuItem key="item-2" as="a" href="#link">
    Link
  </DropdownMenuItem>,
  <DropdownMenuItem key="item-3" textValue="Custom">
    Different Text Value (Custom)
  </DropdownMenuItem>,
  <DropdownMenuItem key="item-4" disabled>
    Disabled
  </DropdownMenuItem>,
];

type Story = StoryObj<typeof DropdownMenu>;

export const Default: Story = {
  args: {
    trigger: (
      <DropdownMenuTrigger
        tooltip={{
          content: "Click me",
          side: "right",
        }}
      >
        Click me
      </DropdownMenuTrigger>
    ),
    children: items,
  },
};
