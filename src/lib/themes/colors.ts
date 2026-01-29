// Color tokens extracted from theme.ts for direct imports
// Matches Figma Design Tokens v1.0

// --- Primitive Colors (deprecated - use semantic colors) ---

// Basics
export const white = "#FFFFFF";
export const black = "#000000";

// Blues
export const blue25 = "#F7FAFF";
export const blue50 = "#EDF3FF";
export const blue100 = "#CADBFE";
export const blue200 = "#9DBCFB";
export const blue300 = "#84AAFB";
export const blue400 = "#4F86FA";
export const blue500 = "#2569F9";
export const blue600 = "#074FE9";
export const blue700 = "#0644C6";
export const blue800 = "#04369F";
export const blue900 = "#032772";

// Greys
export const grey10 = "#F7F7F8";
export const grey25 = "#EEEFF1";
export const grey50 = "#E6E7EA";
export const grey100 = "#D5D8DD";
export const grey200 = "#B3B8C1";
export const grey300 = "#9299A6";
export const grey400 = "#707A8B";
export const grey500 = "#4F5A6F";
export const grey600 = "#2D3B54";
export const grey700 = "#263247";
export const grey800 = "#1F2839";
export const grey900 = "#171F2C";
export const grey1000 = "#10151E";

// Reds
export const red50 = "#FFEEF0";
export const red75 = "#FECDD1";
export const red100 = "#FECDD1";
export const red200 = "#FDABB3";
export const red300 = "#FB8994";
export const red400 = "#FA5766";
export const red500 = "#E9071C";
export const red600 = "#D10519";
export const red700 = "#BF1642";
export const red800 = "#A80514";
export const red900 = "#81040F";

// Greens
export const green50 = "#E5F5EB";
export const green100 = "#D5EEDD";
export const green200 = "#B3E1C2";
export const green300 = "#91D3A7";
export const green400 = "#6FC68B";
export const green500 = "#4DB870";
export const green600 = "#2BAB55";
export const green700 = "#249047";
export const green800 = "#1D743A";
export const green900 = "#0F3E1F";

// Yellows
export const yellow50 = "#FFFBF0";
export const yellow100 = "#FFF3D3";
export const yellow200 = "#FFECB6";
export const yellow300 = "#FFE498";
export const yellow400 = "#FFD86C";
export const yellow500 = "#FFC932";
export const yellow600 = "#FAB800";
export const yellow700 = "#D69E00";
export const yellow800 = "#9E7400";
export const yellow900 = "#423100";

// Navies
export const navy50 = "#E2E4F3";
export const navy100 = "#BDC2E5";
export const navy200 = "#8C94D1";
export const navy300 = "#707BC7";
export const navy400 = "#5B66BE";
export const navy500 = "#4753B3";
export const navy600 = "#464E8B";
export const navy700 = "#313A7E";
export const navy800 = "#272E63";
export const navy900 = "#1A1F42";

// Purples
export const purple50 = "#F2EFF9";
export const purple100 = "#D7CFED";
export const purple200 = "#C9BEE6";
export const purple300 = "#A18ED4";
export const purple400 = "#785DC1";
export const purple500 = "#6345B5";
export const purple600 = "#4732A8";
export const purple700 = "#473181";
export const purple800 = "#392767";

// --- Semantic Colors ---

// Primary
export const sysPrimaryDefault = blue500;
export const sysPrimaryHover = blue600;
export const sysPrimaryPressed = blue700;
export const sysPrimarySubtle = blue50;
export const sysPrimarySubtleAlt = blue100;

// Text
export const sysTextDefault = grey700;
export const sysTextSecondary = grey500;
export const sysTextInactive = grey300;
export const sysTextPlaceholder = grey400;
export const sysTextWhite = white;
export const sysTextBlack = black;

// Background
export const sysBackgroundDefault = white;
export const sysBackgroundAlternative = grey10;
export const sysBackgroundInactive = grey25;
export const sysBackgroundInverse = grey600;
export const sysBackgroundOverlay = grey900;

// Border
export const sysBorderDecorative = grey50;
export const sysBorderFunctional = grey400;
export const sysBorderInverse = white;

// Focus
export const sysFocusBr = blue900;

// Signals
export const sysSignalDefault = grey50;
export const sysSignalKeyword = blue100;
export const sysSignalCompetitor = red100;
export const sysSignalPartner = yellow200;
export const sysSignalBuyer = purple100;

// Success
export const sysSuccessDefault = green600;
export const sysSuccessHover = green700;
export const sysSuccessPressed = green800;
export const sysSuccessSubtle = green50;
export const sysSuccessSubtleAlt = green100;

// Destructive
export const sysDestructiveDefault = red500;
export const sysDestructiveHover = red600;
export const sysDestructivePressed = red800;
export const sysDestructiveSubtle = red50;
export const sysDestructiveSubtleAlt = red100;

// Warning
export const sysWarningDefault = yellow600;
export const sysWarningHover = yellow700;
export const sysWarningPressed = yellow800;
export const sysWarningSubtle = yellow50;
export const sysWarningSubtleAlt = yellow100;

// Info
export const sysInfoDefault = blue500;
export const sysInfoHover = blue600;
export const sysInfoPressed = blue700;
export const sysInfoSubtle = blue50;
export const sysInfoSubtleAlt = blue100;

// Status
export const sysStatusPositive = green500;
export const sysStatusNegative = red400;
export const sysStatusInProgress = yellow500;

// Brand
export const sysBrandBlueDefault = blue400;
export const sysBrandBlueComplimentary = blue200;
export const sysBrandYellowDefault = yellow400;
export const sysBrandYellowComplimentary = yellow500;
export const sysBrandRedDefault = red400;
export const sysBrandRedComplimentary = red700;
export const sysBrandPurpleDefault = purple400;
export const sysBrandPurpleComplimentary = purple600;
export const sysBrandNavyDefault = navy700;
export const sysBrandNavyComplimentary = navy200;

// Procurement stages
export const sysProcStagePipeline = "#00CCCC";
export const sysProcStagePreTender = "#FAB800";
export const sysProcStageStalePreTender = "#FF8001";
export const sysProcStageOpenTender = "#2BAB55";
export const sysProcStageClosedTender = "#E9071C";
export const sysProcStageCancelledTender = "#4F5A6F";
export const sysProcStageUnknownTender = "#9299A6";
export const sysProcStageAwardedContract = "#2569F9";
export const sysProcStageLive = "#7660BE";
export const sysProcStageExpiredContract = "#E900FF";
export const sysProcStageCancelledAward = "#4F5A6F";

// Charts
export const sysChart1 = blue500;
export const sysChart2 = blue300;
export const sysChart3 = blue100;
export const sysChart4 = blue600;
export const sysChart5 = blue800;

// Build pipeline
export const buildPipelineLight = "#EBFDFF";
export const buildPipelineDark = "#028992";

// Brand colors
export const hubspotOrange = "#ff7a59";
export const salesforceBlue = "#00A1E0";
