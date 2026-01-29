// Lead stage tag component with 7 stage variants

import { forwardRef, ComponentPropsWithoutRef } from "react";
import { StageTag } from "./StageTag";
import { StageProgressIcon } from "./StageProgressIcon";
import UIcon from "lib/icons/untitled_ui/UIcon";

// --- Types ---

export type LeadStage =
  | "to_engage"
  | "nurturing"
  | "meeting_booked"
  | "bid_created"
  | "disqualified"
  | "won"
  | "lost";

export interface LeadStageTagProps extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  stage: LeadStage;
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

const LEAD_STAGE_CONFIG: Record<LeadStage, StageConfig> = {
  to_engage: {
    label: "To engage",
    backgroundColor: "#E5FCFC",
    color: "#00DFDF",
    iconType: "progress",
    progressStep: 1,
  },
  nurturing: {
    label: "Nurturing",
    backgroundColor: "#F5E6FF",
    color: "#9E01FF",
    iconType: "progress",
    progressStep: 2,
  },
  meeting_booked: {
    label: "Meeting booked",
    backgroundColor: "#FFFAE6",
    color: "#FFCA09",
    iconType: "progress",
    progressStep: 3,
  },
  bid_created: {
    label: "Bid created",
    backgroundColor: "#D9ECFF",
    color: "#0070E0",
    iconType: "uicon",
    uiconName: "filePlus02",
  },
  disqualified: {
    label: "Disqualified",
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

const TOTAL_PROGRESS_STEPS = 4;

// --- Component ---

const LeadStageTagInternal = (
  { stage, ...props }: LeadStageTagProps,
  ref: React.Ref<HTMLSpanElement>
) => {
  const config = LEAD_STAGE_CONFIG[stage];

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

const LeadStageTag = forwardRef(LeadStageTagInternal);
LeadStageTag.displayName = "LeadStageTag";

export { LeadStageTag };
