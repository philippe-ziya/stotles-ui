// Bid stage tag component with 6 stage variants

import { forwardRef, ComponentPropsWithoutRef } from "react";
import { StageTag } from "./StageTag";
import { StageProgressIcon } from "./StageProgressIcon";
import UIcon from "lib/icons/untitled_ui/UIcon";

// --- Types ---

export type BidStage =
  | "to_qualify"
  | "to_bid"
  | "bid_submitted"
  | "no_bid"
  | "won"
  | "lost";

export interface BidStageTagProps extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  stage: BidStage;
}

// --- Stage Configuration ---

interface StageConfig {
  label: string;
  backgroundColor: string;
  color: string;
  iconType: "progress" | "uicon";
  uiconName?: string;
  progressStep?: number;
}

const BID_STAGE_CONFIG: Record<BidStage, StageConfig> = {
  to_qualify: {
    label: "To qualify",
    backgroundColor: "#FFF2E6",
    color: "#FF8001",
    iconType: "progress",
    progressStep: 1,
  },
  to_bid: {
    label: "To bid",
    backgroundColor: "#EEE5FF",
    color: "#5100FF",
    iconType: "progress",
    progressStep: 2,
  },
  bid_submitted: {
    label: "Bid submitted",
    backgroundColor: "#D9ECFF",
    color: "#0070E0",
    iconType: "progress",
    progressStep: 3,
  },
  no_bid: {
    label: "No bid",
    backgroundColor: "#EEEFF1",
    color: "#67798B",
    iconType: "uicon",
    uiconName: "slashCircle01",
  },
  won: {
    label: "Won",
    backgroundColor: "#D5EEDD",
    color: "#2BAB55",
    iconType: "uicon",
    uiconName: "checkCircle",
  },
  lost: {
    label: "Lost",
    backgroundColor: "#FFE5E5",
    color: "#FF0059",
    iconType: "uicon",
    uiconName: "xCircle",
  },
};

const TOTAL_PROGRESS_STEPS = 3;

// --- Component ---

const BidStageTagInternal = (
  { stage, ...props }: BidStageTagProps,
  ref: React.Ref<HTMLSpanElement>
) => {
  const config = BID_STAGE_CONFIG[stage];

  const icon =
    config.iconType === "progress" ? (
      <StageProgressIcon
        progress={(config.progressStep ?? 1) / TOTAL_PROGRESS_STEPS}
        color={config.color}
      />
    ) : (
      <UIcon icon={config.uiconName!} size={12} color={config.color} />
    );

  return (
    <StageTag
      ref={ref}
      icon={icon}
      label={config.label}
      backgroundColor={config.backgroundColor}
      {...props}
    />
  );
};

const BidStageTag = forwardRef(BidStageTagInternal);
BidStageTag.displayName = "BidStageTag";

export { BidStageTag };
