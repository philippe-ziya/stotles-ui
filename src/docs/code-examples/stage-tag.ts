// StageTag component code examples

export const stageTagExamples = {
  leadProgress: `import { LeadStageTag } from 'components/stage_tag';

function Example() {
  return (
    <>
      <LeadStageTag stage="to_engage" />
      <LeadStageTag stage="nurturing" />
      <LeadStageTag stage="meeting_booked" />
    </>
  );
}`,

  leadTerminal: `import { LeadStageTag } from 'components/stage_tag';

function Example() {
  return (
    <>
      <LeadStageTag stage="bid_created" />
      <LeadStageTag stage="disqualified" />
      <LeadStageTag stage="won" />
      <LeadStageTag stage="lost" />
    </>
  );
}`,

  bidProgress: `import { BidStageTag } from 'components/stage_tag';

function Example() {
  return (
    <>
      <BidStageTag stage="to_qualify" />
      <BidStageTag stage="to_bid" />
      <BidStageTag stage="bid_submitted" />
    </>
  );
}`,

  bidTerminal: `import { BidStageTag } from 'components/stage_tag';

function Example() {
  return (
    <>
      <BidStageTag stage="no_bid" />
      <BidStageTag stage="won" />
      <BidStageTag stage="lost" />
    </>
  );
}`,

  progressIcon: `import { StageProgressIcon } from 'components/stage_tag';

function Example() {
  return (
    <>
      <StageProgressIcon progress={0.25} color="#00DFDF" size={24} />
      <StageProgressIcon progress={0.5} color="#9E01FF" size={24} />
      <StageProgressIcon progress={0.75} color="#FFCA09" size={24} />
      <StageProgressIcon progress={1} color="#0070E0" size={24} />
    </>
  );
}`,

  customStage: `import { StageTag, StageProgressIcon } from 'components/stage_tag';
import UIcon from 'lib/icons/untitled_ui/UIcon';

function Example() {
  return (
    <>
      {/* Progress-based custom stage */}
      <StageTag
        label="Custom Stage"
        backgroundColor="#FFF0FF"
        icon={<StageProgressIcon progress={0.5} color="#FF00FF" />}
      />

      {/* Icon-based custom stage */}
      <StageTag
        label="Review Required"
        backgroundColor="#FFF5E6"
        icon={<UIcon icon="alertCircle" size={12} color="#FF8000" />}
      />
    </>
  );
}`,
};
