import type { Meta, StoryObj } from "@storybook/react";
import { BidStageTag } from "./BidStageTag";

const meta: Meta<typeof BidStageTag> = {
  title: "Design System v4 / StageTag / BidStageTag",
  component: BidStageTag,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    stage: {
      options: ["to_qualify", "to_bid", "bid_submitted", "no_bid", "won", "lost"],
      control: { type: "select" },
      description: "The bid stage to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BidStageTag>;

export const Playground: Story = {
  args: {
    stage: "to_bid",
  },
};

export const AllBidStages: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div><strong>Progress Stages (pipeline position):</strong></div>
      <BidStageTag stage="to_qualify" />
      <BidStageTag stage="to_bid" />
      <BidStageTag stage="bid_submitted" />
      <div style={{ marginTop: 16 }}><strong>Terminal Stages (with icons):</strong></div>
      <BidStageTag stage="no_bid" />
      <BidStageTag stage="won" />
      <BidStageTag stage="lost" />
    </div>
  ),
};

export const ToQualify: Story = {
  args: {
    stage: "to_qualify",
  },
};

export const ToBid: Story = {
  args: {
    stage: "to_bid",
  },
};

export const BidSubmitted: Story = {
  args: {
    stage: "bid_submitted",
  },
};

export const NoBid: Story = {
  args: {
    stage: "no_bid",
  },
};

export const Won: Story = {
  args: {
    stage: "won",
  },
};

export const Lost: Story = {
  args: {
    stage: "lost",
  },
};
