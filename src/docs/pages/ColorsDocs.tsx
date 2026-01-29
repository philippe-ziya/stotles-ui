// Color tokens documentation page

import { useState } from "react";
import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import Tabs from "components/tabs/Tabs";
import { lightTheme } from "styles/theme";

// --- Utility functions ---

function hexToRgba(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, 1)`;
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    console.error("Failed to copy:", err);
  }
}

// --- Color data ---

type ColorToken = {
  name: string;
  value: string;
  description?: string;
};

type ColorGroup = {
  title: string;
  colors: ColorToken[];
};

const semanticColors: ColorGroup[] = [
  {
    title: "Primary",
    colors: [
      { name: "sysPrimaryDefault", value: lightTheme.colors.sysPrimaryDefault, description: "Primary interactive color" },
      { name: "sysPrimaryHover", value: lightTheme.colors.sysPrimaryHover, description: "Primary hover state" },
      { name: "sysPrimaryPressed", value: lightTheme.colors.sysPrimaryPressed, description: "Primary pressed state" },
      { name: "sysPrimarySubtle", value: lightTheme.colors.sysPrimarySubtle, description: "Subtle primary background" },
      { name: "sysPrimarySubtleAlt", value: lightTheme.colors.sysPrimarySubtleAlt, description: "Alternative subtle primary" },
    ],
  },
  {
    title: "Text",
    colors: [
      { name: "sysTextDefault", value: lightTheme.colors.sysTextDefault, description: "Default text color" },
      { name: "sysTextSecondary", value: lightTheme.colors.sysTextSecondary, description: "Secondary text color" },
      { name: "sysTextInactive", value: lightTheme.colors.sysTextInactive, description: "Inactive/disabled text" },
      { name: "sysTextPlaceholder", value: lightTheme.colors.sysTextPlaceholder, description: "Placeholder text" },
      { name: "sysTextWhite", value: lightTheme.colors.sysTextWhite, description: "White text on dark backgrounds" },
      { name: "sysTextBlack", value: lightTheme.colors.sysTextBlack, description: "Black text" },
    ],
  },
  {
    title: "Background",
    colors: [
      { name: "sysBackgroundDefault", value: lightTheme.colors.sysBackgroundDefault, description: "Default background" },
      { name: "sysBackgroundAlternative", value: lightTheme.colors.sysBackgroundAlternative, description: "Alternative background" },
      { name: "sysBackgroundInactive", value: lightTheme.colors.sysBackgroundInactive, description: "Inactive state background" },
      { name: "sysBackgroundInverse", value: lightTheme.colors.sysBackgroundInverse, description: "Inverse/dark background" },
      { name: "sysBackgroundOverlay", value: lightTheme.colors.sysBackgroundOverlay, description: "Modal overlay background" },
    ],
  },
  {
    title: "Border",
    colors: [
      { name: "sysBorderDecorative", value: lightTheme.colors.sysBorderDecorative, description: "Decorative borders" },
      { name: "sysBorderFunctional", value: lightTheme.colors.sysBorderFunctional, description: "Functional borders" },
      { name: "sysBorderInverse", value: lightTheme.colors.sysBorderInverse, description: "Borders on dark backgrounds" },
    ],
  },
  {
    title: "Success",
    colors: [
      { name: "sysSuccessDefault", value: lightTheme.colors.sysSuccessDefault, description: "Success state" },
      { name: "sysSuccessHover", value: lightTheme.colors.sysSuccessHover, description: "Success hover" },
      { name: "sysSuccessPressed", value: lightTheme.colors.sysSuccessPressed, description: "Success pressed" },
      { name: "sysSuccessSubtle", value: lightTheme.colors.sysSuccessSubtle, description: "Subtle success background" },
      { name: "sysSuccessSubtleAlt", value: lightTheme.colors.sysSuccessSubtleAlt },
    ],
  },
  {
    title: "Destructive",
    colors: [
      { name: "sysDestructiveDefault", value: lightTheme.colors.sysDestructiveDefault, description: "Destructive/error state" },
      { name: "sysDestructiveHover", value: lightTheme.colors.sysDestructiveHover, description: "Destructive hover" },
      { name: "sysDestructivePressed", value: lightTheme.colors.sysDestructivePressed, description: "Destructive pressed" },
      { name: "sysDestructiveSubtle", value: lightTheme.colors.sysDestructiveSubtle, description: "Subtle destructive background" },
      { name: "sysDestructiveSubtleAlt", value: lightTheme.colors.sysDestructiveSubtleAlt },
    ],
  },
  {
    title: "Warning",
    colors: [
      { name: "sysWarningDefault", value: lightTheme.colors.sysWarningDefault, description: "Warning state" },
      { name: "sysWarningHover", value: lightTheme.colors.sysWarningHover, description: "Warning hover" },
      { name: "sysWarningPressed", value: lightTheme.colors.sysWarningPressed, description: "Warning pressed" },
      { name: "sysWarningSubtle", value: lightTheme.colors.sysWarningSubtle, description: "Subtle warning background" },
      { name: "sysWarningSubtleAlt", value: lightTheme.colors.sysWarningSubtleAlt },
    ],
  },
  {
    title: "Info",
    colors: [
      { name: "sysInfoDefault", value: lightTheme.colors.sysInfoDefault, description: "Informational state" },
      { name: "sysInfoHover", value: lightTheme.colors.sysInfoHover, description: "Info hover" },
      { name: "sysInfoPressed", value: lightTheme.colors.sysInfoPressed, description: "Info pressed" },
      { name: "sysInfoSubtle", value: lightTheme.colors.sysInfoSubtle, description: "Subtle info background" },
      { name: "sysInfoSubtleAlt", value: lightTheme.colors.sysInfoSubtleAlt },
    ],
  },
  {
    title: "Status",
    colors: [
      { name: "sysStatusPositive", value: lightTheme.colors.sysStatusPositive, description: "Positive status indicator" },
      { name: "sysStatusNegative", value: lightTheme.colors.sysStatusNegative, description: "Negative status indicator" },
      { name: "sysStatusInProgress", value: lightTheme.colors.sysStatusInProgress, description: "In-progress status" },
    ],
  },
  {
    title: "Signal",
    colors: [
      { name: "sysSignalDefault", value: lightTheme.colors.sysSignalDefault, description: "Default signal" },
      { name: "sysSignalKeyword", value: lightTheme.colors.sysSignalKeyword, description: "Keyword highlight" },
      { name: "sysSignalCompetitor", value: lightTheme.colors.sysSignalCompetitor, description: "Competitor signal" },
      { name: "sysSignalPartner", value: lightTheme.colors.sysSignalPartner, description: "Partner signal" },
      { name: "sysSignalBuyer", value: lightTheme.colors.sysSignalBuyer, description: "Buyer signal" },
    ],
  },
  {
    title: "Brand",
    colors: [
      { name: "sysBrandBlueDefault", value: lightTheme.colors.sysBrandBlueDefault },
      { name: "sysBrandBlueComplimentary", value: lightTheme.colors.sysBrandBlueComplimentary },
      { name: "sysBrandYellowDefault", value: lightTheme.colors.sysBrandYellowDefault },
      { name: "sysBrandYellowComplimentary", value: lightTheme.colors.sysBrandYellowComplimentary },
      { name: "sysBrandRedDefault", value: lightTheme.colors.sysBrandRedDefault },
      { name: "sysBrandRedComplimentary", value: lightTheme.colors.sysBrandRedComplimentary },
      { name: "sysBrandPurpleDefault", value: lightTheme.colors.sysBrandPurpleDefault },
      { name: "sysBrandPurpleComplimentary", value: lightTheme.colors.sysBrandPurpleComplimentary },
      { name: "sysBrandNavyDefault", value: lightTheme.colors.sysBrandNavyDefault },
      { name: "sysBrandNavyComplimentary", value: lightTheme.colors.sysBrandNavyComplimentary },
    ],
  },
];

const primitiveColors: ColorGroup[] = [
  {
    title: "Blues",
    colors: [
      { name: "blue25", value: lightTheme.colors.blue25 },
      { name: "blue50", value: lightTheme.colors.blue50 },
      { name: "blue100", value: lightTheme.colors.blue100 },
      { name: "blue200", value: lightTheme.colors.blue200 },
      { name: "blue300", value: lightTheme.colors.blue300 },
      { name: "blue400", value: lightTheme.colors.blue400 },
      { name: "blue500", value: lightTheme.colors.blue500 },
      { name: "blue600", value: lightTheme.colors.blue600 },
      { name: "blue700", value: lightTheme.colors.blue700 },
      { name: "blue800", value: lightTheme.colors.blue800 },
      { name: "blue900", value: lightTheme.colors.blue900 },
    ],
  },
  {
    title: "Greys",
    colors: [
      { name: "grey10", value: lightTheme.colors.grey10 },
      { name: "grey25", value: lightTheme.colors.grey25 },
      { name: "grey50", value: lightTheme.colors.grey50 },
      { name: "grey100", value: lightTheme.colors.grey100 },
      { name: "grey200", value: lightTheme.colors.grey200 },
      { name: "grey300", value: lightTheme.colors.grey300 },
      { name: "grey400", value: lightTheme.colors.grey400 },
      { name: "grey500", value: lightTheme.colors.grey500 },
      { name: "grey600", value: lightTheme.colors.grey600 },
      { name: "grey700", value: lightTheme.colors.grey700 },
      { name: "grey800", value: lightTheme.colors.grey800 },
      { name: "grey900", value: lightTheme.colors.grey900 },
      { name: "grey1000", value: lightTheme.colors.grey1000 },
    ],
  },
  {
    title: "Reds",
    colors: [
      { name: "red50", value: lightTheme.colors.red50 },
      { name: "red100", value: lightTheme.colors.red100 },
      { name: "red200", value: lightTheme.colors.red200 },
      { name: "red300", value: lightTheme.colors.red300 },
      { name: "red400", value: lightTheme.colors.red400 },
      { name: "red500", value: lightTheme.colors.red500 },
      { name: "red600", value: lightTheme.colors.red600 },
      { name: "red700", value: lightTheme.colors.red700 },
      { name: "red800", value: lightTheme.colors.red800 },
      { name: "red900", value: lightTheme.colors.red900 },
    ],
  },
  {
    title: "Greens",
    colors: [
      { name: "green50", value: lightTheme.colors.green50 },
      { name: "green100", value: lightTheme.colors.green100 },
      { name: "green200", value: lightTheme.colors.green200 },
      { name: "green300", value: lightTheme.colors.green300 },
      { name: "green400", value: lightTheme.colors.green400 },
      { name: "green500", value: lightTheme.colors.green500 },
      { name: "green600", value: lightTheme.colors.green600 },
      { name: "green700", value: lightTheme.colors.green700 },
      { name: "green800", value: lightTheme.colors.green800 },
      { name: "green900", value: lightTheme.colors.green900 },
    ],
  },
  {
    title: "Yellows",
    colors: [
      { name: "yellow50", value: lightTheme.colors.yellow50 },
      { name: "yellow100", value: lightTheme.colors.yellow100 },
      { name: "yellow200", value: lightTheme.colors.yellow200 },
      { name: "yellow300", value: lightTheme.colors.yellow300 },
      { name: "yellow400", value: lightTheme.colors.yellow400 },
      { name: "yellow500", value: lightTheme.colors.yellow500 },
      { name: "yellow600", value: lightTheme.colors.yellow600 },
      { name: "yellow700", value: lightTheme.colors.yellow700 },
      { name: "yellow800", value: lightTheme.colors.yellow800 },
      { name: "yellow900", value: lightTheme.colors.yellow900 },
    ],
  },
  {
    title: "Navies",
    colors: [
      { name: "navy50", value: lightTheme.colors.navy50 },
      { name: "navy100", value: lightTheme.colors.navy100 },
      { name: "navy200", value: lightTheme.colors.navy200 },
      { name: "navy300", value: lightTheme.colors.navy300 },
      { name: "navy400", value: lightTheme.colors.navy400 },
      { name: "navy500", value: lightTheme.colors.navy500 },
      { name: "navy600", value: lightTheme.colors.navy600 },
      { name: "navy700", value: lightTheme.colors.navy700 },
      { name: "navy800", value: lightTheme.colors.navy800 },
      { name: "navy900", value: lightTheme.colors.navy900 },
    ],
  },
  {
    title: "Purples",
    colors: [
      { name: "purple50", value: lightTheme.colors.purple50 },
      { name: "purple100", value: lightTheme.colors.purple100 },
      { name: "purple200", value: lightTheme.colors.purple200 },
      { name: "purple300", value: lightTheme.colors.purple300 },
      { name: "purple400", value: lightTheme.colors.purple400 },
      { name: "purple500", value: lightTheme.colors.purple500 },
      { name: "purple600", value: lightTheme.colors.purple600 },
      { name: "purple700", value: lightTheme.colors.purple700 },
      { name: "purple800", value: lightTheme.colors.purple800 },
    ],
  },
];

// --- Components ---

function ColorRow({ name, value, description }: ColorToken) {
  const [copiedField, setCopiedField] = useState<"hex" | "rgba" | null>(null);
  const rgba = hexToRgba(value);

  const handleCopy = async (text: string, field: "hex" | "rgba") => {
    await copyToClipboard(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <Row>
      <SwatchCell>
        <Swatch color={value} />
      </SwatchCell>
      <NameCell>
        <TokenName>{name}</TokenName>
      </NameCell>
      <ValueCell onClick={() => handleCopy(value, "hex")}>
        <CopyableValue copied={copiedField === "hex"}>
          {copiedField === "hex" ? "Copied!" : value}
        </CopyableValue>
      </ValueCell>
      <ValueCell onClick={() => handleCopy(rgba, "rgba")}>
        <CopyableValue copied={copiedField === "rgba"}>
          {copiedField === "rgba" ? "Copied!" : rgba}
        </CopyableValue>
      </ValueCell>
      <DescriptionCell>
        {description && <DescriptionText>{description}</DescriptionText>}
      </DescriptionCell>
    </Row>
  );
}

function ColorTable({ groups }: { groups: ColorGroup[] }) {
  return (
    <div>
      {groups.map((group) => (
        <GroupSection key={group.title}>
          <GroupTitle>{group.title}</GroupTitle>
          <Table>
            <thead>
              <tr>
                <Th style={{ width: 60 }}>Swatch</Th>
                <Th style={{ width: 240 }}>Token</Th>
                <Th style={{ width: 100 }}>Hex</Th>
                <Th style={{ width: 180 }}>RGBA</Th>
                <Th>Description</Th>
              </tr>
            </thead>
            <tbody>
              {group.colors.map((color) => (
                <ColorRow key={color.name} {...color} />
              ))}
            </tbody>
          </Table>
        </GroupSection>
      ))}
    </div>
  );
}

function ColorsDocs() {
  return (
    <div>
      <Text h1>Colors</Text>
      <Description>
        Color tokens for the Stotles Design System. Click any hex or RGBA value to copy it.
        Use semantic tokens (sys*) in your code for consistency and maintainability.
      </Description>

      <TabsWrapper>
        <Tabs
          defaultValue="semantic"
          items={[
            {
              key: "semantic",
              label: "Semantic",
              children: <ColorTable groups={semanticColors} />,
            },
            {
              key: "primitives",
              label: "Primitives",
              children: <ColorTable groups={primitiveColors} />,
            },
          ]}
        />
      </TabsWrapper>
    </div>
  );
}

export default ColorsDocs;

// --- Styles ---

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 32,
  maxWidth: 600,
  lineHeight: "170%",
}));

const TabsWrapper = styled.div({
  marginTop: 24,
});

const GroupSection = styled.section({
  marginBottom: 48,
});

const GroupTitle = styled.h2(({ theme }) => ({
  fontSize: 18,
  fontWeight: 600,
  marginBottom: 16,
  color: theme.colors.sysTextDefault,
  fontFamily: "Inter, sans-serif",
}));

const Table = styled.table(({ theme }) => ({
  width: "100%",
  borderCollapse: "collapse",
  fontFamily: "Inter, sans-serif",
  fontSize: 13,
}));

const Th = styled.th(({ theme }) => ({
  textAlign: "left",
  padding: "8px 12px",
  fontWeight: 500,
  color: theme.colors.sysTextSecondary,
  borderBottom: `1px solid ${theme.colors.sysBorderDecorative}`,
}));

const Row = styled.tr(({ theme }) => ({
  "&:hover": {
    backgroundColor: theme.colors.sysBackgroundAlternative,
  },
}));

const SwatchCell = styled.td({
  padding: "8px 12px",
});

const Swatch = styled.div<{ color: string }>(({ color, theme }) => ({
  width: 36,
  height: 36,
  borderRadius: 4,
  backgroundColor: color,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
}));

const NameCell = styled.td(({ theme }) => ({
  padding: "8px 12px",
}));

const TokenName = styled.code(({ theme }) => ({
  fontFamily: "Monaco, Consolas, monospace",
  fontSize: 12,
  color: theme.colors.sysTextDefault,
}));

const ValueCell = styled.td(({ theme }) => ({
  padding: "8px 12px",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: theme.colors.sysPrimarySubtle,
  },
}));

const CopyableValue = styled.code<{ copied: boolean }>(({ theme, copied }) => ({
  fontFamily: "Monaco, Consolas, monospace",
  fontSize: 12,
  color: copied ? theme.colors.sysSuccessDefault : theme.colors.sysTextSecondary,
  transition: "color 0.15s ease",
}));

const DescriptionCell = styled.td(({ theme }) => ({
  padding: "8px 12px",
}));

const DescriptionText = styled.span(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  fontSize: 12,
}));
