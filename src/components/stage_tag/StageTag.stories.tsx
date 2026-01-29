import type { Meta, StoryObj } from "@storybook/react";
import { StageTag } from "./StageTag";
import { StageProgressIcon } from "./StageProgressIcon";
import { LeadStageTag } from "./LeadStageTag";
import { BidStageTag } from "./BidStageTag";
import UIcon from "lib/icons/untitled_ui/UIcon";

const meta: Meta<typeof StageTag> = {
  title: "Design System v4 / StageTag / StageTag (Base)",
  component: StageTag,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
The base StageTag component for creating custom stages.

**When to use:**
- Use \`LeadStageTag\` or \`BidStageTag\` for standard stages
- Use \`StageTag\` directly when creating custom stages

**Icon options:**
- \`StageProgressIcon\` for progress-based stages (shows pipeline position)
- \`UIcon\` for terminal/outcome stages (shows semantic icon)
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text to display",
    },
    backgroundColor: {
      control: { type: "color" },
      description: "Background color of the tag",
    },
  },
};

export default meta;
type Story = StoryObj<typeof StageTag>;

export const CustomProgressStage: Story = {
  args: {
    label: "Custom Stage",
    backgroundColor: "#FFF0FF",
    icon: <StageProgressIcon progress={0.5} color="#FF00FF" />,
  },
};

export const CustomIconStage: Story = {
  args: {
    label: "Review Required",
    backgroundColor: "#FFF5E6",
    icon: <UIcon icon="alertCircle" size={12} color="#FF8000" />,
  },
};

export const InlineUsageExample: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <span>Lead:</span>
      <LeadStageTag stage="nurturing" />
      <span style={{ marginLeft: 16 }}>Bid:</span>
      <BidStageTag stage="to_bid" />
      <BidStageTag stage="won" />
    </div>
  ),
};

export const AllStagesOverview: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div><strong>Lead Stages:</strong></div>
        <LeadStageTag stage="to_engage" />
        <LeadStageTag stage="nurturing" />
        <LeadStageTag stage="meeting_booked" />
        <LeadStageTag stage="bid_created" />
        <LeadStageTag stage="disqualified" />
        <LeadStageTag stage="won" />
        <LeadStageTag stage="lost" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div><strong>Bid Stages:</strong></div>
        <BidStageTag stage="to_qualify" />
        <BidStageTag stage="to_bid" />
        <BidStageTag stage="bid_submitted" />
        <BidStageTag stage="no_bid" />
        <BidStageTag stage="won" />
        <BidStageTag stage="lost" />
      </div>
    </div>
  ),
};
