import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import Tabs from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Design System v4 / Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
    chromatic: {
      disableSnapshot: true,
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem" }}>
        <Story />
      </div>
    ),
  ],
} as Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultItems = [
  {
    key: "tab1",
    label: "Account",
    children: <div>Account content</div>,
  },
  {
    key: "tab2",
    label: "Password",
    children: <div>Password content</div>,
  },
  {
    key: "tab3",
    label: "Profile",
    children: <div>Profile content</div>,
  },
];

export const PrimaryStyle: Story = {
  args: {
    defaultValue: "tab1",
    items: defaultItems,
  },
};

export const WithIcons: Story = {
  args: {
    defaultValue: "tab1",
    items: [
      { ...defaultItems[0], icon: "user01" },
      { ...defaultItems[1], icon: "lock01" },
      { ...defaultItems[2], icon: "alertCircle" },
    ],
  },
};

export const WithBadges: Story = {
  args: {
    defaultValue: "tab1",
    items: [
      { ...defaultItems[0], badge: "3" },
      { ...defaultItems[1], badge: "12" },
      { ...defaultItems[2], badge: "5" },
    ],
  },
};

export const WithPaywall: Story = {
  args: {
    defaultValue: "tab1",
    items: [
      { ...defaultItems[0], showPaywall: false },
      { ...defaultItems[1], showPaywall: true },
      { ...defaultItems[2], showPaywall: true },
    ],
  },
};

export const SecondaryStyle: Story = {
  args: {
    defaultValue: "tab1",
    variant: "secondary",
    items: defaultItems,
  },
};

export const SecondaryWithIcons: Story = {
  args: {
    defaultValue: "tab1",
    variant: "secondary",
    items: [
      { ...defaultItems[0], icon: "user01" },
      { ...defaultItems[1], icon: "lock01" },
      { ...defaultItems[2], icon: "alertCircle" },
    ],
  },
};

export const SecondaryWithBadges: Story = {
  args: {
    defaultValue: "tab1",
    variant: "secondary",
    items: [
      { ...defaultItems[0], badge: "3", icon: "infoCircle" },
      { ...defaultItems[1], badge: "12", icon: "arrowUpRight" },
      { ...defaultItems[2], badge: "5", icon: "checkCircle" },
    ],
  },
};

export const SecondaryComplex: Story = {
  args: {
    defaultValue: "tab1",
    variant: "secondary",
    items: [
      {
        key: "tab1",
        label: "Free",
        icon: "user01",
        badge: "New",
        children: <div>Free features</div>,
      },
      {
        key: "tab2",
        label: "Pro",
        icon: "checkCircle",
        showPaywall: true,
        children: <div>Pro features</div>,
      },
      {
        key: "tab3",
        label: "Enterprise",
        icon: "alertCircle",
        disabled: true,
        children: <div>Enterprise features</div>,
      },
      {
        key: "tab4",
        label: "Beta",
        icon: "infoCircle",
        badge: "5",
        children: <div>Beta features</div>,
      },
    ],
  },
};

export const ManualActivation: Story = {
  args: {
    ...PrimaryStyle.args,
    activationMode: "manual",
  },
};

export const RightToLeft: Story = {
  args: {
    defaultValue: "tab1",
    dir: "rtl",
    items: [
      {
        key: "tab1",
        label: "اکاؤنٹ",
        icon: "user01",
        badge: "3",
        children: <div>اکاؤنٹ کی معلومات</div>,
      },
      { key: "tab2", label: "پاس ورڈ", icon: "lock01", children: <div>پاس ورڈ کی تفصیلات</div> },
      {
        key: "tab3",
        label: "پروفائل",
        icon: "alertCircle",
        badge: "نیا",
        children: <div>پروفائل کی ترتیبات</div>,
      },
    ],
  },
};

export const WithDisabledTab: Story = {
  args: {
    ...PrimaryStyle.args,
    items: [{ ...defaultItems[0] }, { ...defaultItems[1], disabled: true }, { ...defaultItems[2] }],
  },
};

export const FullWidth: Story = {
  args: {
    items: defaultItems,
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: "600px" }}>
        <Story />
      </div>
    ),
  ],
};

export const FullWidthWithIcons: Story = {
  args: {
    items: [
      { ...defaultItems[0], icon: "user01" },
      { ...defaultItems[1], icon: "lock01" },
      { ...defaultItems[2], icon: "alertCircle" },
    ],
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: "600px" }}>
        <Story />
      </div>
    ),
  ],
};
