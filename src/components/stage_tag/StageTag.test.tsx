import { renderSimpleUiComponent, screen } from "testing/test-utils";

import { StageTag } from "./StageTag";
import { StageProgressIcon } from "./StageProgressIcon";
import { LeadStageTag, LeadStage } from "./LeadStageTag";
import { BidStageTag, BidStage } from "./BidStageTag";
import UIcon from "lib/icons/untitled_ui/UIcon";

describe("StageProgressIcon", () => {
  it("renders with correct size", () => {
    renderSimpleUiComponent(<StageProgressIcon progress={0.5} color="#0070E0" size={24} />);
    const svg = document.querySelector("svg");
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
  });

  it("renders with default size of 12", () => {
    renderSimpleUiComponent(<StageProgressIcon progress={0.5} color="#0070E0" />);
    const svg = document.querySelector("svg");
    expect(svg).toHaveAttribute("width", "12");
    expect(svg).toHaveAttribute("height", "12");
  });
});

describe("StageTag", () => {
  it("renders label correctly", () => {
    renderSimpleUiComponent(
      <StageTag
        label="Test Stage"
        backgroundColor="#E5FCFC"
        icon={<StageProgressIcon progress={0.5} color="#00DFDF" />}
      />
    );
    expect(screen.getByText("Test Stage")).toBeInTheDocument();
  });

  it("renders with custom icon", () => {
    renderSimpleUiComponent(
      <StageTag
        label="Custom"
        backgroundColor="#D9ECFF"
        icon={<UIcon icon="checkCircle" size={12} color="#0070E0" />}
      />
    );
    expect(screen.getByText("Custom")).toBeInTheDocument();
  });
});

describe("LeadStageTag", () => {
  const leadStages: LeadStage[] = [
    "to_engage",
    "nurturing",
    "meeting_booked",
    "bid_created",
    "disqualified",
    "won",
    "lost",
  ];

  const expectedLabels: Record<LeadStage, string> = {
    to_engage: "To engage",
    nurturing: "Nurturing",
    meeting_booked: "Meeting booked",
    bid_created: "Bid created",
    disqualified: "Disqualified",
    won: "Won",
    lost: "Lost",
  };

  leadStages.forEach((stage) => {
    it(`renders ${stage} stage with correct label`, () => {
      renderSimpleUiComponent(<LeadStageTag stage={stage} />);
      expect(screen.getByText(expectedLabels[stage])).toBeInTheDocument();
    });
  });

  it("forwards ref correctly", () => {
    const ref = { current: null as HTMLSpanElement | null };
    renderSimpleUiComponent(<LeadStageTag stage="nurturing" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("BidStageTag", () => {
  const bidStages: BidStage[] = [
    "to_qualify",
    "to_bid",
    "bid_submitted",
    "no_bid",
    "won",
    "lost",
  ];

  const expectedLabels: Record<BidStage, string> = {
    to_qualify: "To qualify",
    to_bid: "To bid",
    bid_submitted: "Bid submitted",
    no_bid: "No bid",
    won: "Won",
    lost: "Lost",
  };

  bidStages.forEach((stage) => {
    it(`renders ${stage} stage with correct label`, () => {
      renderSimpleUiComponent(<BidStageTag stage={stage} />);
      expect(screen.getByText(expectedLabels[stage])).toBeInTheDocument();
    });
  });

  it("forwards ref correctly", () => {
    const ref = { current: null as HTMLSpanElement | null };
    renderSimpleUiComponent(<BidStageTag stage="to_bid" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
