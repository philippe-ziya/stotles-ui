// StageTag component documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import {
  StageTag,
  StageProgressIcon,
  LeadStageTag,
  BidStageTag,
} from "components/stage_tag";
import UIcon from "lib/icons/untitled_ui/UIcon";
import ComponentPreview from "../components/ComponentPreview";
import { stageTagExamples } from "../code-examples/stage-tag";

function StageTagDocs() {
  return (
    <div>
      <Text h1>StageTag</Text>
      <Description>
        Stage tags display the current status of leads and bids in the pipeline.
        They use either a progress indicator for pipeline stages or icons for
        terminal/outcome stages.
      </Description>

      <Section>
        <Text h2>Lead Stages</Text>
        <Text color="sysTextSecondary">
          Lead stages track prospects through the sales pipeline.
        </Text>
      </Section>

      <ComponentPreview
        title="Progress Stages"
        code={stageTagExamples.leadProgress}
      >
        <TagRow>
          <LeadStageTag stage="to_engage" />
          <LeadStageTag stage="nurturing" />
          <LeadStageTag stage="meeting_booked" />
        </TagRow>
      </ComponentPreview>

      <ComponentPreview
        title="Terminal Stages"
        code={stageTagExamples.leadTerminal}
      >
        <TagRow>
          <LeadStageTag stage="bid_created" />
          <LeadStageTag stage="disqualified" />
          <LeadStageTag stage="won" />
          <LeadStageTag stage="lost" />
        </TagRow>
      </ComponentPreview>

      <Section>
        <Text h2>Bid Stages</Text>
        <Text color="sysTextSecondary">
          Bid stages track opportunities through the bidding process.
        </Text>
      </Section>

      <ComponentPreview
        title="Progress Stages"
        code={stageTagExamples.bidProgress}
      >
        <TagRow>
          <BidStageTag stage="to_qualify" />
          <BidStageTag stage="to_bid" />
          <BidStageTag stage="bid_submitted" />
        </TagRow>
      </ComponentPreview>

      <ComponentPreview
        title="Terminal Stages"
        code={stageTagExamples.bidTerminal}
      >
        <TagRow>
          <BidStageTag stage="no_bid" />
          <BidStageTag stage="won" />
          <BidStageTag stage="lost" />
        </TagRow>
      </ComponentPreview>

      <Section>
        <Text h2>Progress Icon</Text>
        <Text color="sysTextSecondary">
          The StageProgressIcon shows a circular progress indicator that
          represents position in a pipeline. It accepts a progress value from 0
          to 1.
        </Text>
      </Section>

      <ComponentPreview
        title="Progress Variants"
        code={stageTagExamples.progressIcon}
      >
        <IconRow>
          <IconDemo>
            <StageProgressIcon progress={0.25} color="#00DFDF" size={24} />
            <IconLabel>25%</IconLabel>
          </IconDemo>
          <IconDemo>
            <StageProgressIcon progress={0.5} color="#9E01FF" size={24} />
            <IconLabel>50%</IconLabel>
          </IconDemo>
          <IconDemo>
            <StageProgressIcon progress={0.75} color="#FFCA09" size={24} />
            <IconLabel>75%</IconLabel>
          </IconDemo>
          <IconDemo>
            <StageProgressIcon progress={1} color="#0070E0" size={24} />
            <IconLabel>100%</IconLabel>
          </IconDemo>
        </IconRow>
      </ComponentPreview>

      <Section>
        <Text h2>Custom Stages</Text>
        <Text color="sysTextSecondary">
          Use the base StageTag component to create custom stages with your own
          colors and icons. This is useful for user-defined stages or
          specialized workflows.
        </Text>
      </Section>

      <ComponentPreview title="Custom Stages" code={stageTagExamples.customStage}>
        <TagRow>
          <StageTag
            label="Custom Stage"
            backgroundColor="#FFF0FF"
            icon={<StageProgressIcon progress={0.5} color="#FF00FF" />}
          />
          <StageTag
            label="Review Required"
            backgroundColor="#FFF5E6"
            icon={<UIcon icon="alertCircle" size={12} color="#FF8000" />}
          />
        </TagRow>
      </ComponentPreview>

      <Section>
        <Text h2>All Lead Stages</Text>
        <Text color="sysTextSecondary">
          Complete overview of all lead stage variants.
        </Text>
      </Section>

      <StageGrid>
        <StageRow>
          <StageName>to_engage</StageName>
          <LeadStageTag stage="to_engage" />
        </StageRow>
        <StageRow>
          <StageName>nurturing</StageName>
          <LeadStageTag stage="nurturing" />
        </StageRow>
        <StageRow>
          <StageName>meeting_booked</StageName>
          <LeadStageTag stage="meeting_booked" />
        </StageRow>
        <StageRow>
          <StageName>bid_created</StageName>
          <LeadStageTag stage="bid_created" />
        </StageRow>
        <StageRow>
          <StageName>disqualified</StageName>
          <LeadStageTag stage="disqualified" />
        </StageRow>
        <StageRow>
          <StageName>won</StageName>
          <LeadStageTag stage="won" />
        </StageRow>
        <StageRow>
          <StageName>lost</StageName>
          <LeadStageTag stage="lost" />
        </StageRow>
      </StageGrid>

      <Section>
        <Text h2>All Bid Stages</Text>
        <Text color="sysTextSecondary">
          Complete overview of all bid stage variants.
        </Text>
      </Section>

      <StageGrid>
        <StageRow>
          <StageName>to_qualify</StageName>
          <BidStageTag stage="to_qualify" />
        </StageRow>
        <StageRow>
          <StageName>to_bid</StageName>
          <BidStageTag stage="to_bid" />
        </StageRow>
        <StageRow>
          <StageName>bid_submitted</StageName>
          <BidStageTag stage="bid_submitted" />
        </StageRow>
        <StageRow>
          <StageName>no_bid</StageName>
          <BidStageTag stage="no_bid" />
        </StageRow>
        <StageRow>
          <StageName>won</StageName>
          <BidStageTag stage="won" />
        </StageRow>
        <StageRow>
          <StageName>lost</StageName>
          <BidStageTag stage="lost" />
        </StageRow>
      </StageGrid>
    </div>
  );
}

export default StageTagDocs;

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 600,
  lineHeight: "170%",
}));

const Section = styled.section({
  marginTop: 48,
  marginBottom: 24,

  "& h2": {
    marginBottom: 8,
  },
});

const TagRow = styled.div({
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  alignItems: "center",
});

const IconRow = styled.div({
  display: "flex",
  gap: 24,
  alignItems: "flex-start",
});

const IconDemo = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
});

const IconLabel = styled.span(({ theme }) => ({
  fontSize: 12,
  color: theme.colors.sysTextSecondary,
}));

const StageGrid = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: 12,
  padding: 24,
  backgroundColor: theme.colors.sysBackgroundAlternative,
  borderRadius: 8,
  marginTop: 16,
}));

const StageRow = styled.div({
  display: "flex",
  alignItems: "center",
  gap: 24,
});

const StageName = styled.code(({ theme }) => ({
  fontSize: 13,
  color: theme.colors.sysTextSecondary,
  fontFamily: "monospace",
  minWidth: 140,
}));
