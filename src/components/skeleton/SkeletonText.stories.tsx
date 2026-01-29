import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Flex } from "styles/utility-components";
import SkeletonText from "./SkeletonText";

const meta: Meta<typeof SkeletonText> = {
  title: "Design System v4 / Skeleton",
  component: SkeletonText,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof SkeletonText>;

export const TextDefault: Story = {
  args: {
    width: "100px",
    fontSize: 14,
    lineHeight: 1.57,
    backgroundColor: "grey50",
  },
};

export const TextH1: Story = {
  args: {
    width: "400px",
    fontSize: 24,
    lineHeight: 1.33,
    backgroundColor: "grey50",
  },
};

export const RoundedVariant: Story = {
  args: {
    width: "400px",
    fontSize: 35,
    lineHeight: 1.33,
    backgroundColor: "grey50",
    variant: "rounded",
  },
};

export const RectangularVariant: Story = {
  args: {
    width: "400px",
    fontSize: 35,
    lineHeight: 1.33,
    backgroundColor: "grey50",
    variant: "rectangular",
  },
};

export const CustomSpacing: Story = {
  args: {
    width: "400px",
    fontSize: 40,
    lineHeight: 1.33,
    backgroundColor: "grey50",
    customSpacing: true,
  },
  render: (args) => (
    <Flex column gap={5}>
      <SkeletonText {...args} />
      <SkeletonText {...args} width="300px" />
      <SkeletonText {...args} width="200px" />
    </Flex>
  ),
};
