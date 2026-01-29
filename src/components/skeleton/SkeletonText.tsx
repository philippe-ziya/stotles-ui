import { ElementType } from "react";
import { Theme } from "@emotion/react";
import styled from "@emotion/styled";

import { pulseOpacity } from "styles/animations";

type SkeletonVariant = "rounded" | "rectangular";

type SkeletonTextProps = {
  variant?: SkeletonVariant;
  width: string;
  fontSize?: number;
  lineHeight?: number;
  backgroundColor?: keyof Theme["colors"];
  animationDelayMs?: number;
  customSpacing?: boolean;
  as?: ElementType;
};

/**
 * @param variant - The shape of the skeleton
 * @param width - The width of the skeleton
 * @param fontSize - Set to the font size of the text you are replacing
 * @param lineHeight - Set to the line height of the text you are replacing (d)
 * @param backgroundColor - Colour from {@link Theme.colors}
 * @param customSpacing - If true, disables the internal margin to allow custom spacing via parent layout

 */
const SkeletonText = styled.div<SkeletonTextProps>(
  ({
    variant = "rounded",
    theme,
    width,
    fontSize = 14,
    lineHeight = 1.57,
    backgroundColor = "grey50",
    animationDelayMs = 0,
    as,
    customSpacing = false,
  }) => ({
    animation: `${pulseOpacity} 2s infinite`,
    animationDelay: `${animationDelayMs}ms`,
    backgroundColor: theme.colors[backgroundColor],
    borderRadius: variant === "rounded" ? "9999px" : "6px", // Not using 100% as we just want rounded corners, not an oval
    height: fontSize,
    margin: customSpacing
      ? 0
      : `${(fontSize * lineHeight - fontSize) / 2}px 0${as === "span" ? " 0 0" : ""}`, // Disable bottom margin if it's a span
    width,
    ...(as === "span" && {
      display: "inline-block",
      verticalAlign: "text-bottom",
    }),
  }),
);

export default SkeletonText;
