---
title: Add Lead Stage and Bid Stage Tag Components
type: feat
date: 2026-01-29
---

# Add Lead Stage and Bid Stage Tag Components

## Overview

Create stage tag components for the bid management system with **two icon types**:
1. **Progress indicator** - A circular progress ring showing position within a stage pipeline (dynamic based on `currentStep/totalSteps`)
2. **Status icon** - UIcon icons for terminal/outcome stages (bid_created, disqualified, won, lost)

The system is designed to support **custom stages** in the future, where users can add stages to specific buckets.

## Problem Statement / Motivation

The bid management feature needs visual indicators for the stage/status of leads and bids. These are displayed throughout the UI (tables, cards, detail views) and need to be:
- Consistent in appearance
- Easy to scan visually
- Accessible with proper contrast
- **Extensible** for future custom stages

## Proposed Solution

Create a `StageTag` component with two icon modes:
1. **Progress mode** - Shows a circular progress indicator based on step position
2. **Icon mode** - Shows a UIcon for terminal stages

The component receives stage configuration externally, making it flexible for custom stages.

## Technical Approach

### Component Structure

```
src/components/stage_tag/
├── StageTag.tsx                    # Base component with icon + label
├── StageProgressIcon.tsx           # Circular progress indicator SVG
├── LeadStageTag.tsx                # Lead stage configurations
├── BidStageTag.tsx                 # Bid stage configurations
├── types.ts                        # Shared types
├── StageTag.stories.tsx            # Base component Storybook
├── StageProgressIcon.stories.tsx   # Progress icon Storybook
├── LeadStageTag.stories.tsx        # Lead stage Storybook
├── BidStageTag.stories.tsx         # Bid stage Storybook
├── StageTag.test.tsx               # Tests
└── index.ts                        # Barrel exports
```

### Design Specs (from Figma)

| Property | Value |
|----------|-------|
| Height | 24px (fixed) |
| Padding | 2px 8px 2px 6px |
| Gap | 8px |
| Border radius | 2px |
| Icon size | 12x12px |
| Font | Inter Medium 14px |

### Icon Types

#### Progress Stages (circular progress indicator)

These stages show progress through a pipeline. The icon is a circle with a filled segment:
- Ring outline in stage color
- Filled segment showing `currentStep / totalSteps` progress

| Stage Type | Uses Progress Icon |
|------------|-------------------|
| Lead: nurturing, meeting_booked, to_engage | Yes |
| Bid: to_qualify, to_bid, bid_submitted | Yes |

#### Terminal Stages (UIcon)

These stages show an outcome with a semantic icon:

| Stage | Icon (UIcon) | Background | Icon Color |
|-------|--------------|------------|------------|
| `bid_created` | `file-plus-02` | `#D9ECFF` | `#0070E0` |
| `disqualified` | `slash-circle-01` | `#EEEFF1` | `#67798B` |
| `no_bid` | `slash-circle-01` | `#EEEFF1` | `#67798B` |
| `won` | `check-circle` | `#D5EEDD` | `#2BAB55` |
| `lost` | `x-circle` | `#FFE5E5` | `#FF0059` |

### Stage Configurations

#### Lead Stages (default pipeline: 7 stages)

| Stage | Type | Background | Color | Default Label |
|-------|------|------------|-------|---------------|
| `to_engage` | progress (1/4) | `#E5FCFC` | `#00DFDF` | "To engage" |
| `nurturing` | progress (2/4) | `#F5E6FF` | `#9E01FF` | "Nurturing" |
| `meeting_booked` | progress (3/4) | `#FFFAE6` | `#FFCA09` | "Meeting booked" |
| `bid_created` | icon | `#D9ECFF` | `#0070E0` | "Bid created" |
| `disqualified` | icon | `#EEEFF1` | `#67798B` | "Disqualified" |
| `won` | icon | `#D5EEDD` | `#2BAB55` | "Won" |
| `lost` | icon | `#FFE5E5` | `#FF0059` | "Lost" |

#### Bid Stages (default pipeline: 6 stages)

| Stage | Type | Background | Color | Default Label |
|-------|------|------------|-------|---------------|
| `to_qualify` | progress (1/3) | `#FFF2E6` | `#FF8001` | "To qualify" |
| `to_bid` | progress (2/3) | `#EEE5FF` | `#5100FF` | "To bid" |
| `bid_submitted` | progress (3/3) | `#D9ECFF` | `#0070E0` | "Bid submitted" |
| `no_bid` | icon | `#EEEFF1` | `#67798B` | "No bid" |
| `won` | icon | `#D5EEDD` | `#2BAB55` | "Won" |
| `lost` | icon | `#FFE5E5` | `#FF0059` | "Lost" |

