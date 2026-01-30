// Types and shared styled components for select family
//
// Portal Usage: We use Radix Portals to render dropdown content outside the DOM hierarchy.
// This prevents clipping in modals, scrollable containers, and overflow:hidden parents.
// If z-index issues arise, adjust the zIndex value rather than removing Portals.
//
// Custom Triggers: We use custom trigger components instead of the Button component because
// Select triggers have unique UX requirements: placeholder color differentiation, chevron
// rotation on open, and value display with truncation. Button's API doesn't cleanly support these.

import { ComponentPropsWithoutRef } from "react";
import styled from "@emotion/styled";
import * as SelectPrimitive from "@radix-ui/react-select";
import * as Popover from "@radix-ui/react-popover";
import { fadeInAndSlideUp, smoothTransition } from "styles/animations";

// --- Types ---

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface BaseSelectProps
  extends Omit<ComponentPropsWithoutRef<typeof SelectPrimitive.Root>, "children" | "value" | "onValueChange"> {
  placeholder?: string;
  options: SelectOption[];
  disabled?: boolean;
  error?: boolean;
  fullWidth?: boolean;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom";
}

// --- Shared Styled Components ---

interface TriggerStyleProps {
  error?: boolean;
  fullWidth?: boolean;
  isDisabled?: boolean;
  hasValue?: boolean;
}

export const PopoverTrigger = styled.button<TriggerStyleProps>(
  ({ theme, error, fullWidth, isDisabled, hasValue }) => ({
    all: "unset",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    boxSizing: "border-box",
    fontFamily: theme.fontFamily,
    fontSize: theme.font.fontSize300,
    color: hasValue ? theme.colors.sysTextDefault : theme.colors.sysTextPlaceholder,
    backgroundColor: isDisabled
      ? theme.colors.sysBackgroundInactive
      : theme.colors.sysBackgroundDefault,
    border: `1px solid ${error ? theme.colors.sysDestructiveDefault : theme.colors.sysBorderDecorative}`,
    borderRadius: 4,
    cursor: isDisabled ? "not-allowed" : "pointer",
    transition: "border-color 0.2s, background-color 0.2s",
    width: fullWidth ? "100%" : "auto",
    minWidth: 180,
    height: 32,
    padding: "0 12px",

    ...(!isDisabled && {
      "&:hover": {
        borderColor: error
          ? theme.colors.sysDestructiveHover
          : theme.colors.sysPrimaryHover,
      },
      "&:focus-visible": {
        outline: `2px solid ${error ? theme.colors.sysDestructiveSubtleAlt : theme.colors.sysPrimarySubtleAlt}`,
        outlineOffset: 1,
      },
      "&[data-state='open']": {
        borderColor: error
          ? theme.colors.sysDestructiveDefault
          : theme.colors.sysPrimaryDefault,
      },
    }),

    ...(isDisabled && {
      color: theme.colors.sysTextInactive,
      borderColor: theme.colors.sysBorderDecorative,
    }),
  })
);

export const MultiSelectTrigger = styled.button<TriggerStyleProps>(
  ({ theme, error, fullWidth, isDisabled, hasValue }) => ({
    all: "unset",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    boxSizing: "border-box",
    fontFamily: theme.fontFamily,
    fontSize: theme.font.fontSize300,
    color: hasValue ? theme.colors.sysTextDefault : theme.colors.sysTextPlaceholder,
    backgroundColor: isDisabled
      ? theme.colors.sysBackgroundInactive
      : theme.colors.sysBackgroundDefault,
    border: `1px solid ${error ? theme.colors.sysDestructiveDefault : theme.colors.sysBorderDecorative}`,
    borderRadius: 4,
    cursor: isDisabled ? "not-allowed" : "pointer",
    transition: smoothTransition,
    width: fullWidth ? "100%" : "auto",
    minWidth: 180,
    minHeight: 32,
    padding: "4px 12px",

    ...(!isDisabled && {
      "&:hover": {
        borderColor: error
          ? theme.colors.sysDestructiveHover
          : theme.colors.sysPrimaryHover,
      },
      "&:focus-visible": {
        outline: `2px solid ${error ? theme.colors.sysDestructiveSubtleAlt : theme.colors.sysPrimarySubtleAlt}`,
        outlineOffset: 1,
      },
      "&[data-state='open']": {
        borderColor: error
          ? theme.colors.sysDestructiveDefault
          : theme.colors.sysPrimaryDefault,
      },
    }),

    ...(isDisabled && {
      color: theme.colors.sysTextInactive,
      borderColor: theme.colors.sysBorderDecorative,
    }),
  })
);

