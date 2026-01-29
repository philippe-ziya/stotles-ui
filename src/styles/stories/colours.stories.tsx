import React from "react";
import { useTheme } from "@emotion/react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";

import { Flex, Text } from "../utility-components";

const ColourPill = ({ name, colour }: { name: string; colour: string }) => {
  return (
    <PillWrapper>
      <Flex alignItems="center" gap={16}>
        <Colour colour={colour} />
        <Text body>{name}</Text>
      </Flex>
    </PillWrapper>
  );
};

const ColourPalette = () => {
  const theme = useTheme();

  return (
    <Wrapper>
      <Text h1>Stotles Colour Palette</Text>
      <div>
        <Text h2>System</Text>
        <ColoursGrid columns={14}>
          <Column>
            <Text h3>Brand</Text>
            <ColourPill name="sysBrandBlueDefault" colour={theme.colors.sysBrandBlueDefault} />
            <ColourPill
              name="sysBrandBlueComplimentary"
              colour={theme.colors.sysBrandBlueComplimentary}
            />
            <ColourPill name="sysBrandYellowDefault" colour={theme.colors.sysBrandYellowDefault} />
            <ColourPill
              name="sysBrandYellowComplimentary"
              colour={theme.colors.sysBrandYellowComplimentary}
            />
            <ColourPill name="sysBrandRedDefault" colour={theme.colors.sysBrandRedDefault} />
            <ColourPill
              name="sysBrandRedComplimentary"
              colour={theme.colors.sysBrandRedComplimentary}
            />
            <ColourPill name="sysBrandPurpleDefault" colour={theme.colors.sysBrandPurpleDefault} />
            <ColourPill
              name="sysBrandPurpleComplimentary"
              colour={theme.colors.sysBrandPurpleComplimentary}
            />
            <ColourPill name="sysBrandNavyDefault" colour={theme.colors.sysBrandNavyDefault} />
            <ColourPill
              name="sysBrandNavyComplimentary"
              colour={theme.colors.sysBrandNavyComplimentary}
            />
          </Column>
          <Column>
            <Text h3>Primary</Text>
            <ColourPill name="sysPrimaryDefault" colour={theme.colors.sysPrimaryDefault} />
            <ColourPill name="sysPrimaryHover" colour={theme.colors.sysPrimaryHover} />
            <ColourPill name="sysPrimaryPressed" colour={theme.colors.sysPrimaryPressed} />
            <ColourPill name="sysPrimarySubtle" colour={theme.colors.sysPrimarySubtle} />
            <ColourPill name="sysPrimarySubtleAlt" colour={theme.colors.sysPrimarySubtleAlt} />
          </Column>
          <Column>
            <Text h3>Text</Text>
            {/* In the design system this is sys-text-primary */}
            <ColourPill name="sysTextDefault" colour={theme.colors.sysTextDefault} />
            <ColourPill name="sysTextSecondary" colour={theme.colors.sysTextSecondary} />
            <ColourPill name="sysTextInactive" colour={theme.colors.sysTextInactive} />
            <ColourPill name="sysTextPlaceholder" colour={theme.colors.sysTextPlaceholder} />
            <ColourPill name="sysTextWhite" colour={theme.colors.sysTextWhite} />
            <ColourPill name="sysTextBlack" colour={theme.colors.sysTextBlack} />
          </Column>
          <Column>
            <Text h3>Background</Text>
            <ColourPill name="sysBackgroundDefault" colour={theme.colors.sysBackgroundDefault} />
            <ColourPill
              name="sysBackgroundAlternative"
              colour={theme.colors.sysBackgroundAlternative}
            />
            <ColourPill name="sysBackgroundInactive" colour={theme.colors.sysBackgroundInactive} />
            <ColourPill name="sysBackgroundInverse" colour={theme.colors.sysBackgroundInverse} />
            <ColourPill name="sysBackgroundOverlay" colour={theme.colors.sysBackgroundOverlay} />
          </Column>
          <Column>
            <Text h3>Border</Text>
            <ColourPill name="sysBorderDecorative" colour={theme.colors.sysBorderDecorative} />
            <ColourPill name="sysBorderFunctional" colour={theme.colors.sysBorderFunctional} />
            <ColourPill name="sysBorderInverse" colour={theme.colors.sysBorderInverse} />
          </Column>
          <Column>
            <Text h3>Focus</Text>
            <ColourPill name="sysFocusBr" colour={theme.colors.sysFocusBr} />
          </Column>
          <Column>
            <Text h3>Signal</Text>
            <ColourPill name="sysSignalDefault" colour={theme.colors.sysSignalDefault} />
            <ColourPill name="sysSignalKeyword" colour={theme.colors.sysSignalKeyword} />
            <ColourPill name="sysSignalCompetitor" colour={theme.colors.sysSignalCompetitor} />
            <ColourPill name="sysSignalPartner" colour={theme.colors.sysSignalPartner} />
            <ColourPill name="sysSignalBuyer" colour={theme.colors.sysSignalBuyer} />
          </Column>
          <Column>
            <Text h3>Success</Text>
            <ColourPill name="sysSuccessDefault" colour={theme.colors.sysSuccessDefault} />
            <ColourPill name="sysSuccessHover" colour={theme.colors.sysSuccessHover} />
            <ColourPill name="sysSuccessPressed" colour={theme.colors.sysSuccessPressed} />
            <ColourPill name="sysSuccessSubtle" colour={theme.colors.sysSuccessSubtle} />
            <ColourPill name="sysSuccessSubtleAlt" colour={theme.colors.sysSuccessSubtleAlt} />
          </Column>
          <Column>
            <Text h3>Destructive</Text>
            <ColourPill name="sysDestructiveDefault" colour={theme.colors.sysDestructiveDefault} />
            <ColourPill name="sysDestructiveHover" colour={theme.colors.sysDestructiveHover} />
            <ColourPill name="sysDestructivePressed" colour={theme.colors.sysDestructivePressed} />
            <ColourPill name="sysDestructiveSubtle" colour={theme.colors.sysDestructiveSubtle} />
            <ColourPill
              name="sysDestructiveSubtleAlt"
              colour={theme.colors.sysDestructiveSubtleAlt}
            />
          </Column>
          <Column>
            <Text h3>Warning</Text>
            <ColourPill name="sysWarningDefault" colour={theme.colors.sysWarningDefault} />
            <ColourPill name="sysWarningHover" colour={theme.colors.sysWarningHover} />
            <ColourPill name="sysWarningPressed" colour={theme.colors.sysWarningPressed} />
            <ColourPill name="sysWarningSubtle" colour={theme.colors.sysWarningSubtle} />
            <ColourPill name="sysWarningSubtleAlt" colour={theme.colors.sysWarningSubtleAlt} />
          </Column>
          <Column>
            <Text h3>Info</Text>
            <ColourPill name="sysInfoDefault" colour={theme.colors.sysInfoDefault} />
            <ColourPill name="sysInfoHover" colour={theme.colors.sysInfoHover} />
            <ColourPill name="sysInfoPressed" colour={theme.colors.sysInfoPressed} />
            <ColourPill name="sysInfoSubtle" colour={theme.colors.sysInfoSubtle} />
            <ColourPill name="sysInfoSubtleAlt" colour={theme.colors.sysInfoSubtleAlt} />
          </Column>
          <Column>
            <Text h3>Status</Text>
            <ColourPill name="sysStatusPositive" colour={theme.colors.sysStatusPositive} />
            <ColourPill name="sysStatusNegative" colour={theme.colors.sysStatusNegative} />
            <ColourPill name="sysStatusInProgress" colour={theme.colors.sysStatusInProgress} />
          </Column>
          <Column>
            <Text h3>Procurement Stages</Text>
            <ColourPill name="sysProcStagePipeline" colour={theme.colors.sysProcStagePipeline} />
            <ColourPill name="sysProcStagePreTender" colour={theme.colors.sysProcStagePreTender} />
            <ColourPill
              name="sysProcStageStalePreTender"
              colour={theme.colors.sysProcStageStalePreTender}
            />
            <ColourPill
              name="sysProcStageOpenTender"
              colour={theme.colors.sysProcStageOpenTender}
            />
            <ColourPill
              name="sysProcStageClosedTender"
              colour={theme.colors.sysProcStageClosedTender}
            />
            <ColourPill
              name="sysProcStageCancelledTender"
              colour={theme.colors.sysProcStageCancelledTender}
            />
            <ColourPill
              name="sysProcStageUnknownTender"
              colour={theme.colors.sysProcStageUnknownTender}
            />
            <ColourPill
              name="sysProcStageAwardedContract"
              colour={theme.colors.sysProcStageAwardedContract}
            />
            <ColourPill name="sysProcStageLive" colour={theme.colors.sysProcStageLive} />
            <ColourPill
              name="sysProcStageExpiredContract"
              colour={theme.colors.sysProcStageExpiredContract}
            />
            <ColourPill
              name="sysProcStageCancelledAward"
              colour={theme.colors.sysProcStageCancelledAward}
            />
          </Column>
          <Column>
            <Text h3>Chart</Text>
            <ColourPill name="sysChart1" colour={theme.colors.sysChart1} />
            <ColourPill name="sysChart2" colour={theme.colors.sysChart2} />
            <ColourPill name="sysChart3" colour={theme.colors.sysChart3} />
            <ColourPill name="sysChart4" colour={theme.colors.sysChart4} />
            <ColourPill name="sysChart5" colour={theme.colors.sysChart5} />
          </Column>
        </ColoursGrid>
      </div>
      <div>
        <Text h2>Primitives</Text>
        <ColoursGrid columns={8}>
          <Column>
            <Text h3>Blues</Text>
            <ColourPill name="blue25" colour={theme.colors.blue25} />
            <ColourPill name="blue50" colour={theme.colors.blue50} />
            <ColourPill name="blue100" colour={theme.colors.blue100} />
            <ColourPill name="blue200" colour={theme.colors.blue200} />
            <ColourPill name="blue300" colour={theme.colors.blue300} />
            <ColourPill name="blue400" colour={theme.colors.blue400} />
            <ColourPill name="blue500" colour={theme.colors.blue500} />
            <ColourPill name="blue600" colour={theme.colors.blue600} />
            <ColourPill name="blue700" colour={theme.colors.blue700} />
            <ColourPill name="blue800" colour={theme.colors.blue800} />
            <ColourPill name="blue900" colour={theme.colors.blue900} />
          </Column>
          <Column>
            <Text h3>Reds</Text>
            <ColourPill name="red50" colour={theme.colors.red50} />
            <ColourPill name="red100" colour={theme.colors.red100} />
            <ColourPill name="red200" colour={theme.colors.red200} />
            <ColourPill name="red300" colour={theme.colors.red300} />
            <ColourPill name="red400" colour={theme.colors.red400} />
            <ColourPill name="red500" colour={theme.colors.red500} />
            <ColourPill name="red600" colour={theme.colors.red600} />
            <ColourPill name="red700" colour={theme.colors.red700} />
            <ColourPill name="red800" colour={theme.colors.red800} />
            <ColourPill name="red900" colour={theme.colors.red900} />
          </Column>
          <Column>
            <Text h3>Yellows</Text>
            <ColourPill name="yellow50" colour={theme.colors.yellow50} />
            <ColourPill name="yellow100" colour={theme.colors.yellow100} />
            <ColourPill name="yellow200" colour={theme.colors.yellow200} />
            <ColourPill name="yellow300" colour={theme.colors.yellow300} />
            <ColourPill name="yellow400" colour={theme.colors.yellow400} />
            <ColourPill name="yellow500" colour={theme.colors.yellow500} />
            <ColourPill name="yellow600" colour={theme.colors.yellow600} />
            <ColourPill name="yellow700" colour={theme.colors.yellow700} />
            <ColourPill name="yellow800" colour={theme.colors.yellow800} />
            <ColourPill name="yellow900" colour={theme.colors.yellow900} />
          </Column>
          <Column>
            <Text h3>Navies</Text>
            <ColourPill name="navy50" colour={theme.colors.navy50} />
            <ColourPill name="navy100" colour={theme.colors.navy100} />
            <ColourPill name="navy200" colour={theme.colors.navy200} />
            <ColourPill name="navy300" colour={theme.colors.navy300} />
            <ColourPill name="navy400" colour={theme.colors.navy400} />
            <ColourPill name="navy500" colour={theme.colors.navy500} />
            <ColourPill name="navy600" colour={theme.colors.navy600} />
            <ColourPill name="navy700" colour={theme.colors.navy700} />
            <ColourPill name="navy800" colour={theme.colors.navy800} />
            <ColourPill name="navy900" colour={theme.colors.navy900} />
          </Column>
          <Column>
            <Text h3>Purples</Text>
            <ColourPill name="purple50" colour={theme.colors.purple50} />
            <ColourPill name="purple100" colour={theme.colors.purple100} />
            <ColourPill name="purple200" colour={theme.colors.purple200} />
            <ColourPill name="purple300" colour={theme.colors.purple300} />
            <ColourPill name="purple400" colour={theme.colors.purple400} />
            <ColourPill name="purple500" colour={theme.colors.purple500} />
            <ColourPill name="purple600" colour={theme.colors.purple600} />
            <ColourPill name="purple700" colour={theme.colors.purple700} />
            <ColourPill name="purple800" colour={theme.colors.purple800} />
          </Column>
          <Column>
            <Text h3>Greens</Text>
            <ColourPill name="green50" colour={theme.colors.green50} />
            <ColourPill name="green100" colour={theme.colors.green100} />
            <ColourPill name="green200" colour={theme.colors.green200} />
            <ColourPill name="green300" colour={theme.colors.green300} />
            <ColourPill name="green400" colour={theme.colors.green400} />
            <ColourPill name="green500" colour={theme.colors.green500} />
            <ColourPill name="green600" colour={theme.colors.green600} />
            <ColourPill name="green700" colour={theme.colors.green700} />
            <ColourPill name="green800" colour={theme.colors.green800} />
            <ColourPill name="green900" colour={theme.colors.green900} />
          </Column>
          <Column>
            <Text h3>Greys</Text>
            <ColourPill name="grey10" colour={theme.colors.grey10} />
            <ColourPill name="grey25" colour={theme.colors.grey25} />
            <ColourPill name="grey50" colour={theme.colors.grey50} />
            <ColourPill name="grey100" colour={theme.colors.grey100} />
            <ColourPill name="grey300" colour={theme.colors.grey300} />
            <ColourPill name="grey400" colour={theme.colors.grey400} />
            <ColourPill name="grey500" colour={theme.colors.grey500} />
            <ColourPill name="grey600" colour={theme.colors.grey600} />
            <ColourPill name="grey700" colour={theme.colors.grey700} />
            <ColourPill name="grey900" colour={theme.colors.grey900} />
            <ColourPill name="grey1000" colour={theme.colors.grey1000} />
          </Column>
          <Column>
            <Text h3>Other</Text>
            <ColourPill name="white" colour={theme.colors.white} />
            <ColourPill name="black" colour={theme.colors.black} />
          </Column>
        </ColoursGrid>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: 42,
});

const PillWrapper = styled.div(({ theme }) => ({
  boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.075)",
  width: 360,
  backgroundColor: theme.colors.grey10,
  borderRadius: 4,
  overflow: "hidden",
}));

const Colour = styled.div<{ colour: string }>(({ colour }) => ({
  backgroundColor: colour,
  width: 180,
  height: 32,
}));

const ColoursGrid = styled.div<{ columns: number }>(({ columns }) => ({
  padding: "12px 4px",
  marginTop: 8,
  display: "grid",
  gridTemplateColumns: `repeat(${columns}, 1fr)`,
  gap: 80,
  overflowX: "auto",
  scrollSnapType: "x mandatory",
  scrollPadding: "0 4px",
}));

const Column = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: 8,
  scrollSnapAlign: "start",
});

const meta: Meta<typeof ColourPalette> = {
  title: "Design System v4 / Colours",
  component: ColourPalette,
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof ColourPalette>;

export const Colours: Story = {};