## Acceptance Criteria

### Functional Requirements

- [x] `StageTag` base component with icon + label layout
- [x] `StageProgressIcon` component with configurable progress (0-1)
- [x] `LeadStageTag` with default 7 stage variants
- [x] `BidStageTag` with default 6 stage variants
- [x] Progress stages show circular indicator with filled segment
- [x] Terminal stages (bid_created, disqualified, won, lost, no_bid) show UIcon
- [x] Components match Figma dimensions exactly (24px height, 2px radius)

### Non-Functional Requirements

- [x] Components use Emotion styled (not CSS modules)
- [x] forwardRef implemented on all components
- [x] displayName set on all components
- [x] Transient props use `$` prefix
- [x] Extensible for custom stages (config-driven)

### Quality Gates

- [x] Storybook stories for all variants
- [x] Unit tests for rendering each stage
- [x] TypeScript types exported for stage values

### Design System Documentation

- [x] Storybook page at "Design System v4 / StageTag" showcases all functionality:
  - [x] StageProgressIcon variants showing 25%, 50%, 75%, 100% progress
  - [x] All LeadStageTag variants (7 stages)
  - [x] All BidStageTag variants (6 stages)
  - [x] Interactive controls for customizing stage props
  - [x] Usage examples showing inline placement
  - [x] Documentation via autodocs explaining when to use each variant

## MVP

### types.ts

```tsx
import { ReactNode } from "react";

export interface StageConfig {
  label: string;
  backgroundColor: string;
  color: string;
  icon: ReactNode;
}

export type IconType = "progress" | "icon";
```

### StageProgressIcon.tsx

```tsx
// --- Circular Progress Indicator ---

interface StageProgressIconProps {
  /** Progress value from 0 to 1 */
  progress: number;
  /** Color of the progress ring and fill */
  color: string;
  /** Size in pixels (default 12) */
  size?: number;
}

export const StageProgressIcon = ({ progress, color, size = 12 }: StageProgressIconProps) => {
  const radius = (size / 2) - 1;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const center = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Background ring */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity="0.3"
      />
      {/* Progress arc */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${center} ${center})`}
      />
      {/* Center dot */}
      <circle cx={center} cy={center} r={radius - 2} fill={color} />
    </svg>
  );
};
```

### StageTag.tsx

```tsx
import { forwardRef, ComponentPropsWithoutRef, ReactNode } from "react";
import styled from "@emotion/styled";

// --- Types ---

export interface StageTagProps extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  /** Icon element to display (StageProgressIcon or UIcon) */
  icon: ReactNode;
  /** Label text */
  label: string;
  /** Background color */
  backgroundColor: string;
}

// --- Component ---

const StageTag = forwardRef<HTMLSpanElement, StageTagProps>(
  ({ icon, label, backgroundColor, ...props }, ref) => {
    return (
      <Wrapper ref={ref} $backgroundColor={backgroundColor} {...props}>
        <IconWrapper>{icon}</IconWrapper>
        <Label>{label}</Label>
      </Wrapper>
    );
  }
);

StageTag.displayName = "StageTag";
export { StageTag };

// --- Styled Components ---

interface WrapperProps {
  $backgroundColor: string;
}

const Wrapper = styled.span<WrapperProps>(({ theme, $backgroundColor }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  height: 24,
  padding: "2px 8px 2px 6px",
  borderRadius: 2,
  backgroundColor: $backgroundColor,
}));

const IconWrapper = styled.span({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 12,
  height: 12,
  flexShrink: 0,
});

const Label = styled.span(({ theme }) => ({
  fontFamily: theme.fontFamily,
  fontSize: theme.font.fontSize300,
  fontWeight: theme.font.fontWeightMedium,
  color: theme.colors.sysTextDefault,
  whiteSpace: "nowrap",
}));
```

### LeadStageTag.tsx

```tsx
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

// Progress stages: position in pipeline (1-indexed) out of 4 progress steps
const PROGRESS_STAGES = ["to_engage", "nurturing", "meeting_booked", "bid_created"] as const;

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

const LeadStageTag = forwardRef<HTMLSpanElement, LeadStageTagProps>(
  ({ stage, ...props }, ref) => {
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
  }
);

