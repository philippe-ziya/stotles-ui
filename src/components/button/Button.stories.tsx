import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Design System v4 / Button",
  component: Button,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ display: "flex" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    buttonType: {
      options: ["primary", "secondary", "tertiary", undefined],
      control: { type: "inline-radio" },
    },
    buttonStyle: {
      options: ["default", "destructive", "inverse", undefined],
      control: { type: "inline-radio" },
    },
    as: {
      options: ["button", "a", undefined],
      control: { type: "inline-radio" },
    },
    // @ts-expect-error Storybook doesn't dynamically infer type using the if condition block, so need to force
    href: {
      if: { arg: "as", eq: "a" },
      control: { type: "text" },
    },
    justifyContent: {
      options: ["center", "left"],
      control: { type: "inline-radio" },
    },
    fullWidth: {
      control: { type: "boolean" },
    },
    icon: {
      control: { type: "text" },
    },
    iconProps: {
      control: { type: "object" },
    },
    blackText: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const primary: Story = {
  args: {
    children: "Button",
    icon: "file02",
    // Below options are not necessary, but are here so they can be seen in the story
    buttonType: undefined,
    buttonStyle: undefined,
    as: undefined,
    disabled: false,
    loading: false,
  },
};

export const primaryIconOnly: Story = {
  args: {
    icon: "settings01",
    disabled: false,
    loading: false,
  },
};

export const primaryTextOnly: Story = {
  args: {
    children: ["Butt", "on"],
    disabled: false,
    loading: false,
  },
};

export const primaryDestructive: Story = {
  args: {
    children: "Button",
    buttonStyle: "destructive",
    icon: "file02",
    disabled: false,
    loading: false,
  },
};

export const primaryInverse: Story = {
  args: {
    children: "Button",
    buttonStyle: "inverse",
    icon: "file02",
    disabled: false,
    loading: false,
  },
};

export const primaryRound: Story = {
  args: {
    shape: "circle",
    icon: "settings01",
    iconProps: {
      size: 24,
      fill: "blue",
      color: "white",
    },
    disabled: false,
    loading: false,
  },
};

export const primaryLoading: Story = {
  args: {
    children: "Button",
    loading: true,
    disabled: false,
  },
};

export const primaryLink: Story = {
  args: {
    // @ts-expect-error Unsure why storybook thinks as has to be "button" since this works as expected
    as: "a",
    href: "#",
    children: "Link",
    icon: "file02",
    disabled: false,
    loading: false,
  },
};

export const primaryLinkDisabled: Story = {
  args: {
    // @ts-expect-error Same type issue as above
    as: "a",
    href: "#",
    children: "Link",
    icon: "file02",
    disabled: true,
    loading: false,
  },
};

export const secondary: Story = {
  args: {
    children: "Button",
    icon: "file02",
    buttonType: "secondary",
    disabled: false,
    loading: false,
  },
};

export const secondaryIconOnly: Story = {
  args: {
    children: "", // To check it shows in icon-only style
    icon: "xCircle",
    iconProps: {
      fill: "blue",
      color: "cyan",
    },
    buttonType: "secondary",
    disabled: false,
    loading: false,
  },
};

export const secondaryDestructive: Story = {
  args: {
    children: "Button",
    icon: "file02",
    buttonType: "secondary",
    buttonStyle: "destructive",
    disabled: false,
    loading: false,
  },
};

export const secondaryInverse: Story = {
  args: {
    children: "Button",
    icon: "file02",
    buttonType: "secondary",
    buttonStyle: "inverse",
    disabled: false,
    loading: false,
  },
  parameters: {
    backgrounds: { default: "dark" }, // Without this, it's white on white
  },
};

export const tertiary: Story = {
  args: {
    children: "Button",
    icon: "file02",
    buttonType: "tertiary",
    disabled: false,
    loading: false,
  },
};

export const tertiaryIconOnlyCustomColours: Story = {
  args: {
    icon: "xCircle",
    iconProps: {
      size: 24,
      fill: "sysTextInactive",
      color: "blue",
    },
    buttonType: "tertiary",
    disabled: false,
    loading: false,
  },
};

export const tertiaryDestructive: Story = {
  args: {
    children: "Button",
    icon: "file02",
    buttonType: "tertiary",
    buttonStyle: "destructive",
    disabled: false,
    loading: false,
  },
};

export const tertiaryInverse: Story = {
  args: {
    children: "Button",
    icon: "file02",
    buttonType: "tertiary",
    buttonStyle: "inverse",
    disabled: false,
    loading: false,
  },
  parameters: {
    backgrounds: { default: "dark" }, // Without this, it's white on white
  },
};
