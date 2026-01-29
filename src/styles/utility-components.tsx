import React, { CSSProperties, forwardRef } from "react";
import styled, { CSSObject } from "@emotion/styled";
import { ColorProp, getColorFromTheme } from "styles/themes";

/**
 * A type alias that represents a subset of CSS properties.
 * This type is created by picking properties from the `CSSObject` type that are also present in `CSSProperties`.
 * It is useful for defining CSS-in-JS styles with a limited set of CSS properties.
 */
export type CSSObj = Pick<CSSObject, keyof CSSProperties>;

// All new text in the app will be wrapped in this component.
// TODO: add link styles
export type TextProps = {
  h1?: boolean;
  h2?: boolean;
  h3?: boolean;
  body?: boolean;
  description?: boolean;
  inline?: boolean;
  bold?: boolean;
  white?: boolean;
  color?: ColorProp;
  fontWeight?: "300" | "400" | "500" | "600" | "700" | "800";
  removeLineHeight?: boolean;
  center?: boolean;
  textTransform?: CSSProperties["textTransform"];
  ellipsis?: boolean;
  ellipsisMethod?: "whiteSpace" | "lineClamp"; // Only use line-clamp if there is no other option, since it's much jankier than white-space
  ellipsisLines?: number; // Used if ellipsisMethod is lineClamp
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  id?: string;
};

/**
 * A versatile text component that renders different HTML elements based on the provided props.
 *
 * @example
 * ```tsx
 * <Text h1 bold color="blue">
 *   This is a blue bold heading
 * </Text>
 * <Text body>
 *   This is body text
 * </Text>
 * ```
 */
export const Text = forwardRef<HTMLParagraphElement, TextProps>(
  ({ h1, h2, h3, inline, as, children, ...rest }: TextProps, ref) => {
    const getTextType = () => {
      if (as) return as;
      if (h1) return "h1";
      if (h2) return "h2";
      if (h3) return "h3";
      if (inline) return "span";
      return "p";
    };

    return (
      <StyledText ref={ref} as={getTextType()} h1={h1} h2={h2} h3={h3} {...rest}>
        {children}
      </StyledText>
    );
  },
);

const StyledText = styled.div<TextProps>(
  ({
    theme,
    h1,
    h2,
    h3,
    description,
    bold,
    white,
    color,
    fontWeight,
    removeLineHeight,
    center,
    textTransform,
    ellipsis,
    ellipsisMethod = "whiteSpace",
    ellipsisLines = 1,
  }) => ({
    whiteSpace: "pre-wrap",
    color: color
      ? getColorFromTheme(color, theme)
      : white
        ? theme.colors.sysTextWhite
        : theme.colors.sysTextDefault,
    fontFamily: "Inter, sans-serif",
    fontSize: 14,
    fontWeight: fontWeight ? fontWeight : bold ? 600 : 400,
    lineHeight: "157%",
    margin: 0,
    padding: 0,
    ...(textTransform && { textTransform }),
    ...(h1 && {
      fontSize: 24,
      fontWeight: 600,
      lineHeight: "133%",
    }),
    ...(h2 && {
      fontSize: 20,
      fontWeight: 600,
      lineHeight: "140%",
    }),
    ...(h3 && {
      fontSize: 16,
      fontWeight: 600,
      lineHeight: "150%",
    }),
    ...(description && {
      fontSize: 12,
      lineHeight: "166%",
    }),
    ...(removeLineHeight && { lineHeight: "0" }),
    ...(center && { textAlign: "center" }),
    ...(ellipsis && {
      overflow: "hidden",
      textOverflow: "ellipsis",
      ...(ellipsisMethod === "whiteSpace" && {
        whiteSpace: "nowrap",
      }),
      ...(ellipsisMethod === "lineClamp" && {
        display: "-webkit-box",
        lineClamp: `${ellipsisLines}`, // String since otherwise emotion incorrectly converts to px
        WebkitLineClamp: ellipsisLines,
        WebkitBoxOrient: "vertical",
        wordBreak: ellipsisLines === 1 ? "break-all" : "break-word", // Show as much as possible on one line, otherwise break normally
      }),
    }),
  }),
);

Text.displayName = StyledText.displayName;

type FlexProps = {
  justifyContent?: CSSProperties["justifyContent"];
  alignItems?: CSSProperties["alignItems"];
  flexDirection?: CSSProperties["flexDirection"];
  flexWrap?: CSSProperties["flexWrap"];
  textWrap?: CSSProperties["textWrap"];
  flexGrow?: CSSProperties["flexGrow"];
  alignSelf?: CSSProperties["alignSelf"];
  gap?: CSSProperties["gap"];
  width?: CSSProperties["width"];
  minWidth?: CSSProperties["minWidth"];
  height?: CSSProperties["height"];
  column?: boolean;
};

/**
 * A styled `div` component that provides flexible box layout properties.
 *
 * @example
 * ```tsx
 * <Flex justifyContent="center" alignItems="center" flexDirection="column">
 *   <ChildComponent />
 * </Flex>
 * ```
 */
export const Flex = styled.div<FlexProps>((props) => ({
  display: "flex",
  justifyContent: props.justifyContent || "",
  alignItems: props.alignItems || "",
  flexDirection: props.column ? "column" : props.flexDirection || "row",
  flexWrap: props.flexWrap || "nowrap",
  textWrap: props.textWrap,
  gap: props.gap,
  alignSelf: props.alignSelf || "auto",
  flexGrow: props.flexGrow || 0,
  width: props.width,
  minWidth: props.minWidth,
  height: props.height,
}));

type SpacerProps = {
  horizontal?: number | string;
  vertical?: number | string;
};
/**
 * A styled component that creates a spacer element with customizable
 * height and width. The spacer can be used to add vertical or horizontal
 * space between elements. Use flex or other layout where possible
 *
 * @example
 * // Usage example:
 * <Spacer vertical="10px" horizontal="20px" />
 *
 * @property {string | number} [vertical] - The height of the spacer.
 * @property {string | number} [horizontal] - The width of the spacer.
 *
 */
export const Spacer = styled.div<SpacerProps>((props) => ({
  height: props.vertical || 0,
  width: props.horizontal || 0,
}));