LeadStageTag.displayName = "LeadStageTag";
export { LeadStageTag };
export type { LeadStage };
```

### BidStageTag.tsx

```tsx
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

const BidStageTag = forwardRef<HTMLSpanElement, BidStageTagProps>(
  ({ stage, ...props }, ref) => {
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
  }
);

BidStageTag.displayName = "BidStageTag";
export { BidStageTag };
export type { BidStage };
```

### index.ts

```tsx
export { StageTag } from "./StageTag";
export type { StageTagProps } from "./StageTag";

export { StageProgressIcon } from "./StageProgressIcon";

export { LeadStageTag } from "./LeadStageTag";
export type { LeadStageTagProps, LeadStage } from "./LeadStageTag";

export { BidStageTag } from "./BidStageTag";
export type { BidStageTagProps, BidStage } from "./BidStageTag";
```

### StageTag.stories.tsx

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { LeadStageTag, BidStageTag, StageProgressIcon, StageTag } from "./index";
import UIcon from "lib/icons/untitled_ui/UIcon";

// --- StageProgressIcon Stories ---

const progressIconMeta: Meta<typeof StageProgressIcon> = {
  title: "Design System v4 / StageTag / StageProgressIcon",
  component: StageProgressIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    progress: {
      control: { type: "range", min: 0, max: 1, step: 0.1 },
      description: "Progress value from 0 to 1",
    },
    color: {
      control: { type: "color" },
      description: "Color of the progress ring",
    },
    size: {
      control: { type: "number" },
      description: "Size in pixels",
    },
  },
};

export default progressIconMeta;

export const ProgressIconPlayground: StoryObj<typeof StageProgressIcon> = {
  args: {
    progress: 0.5,
    color: "#0070E0",
    size: 24,
  },
};

export const ProgressIconVariants: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.25} color="#00DFDF" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>25%</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.5} color="#9E01FF" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>50%</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={0.75} color="#FFCA09" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>75%</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <StageProgressIcon progress={1} color="#0070E0" size={24} />
        <div style={{ fontSize: 10, marginTop: 4 }}>100%</div>
      </div>
    </div>
  ),
};
```

### LeadStageTag.stories.tsx

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { LeadStageTag, LeadStage } from "./index";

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
```

### BidStageTag.stories.tsx

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { BidStageTag, BidStage } from "./index";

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
```

### StageTag.stories.tsx (Base Component)

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { StageTag, StageProgressIcon } from "./index";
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
```

## Technical Considerations

### Future Custom Stages

The architecture supports custom stages by:
1. Accepting `icon`, `label`, `backgroundColor` as props on `StageTag`
2. `StageProgressIcon` accepts any `progress` value (0-1) and `color`
3. Stage configurations are data-driven (easy to load from API)

For custom stages, consumers can use `StageTag` directly:

```tsx
<StageTag
  icon={<StageProgressIcon progress={0.5} color="#FF00FF" />}
  label="Custom Stage"
  backgroundColor="#FFF0FF"
/>
```

### UIcon Names to Verify

Before implementation, verify these icon names exist in UIcon:
- `filePlus02` or similar for "bid created"
- `slashCircle01` or `ban` for "disqualified"/"no bid"
- `checkCircle` for "won"
- `xCircle` for "lost"

### Accessibility

- Text color `#263247` (sysTextDefault) provides good contrast against all backgrounds
- Progress icon includes visual indicator (not color alone) via the filled segment
- Terminal stages use semantic icons reinforcing meaning

## Dependencies & Risks

**Dependencies:**
- UIcon component for terminal stage icons
- Emotion + theme infrastructure (existing)

**Risks:**
- Low - simple presentational component
- Icon names may need adjustment based on available UIcon set

## References & Research

### Figma Designs
- Lead Stages: https://www.figma.com/design/fla7cvgRbKqoAsUZYuPCwS/Bid-management?node-id=11429-63073
- Bid Stages: https://www.figma.com/design/fla7cvgRbKqoAsUZYuPCwS/Bid-management?node-id=11439-63442

### Internal References
- Existing Tag component: `src/components/tag/Tag.tsx`
- UIcon component: `lib/icons/untitled_ui/UIcon.tsx`
- Stage theme tokens: `src/styles/themes.ts:501-513`

### Pattern Alignment
- Follows Stotles UI skill conventions (forwardRef, displayName, transient props)
- Simple component pattern (not compound) - appropriate for static display
- Named exports for tree-shaking
- Config-driven for future extensibility
