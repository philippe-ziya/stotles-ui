import { Meta, StoryObj } from "@storybook/react";
import { Text } from "styles/utility-components";

import EllipsisTooltip from "./EllipsisTooltip";

const meta: Meta<typeof EllipsisTooltip> = {
  title: "Design System v4 / Tooltip / EllipsisTooltip",
  component: EllipsisTooltip,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    fullText: {
      control: { type: "text" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof EllipsisTooltip>;

export const PlainDiv: Story = {
  args: {
    fullText:
      "This is the full text that will appear in the tooltip when the content is truncated.",
    children: (ref) => (
      <div ref={ref} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        This is the full text that will appear in the tooltip when the content is truncated.
      </div>
    ),
  },
};

export const PlainDivWithWidth: Story = {
  args: {
    fullText:
      "This is the full text that will appear in the tooltip when the content is truncated.",
    children: (ref) => (
      <div
        ref={ref}
        style={{ width: 100, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
      >
        This is the full text that will appear in the tooltip when the content is truncated.
      </div>
    ),
  },
};

export const WithTextComponent: Story = {
  args: {
    fullText:
      "This is the full text that will appear in the tooltip when the content is truncated.",
    children: (ref) => (
      <Text ref={ref} h1 ellipsis>
        This is the full text that will appear in the tooltip when the content is truncated.
      </Text>
    ),
  },
};

export const WithTextComponentLineClamp: Story = {
  args: {
    fullText:
      "This is the full text that will appear in the tooltip when the content is truncated. It has multiple lines to demonstrate line clamping functionality in the Text component.",
    children: (ref) => (
      <div style={{ width: 200 }}>
        <Text ref={ref} ellipsis ellipsisMethod="lineClamp" ellipsisLines={2}>
          This is the full text that will appear in the tooltip when the content is truncated. It
          has multiple lines to demonstrate line clamping functionality in the Text component.
        </Text>
      </div>
    ),
  },
};

export const MoreHoverAreaThanTruncatedArea: Story = {
  args: {
    fullText:
      "This is the full text that will appear in the tooltip when the content is truncated.",
    children: (ref) => (
      <div>
        <span>Prefix which will show tooltip on hover but cannot be truncated:</span>
        <div
          ref={ref}
          style={{ width: 100, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
        >
          This is the full text that will appear in the tooltip when the content is truncated.
        </div>
      </div>
    ),
  },
};
