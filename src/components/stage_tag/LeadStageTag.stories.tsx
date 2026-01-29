import type { Meta, StoryObj } from "@storybook/react";
import { LeadStageTag } from "./LeadStageTag";

const meta: Meta<typeof LeadStageTag> = {
  title: "Design System v4 / StageTag / LeadStageTag",
  component: LeadStageTag,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    stage: {
      options: ["to_engage", "nurturing", "meeting_booked", "bid_created", "disqualified", "won", "lost"],
      control: { type: "select" },
      description: "The lead stage to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof LeadStageTag>;

export const Playground: Story = {
  args: {
    stage: "nurturing",
  },
};

export const AllLeadStages: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div><strong>Progress Stages (pipeline position):</strong></div>
      <LeadStageTag stage="to_engage" />
      <LeadStageTag stage="nurturing" />
      <LeadStageTag stage="meeting_booked" />
      <div style={{ marginTop: 16 }}><strong>Terminal Stages (with icons):</strong></div>
      <LeadStageTag stage="bid_created" />
      <LeadStageTag stage="disqualified" />
      <LeadStageTag stage="won" />
      <LeadStageTag stage="lost" />
    </div>
  ),
};

export const ToEngage: Story = {
  args: {
    stage: "to_engage",
  },
};

export const Nurturing: Story = {
  args: {
    stage: "nurturing",
  },
};

export const MeetingBooked: Story = {
  args: {
    stage: "meeting_booked",
  },
};

export const BidCreated: Story = {
  args: {
    stage: "bid_created",
  },
};

export const Disqualified: Story = {
  args: {
    stage: "disqualified",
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
