import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Modal, { ModalProps } from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Design System v4 / Modal",
  component: Modal,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    open: {
      control: { disable: true, type: "boolean" },
    },
    maxWidth: {
      control: { type: "text" },
    },
    position: {
      options: ["center-center", "top-center"],
      control: { type: "inline-radio" },
    },
    showCloseButton: {
      control: { type: "boolean" },
    },
    backgroundClickClose: {
      control: { type: "boolean" },
    },
    noContentBackground: {
      control: { type: "boolean" },
    },
  },
  args: {
    open: true,
    maxWidth: "calc(100vw - 60px)",
    position: "center-center",
    showCloseButton: true,
    backgroundClickClose: true,
    noContentBackground: false,
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const Wrapper = ({ open: _open = true, ...args }: ModalProps) => {
  const [open, setOpen] = useState(_open);
  return (
    <div onClick={(e) => e.stopPropagation()}>
      <button type="button" onClick={() => setOpen(true)} autoFocus>
        Open Modal
      </button>
      <Modal {...args} open={open} onOpenChange={(open) => setOpen(open)}>
        {args.children}
      </Modal>
    </div>
  );
};

export const Default: Story = {
  render: Wrapper,
  args: {
    children: (
      <div>
        <h1>Modal</h1>
        <p>This is a modal</p>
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
    children: "This is a modal",
    position: "top-center",
  },
};

export const BackgroundLess: Story = {
  render: Wrapper,
  args: {
    children: <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" style={{ border: 0 }} />,
    noContentBackground: true,
  },
};
