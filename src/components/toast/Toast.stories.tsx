import React from "react";
import { action } from "@storybook/addon-actions";
import { Meta, StoryObj } from "@storybook/react/*";

import Toaster from "lib/stubs/Toaster";
import toast, { ToastButton } from "./Toast";

const toastTypes = ["message", "success", "info", "warning", "error", "loading"] as const;
type ToastWrapperProps = {
  message: string;
  type?: (typeof toastTypes)[number];
  description?: string;
  duration?: number;
  closeButton?: boolean;
  action?:
    | {
        label: string;
        onClick: () => void;
      }
    | React.ReactNode;
  cancel?:
    | {
        label: string;
        onClick: () => void;
      }
    | React.ReactNode;
};

const Wrapper = ({ message, type = "message", ...rest }: ToastWrapperProps) => {
  const handleClick = () => {
    toast[type](message, {
      ...rest,
      onDismiss: action("onDismiss"),
      onAutoClose: action("onAutoClose"),
    });
  };

  return (
    <div>
      <Toaster />
      <button onClick={handleClick}>{type.charAt(0).toUpperCase() + type.slice(1)} Toast</button>
    </div>
  );
};

const meta: Meta<typeof Wrapper> = {
  title: "Design System v4 / Toast",
  component: Wrapper,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    message: {
      control: "text",
    },
    type: {
      options: toastTypes,
      control: { type: "inline-radio" },
    },
    description: {
      control: "text",
    },
    duration: {
      control: "number",
    },
    closeButton: {
      control: "boolean",
    },
    action: {
      control: "object",
    },
    cancel: {
      control: "object",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Wrapper>;

export const Default: Story = {
  args: {
    message: "This is a toast",
  },
};

export const Success: Story = {
  args: {
    message: "This is a success toast",
    description: "This toast should be persistent until manually closed",
    duration: Infinity,
    type: "success",
    closeButton: true,
    action: {
      label: "Action",
      onClick: action("action onClick"),
    },
    cancel: {
      label: "Cancel",
      onClick: action("cancel onClick"),
    },
  },
};

// Have to do this as storybook doesn't allow nested react components within the args
const CustomCancel = () => (
  <ToastButton onClick={action("cancel onClick")} buttonType="secondary">
    Cancel
  </ToastButton>
);
const CustomAction = () => (
  <ToastButton
    as="a"
    href="#"
    onClick={(e) => {
      action("link onClick");
      e.preventDefault();
    }}
  >
    Link
  </ToastButton>
);
export const CustomActions: Story = {
  args: {
    message: "This is a toast with custom buttons",
    type: "info",
    cancel: <CustomCancel />,
    action: <CustomAction />,
  },
};
