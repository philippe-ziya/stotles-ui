import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Collapsible from "./Collapsible";

const meta = {
  title: "Design System V4/Collapsible",
  component: Collapsible,
  parameters: {
    layout: "centered",
    chromatic: {
      disableSnapshot: true,
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "600px" }}>
        <Story />
      </div>
    ),
  ],
} as Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    title: "Basic collapsible",
    subtitle: "Optional subtitle text",
    children: (
      <div>
        This is the content inside the collapsible. It can contain any valid React elements.
      </div>
    ),
  },
};

export const WithIcon: Story = {
  args: {
    title: "Collapsible with icon",
    icon: "infoCircle",
    children: <div>This collapsible has an icon before the title.</div>,
  },
};

export const WithCustomTitle: Story = {
  args: {
    title: (
      <h2>
        Collapsible with custom <a href="/">title</a>
      </h2>
    ),
    children: <div>This collapsible has a custom title.</div>,
  },
};

export const DefaultOpen: Story = {
  args: {
    title: "Collapsible open by default",
    defaultOpen: true,
    children: <div>This collapsible is open by default.</div>,
  },
};

export const Disabled: Story = {
  args: {
    title: "Collapsible disabled",
    disabled: true,
    children: <div>This collapsible cannot be opened or closed.</div>,
  },
};

export const Controlled: Story = {
  args: {
    title: "Controlled collapsible",
    open: true,
    onOpenChange: (open: unknown) => console.log("Open state changed:", open),
    children: (
      <div>This collapsible is controlled externally. Check the console for state changes.</div>
    ),
  },
};

export const Bordered: Story = {
  args: {
    title: "Bordered collapsible",
    subtitle: "This collapsible has a border",
    isBordered: true,
    children: (
      <div>
        This is the content inside the bordered collapsible. The border helps to visually separate
        it from other content.
      </div>
    ),
  },
};

export const BorderedWithIcon: Story = {
  args: {
    title: "Bordered collapsible with icon",
    subtitle: "Combining border with icon",
    icon: "infoCircle",
    isBordered: true,
    children: <div>This collapsible has both a border and an icon.</div>,
  },
};

export const Complex: Story = {
  render: () => (
    <div>
      <Collapsible title="Collapsible 1" isBordered>
        <div>This is the content inside the bordered collapsible.</div>
      </Collapsible>
      <Collapsible title="Collapsible 2">
        <div>This is the content inside the unbordered collapsible.</div>
      </Collapsible>
      <Collapsible title="Collapsible 3" subtitle="This is a subtitle" disabled isBordered>
        <div>This is the content inside the disabled bordered collapsible.</div>
      </Collapsible>
      <Collapsible title="Collapsible 4" subtitle="This is a subtitle" icon="infoCircle" isBordered>
        <div>This is the content inside the bordered collapsible with icon.</div>
      </Collapsible>
    </div>
  ),
};
