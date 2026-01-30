// Basic single-select dropdown
//
// This component uses Radix UI Select primitives which provide built-in keyboard navigation
// (Arrow keys, Enter, Space, Escape) and accessibility. No custom keyboard handling needed.
//
// Portal Usage: We use Radix Portal to render dropdown content outside the DOM hierarchy.
// This prevents clipping in modals, scrollable containers, and overflow:hidden parents.

import { ComponentPropsWithoutRef, Ref, forwardRef } from "react";
import styled from "@emotion/styled";
import * as SelectPrimitive from "@radix-ui/react-select";

import UIcon from "lib/icons/untitled_ui/UIcon";
import { fadeInAndSlideUp } from "styles/animations";
import { CheckIcon, type SelectOption, type BaseSelectProps } from "./shared";

// --- Types ---

export interface SelectProps extends Omit<BaseSelectProps, "align" | "side"> {
  value?: string;
  onValueChange?: (value: string) => void;
  defaultValue?: string;
  align?: ComponentPropsWithoutRef<typeof SelectPrimitive.Content>["align"];
  side?: ComponentPropsWithoutRef<typeof SelectPrimitive.Content>["side"];
}

// --- Component ---

const SelectInternal = (
  {
    placeholder = "Select an option",
    options,
    disabled,
    error,
    fullWidth,
    align = "start",
    side = "bottom",
    value,
    onValueChange,
    defaultValue,
    ...rest
  }: SelectProps,
  ref: Ref<HTMLButtonElement>
) => {
  return (
    <SelectPrimitive.Root
      disabled={disabled}
      value={value}
      onValueChange={onValueChange}
      defaultValue={defaultValue}
      {...rest}
    >
      <StyledTrigger ref={ref} error={error} fullWidth={fullWidth} aria-label="Select">
        <SelectPrimitive.Value placeholder={placeholder} />
        <StyledIcon>
          <UIcon icon="chevronDown" size={16} />
        </StyledIcon>
      </StyledTrigger>

      <SelectPrimitive.Portal>
        <StyledContent position="popper" align={align} side={side} sideOffset={4}>
          <StyledViewport>
            {options.map((option) => (
              <StyledItem key={option.value} value={option.value} disabled={option.disabled}>
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                <StyledItemIndicator>
                  <UIcon icon="checkOutlined" size={16} />
                </StyledItemIndicator>
              </StyledItem>
            ))}
          </StyledViewport>
        </StyledContent>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
};

const Select = forwardRef(SelectInternal);
Select.displayName = "Select";
export default Select;

// --- Styled Components ---

interface TriggerProps {
  error?: boolean;
  fullWidth?: boolean;
}

const StyledTrigger = styled(SelectPrimitive.Trigger)<TriggerProps>(
  ({ theme, error, fullWidth }) => ({
    all: "unset",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    boxSizing: "border-box",
    fontFamily: theme.fontFamily,
    fontSize: theme.font.fontSize300,
    color: theme.colors.sysTextDefault,
    backgroundColor: theme.colors.sysBackgroundDefault,
    border: `1px solid ${error ? theme.colors.sysDestructiveDefault : theme.colors.sysBorderDecorative}`,
    borderRadius: 4,
    cursor: "pointer",
    transition: "border-color 0.2s, background-color 0.2s",
    width: fullWidth ? "100%" : "auto",
    minWidth: 180,
    height: 32,
    padding: "0 12px",

    "&:hover:not(:disabled)": {
      borderColor: error ? theme.colors.sysDestructiveHover : theme.colors.sysPrimaryHover,
    },

    "&:focus-visible": {
      outline: `2px solid ${error ? theme.colors.sysDestructiveSubtleAlt : theme.colors.sysPrimarySubtleAlt}`,
      outlineOffset: 1,
    },

    "&[data-state='open']": {
      borderColor: error ? theme.colors.sysDestructiveDefault : theme.colors.sysPrimaryDefault,
    },

    "&[data-disabled]": {
      cursor: "not-allowed",
      backgroundColor: theme.colors.sysBackgroundInactive,
      color: theme.colors.sysTextInactive,
      borderColor: theme.colors.sysBorderDecorative,
    },

    "&[data-placeholder]": {
      color: theme.colors.sysTextPlaceholder,
    },
  })
);

const StyledIcon = styled(SelectPrimitive.Icon)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  color: theme.colors.sysTextSecondary,
  transition: "transform 0.2s",

  "[data-state='open'] &": {
    transform: "rotate(180deg)",
  },

  "[data-disabled] &": {
    color: theme.colors.sysTextInactive,
  },
}));

const StyledContent = styled(SelectPrimitive.Content)(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
  borderRadius: 4,
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  overflow: "hidden",
  zIndex: 1000,
  animation: `${fadeInAndSlideUp} 0.15s ease-out`,
  minWidth: "var(--radix-select-trigger-width)",
  maxHeight: "var(--radix-select-content-available-height)",
}));

const StyledViewport = styled(SelectPrimitive.Viewport)({
  padding: 4,
});

const StyledItem = styled(SelectPrimitive.Item)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  padding: "8px 12px",
  borderRadius: 4,
  fontFamily: theme.fontFamily,
  fontSize: theme.font.fontSize300,
  color: theme.colors.sysTextDefault,
  cursor: "pointer",
  outline: "none",
  userSelect: "none",
  transition: "background-color 0.15s",

  "&[data-highlighted]": {
    backgroundColor: theme.colors.sysPrimarySubtle,
  },

  "&[data-state='checked']": {
    backgroundColor: theme.colors.sysPrimarySubtle,
    fontWeight: theme.font.fontWeightMedium,
  },

  "&[data-disabled]": {
    color: theme.colors.sysTextInactive,
    cursor: "not-allowed",
  },
}));

const StyledItemIndicator = styled(SelectPrimitive.ItemIndicator)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  color: theme.colors.sysPrimaryDefault,
}));