export const TriggerText = styled.span({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

interface IconWrapperProps {
  isOpen?: boolean;
  isDisabled?: boolean;
}

export const IconWrapper = styled.span<IconWrapperProps>(({ theme, isOpen, isDisabled }) => ({
  display: "flex",
  alignItems: "center",
  color: isDisabled ? theme.colors.sysTextInactive : theme.colors.sysTextSecondary,
  transition: "transform 0.2s",
  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
}));

export const PopoverContent = styled(Popover.Content)(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
  borderRadius: 4,
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  overflow: "hidden",
  zIndex: 1000,
  animation: `${fadeInAndSlideUp} 0.15s ease-out`,
  minWidth: "var(--radix-popover-trigger-width)",
  maxHeight: 320,
  outline: "none",
}));

interface PopoverItemProps {
  selected?: boolean;
  focused?: boolean;
  isDisabled?: boolean;
}

export const PopoverItem = styled.div<PopoverItemProps>(
  ({ theme, selected, focused, isDisabled }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 4,
    fontFamily: theme.fontFamily,
    fontSize: theme.font.fontSize300,
    color: isDisabled ? theme.colors.sysTextInactive : theme.colors.sysTextDefault,
    cursor: isDisabled ? "not-allowed" : "pointer",
    outline: "none",
    userSelect: "none",
    transition: "background-color 0.15s",

    ...(selected && {
      fontWeight: theme.font.fontWeightMedium,
    }),

    ...((focused || selected) && !isDisabled && {
      backgroundColor: theme.colors.sysPrimarySubtle,
    }),

    "&:focus-visible": {
      backgroundColor: theme.colors.sysPrimarySubtle,
    },
  })
);

export const MultiSelectItem = styled.div<PopoverItemProps>(
  ({ theme, selected, focused, isDisabled }) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 4,
    fontFamily: theme.fontFamily,
    fontSize: theme.font.fontSize300,
    color: isDisabled ? theme.colors.sysTextInactive : theme.colors.sysTextDefault,
    cursor: isDisabled ? "not-allowed" : "pointer",
    outline: "none",
    userSelect: "none",
    transition: smoothTransition,

    ...(selected && {
      backgroundColor: theme.colors.sysPrimarySubtle,
    }),

    ...(focused && !isDisabled && {
      backgroundColor: theme.colors.sysPrimarySubtle,
    }),

    "&:hover:not([aria-disabled='true'])": {
      backgroundColor: theme.colors.sysPrimarySubtle,
    },
  })
);

export const SearchInput = styled.input(({ theme }) => ({
  width: "100%",
  padding: "8px 12px",
  border: "none",
  borderBottom: `1px solid ${theme.colors.sysBorderDecorative}`,
  fontFamily: theme.fontFamily,
  fontSize: theme.font.fontSize300,
  color: theme.colors.sysTextDefault,
  backgroundColor: theme.colors.sysBackgroundDefault,
  outline: "none",
  boxSizing: "border-box",

  "&::placeholder": {
    color: theme.colors.sysTextPlaceholder,
  },
}));

export const ItemList = styled.div({
  padding: 4,
  maxHeight: 260,
  overflowY: "auto",
});

export const CheckIcon = styled.span(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  color: theme.colors.sysPrimaryDefault,
}));

export const EmptyText = styled.span(({ theme }) => ({
  display: "block",
  padding: "8px 12px",
  color: theme.colors.sysTextSecondary,
  fontSize: theme.font.fontSize300,
}));

// --- Multi-select tag styles ---

export const TagsWrapper = styled.div({
  display: "flex",
  flexWrap: "wrap",
  gap: 4,
  flex: 1,
  minWidth: 0,
});

export const SelectTag = styled.span(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  padding: "2px 6px",
  borderRadius: 4,
  backgroundColor: theme.colors.sysPrimarySubtle,
  color: theme.colors.sysTextDefault,
  fontSize: theme.font.fontSize200,
  fontWeight: theme.font.fontWeightMedium,
  maxWidth: 150,
  transition: smoothTransition,

  "& > span": {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
}));

export const TagRemoveButton = styled.button(({ theme }) => ({
  all: "unset",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  borderRadius: 2,
  color: theme.colors.sysTextSecondary,
  transition: smoothTransition,
  flexShrink: 0,

  "&:hover:not(:disabled)": {
    color: theme.colors.sysTextDefault,
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
  },
}));
