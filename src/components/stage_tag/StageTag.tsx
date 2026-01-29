// Base stage tag component with icon + label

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

const StageTagInternal = (
  { icon, label, backgroundColor, ...props }: StageTagProps,
  ref: React.Ref<HTMLSpanElement>
) => {
  return (
    <Wrapper ref={ref} $backgroundColor={backgroundColor} {...props}>
      <IconWrapper>{icon}</IconWrapper>
      <Label>{label}</Label>
    </Wrapper>
  );
};

const StageTag = forwardRef(StageTagInternal);
StageTag.displayName = "StageTag";

export { StageTag };

// --- Styled Components ---

interface WrapperProps {
  $backgroundColor: string;
}

const Wrapper = styled.span<WrapperProps>(({ $backgroundColor }) => ({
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
