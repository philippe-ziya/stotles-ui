// Text input component for forms and user data entry

import { forwardRef, ComponentPropsWithoutRef, useState, useId } from "react";
import styled from "@emotion/styled";

import UIcon, { IconProps } from "lib/icons/untitled_ui/UIcon";
import { smoothTransition } from "styles/animations";

// --- Types ---

export interface TextInputProps
  extends Omit<ComponentPropsWithoutRef<"input">, "size"> {
  /** Visual style variant */
  variant?: "default" | "error";
  /** Icon to display at the start of the input */
  iconStart?: IconProps["icon"];
  /** Icon to display at the end of the input */
  iconEnd?: IconProps["icon"];
  /** Helper text displayed below the input */
  helperText?: string;
  /** Error message displayed below the input (overrides helperText) */
  errorMessage?: string;
  /** Whether the input takes full width of its container */
  fullWidth?: boolean;
}

// --- Component ---

const TextInputInternal = (
  {
    variant = "default",
    iconStart,
    iconEnd,
    helperText,
    errorMessage,
    fullWidth,
    disabled,
    id: providedId,
    ...rest
  }: TextInputProps,
  ref: React.Ref<HTMLInputElement>
) => {
  const [isFocused, setIsFocused] = useState(false);
  const generatedId = useId();
  const inputId = providedId || generatedId;
  const helperId = `${inputId}-helper`;

  const hasError = variant === "error" || !!errorMessage;
  const displayHelperText = errorMessage || helperText;

  return (
    <Wrapper $fullWidth={fullWidth}>
      <InputContainer
        $variant={hasError ? "error" : "default"}
        $focused={isFocused}
        $disabled={disabled}
      >
        {iconStart && (
          <IconWrapper $position="start">
            <UIcon icon={iconStart} size={16} />
          </IconWrapper>
        )}
        <StyledInput
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={displayHelperText ? helperId : undefined}
          onFocus={(e) => {
            setIsFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            rest.onBlur?.(e);
          }}
          $hasIconStart={!!iconStart}
          $hasIconEnd={!!iconEnd}
          {...rest}
        />
        {iconEnd && (
          <IconWrapper $position="end">
            <UIcon icon={iconEnd} size={16} />
          </IconWrapper>
        )}
      </InputContainer>
      {displayHelperText && (
        <HelperText id={helperId} $error={hasError}>
          {displayHelperText}
        </HelperText>
      )}
    </Wrapper>
  );
};

// --- Styled Components ---

interface WrapperProps {
  $fullWidth?: boolean;
}

const Wrapper = styled.div<WrapperProps>(({ $fullWidth }) => ({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  width: $fullWidth ? "100%" : "auto",
}));

interface InputContainerProps {
  $variant: "default" | "error";
  $focused: boolean;
  $disabled?: boolean;
}

const InputContainer = styled.div<InputContainerProps>(
  ({ theme, $variant, $focused, $disabled }) => ({
    display: "flex",
    alignItems: "center",
    height: 32,
    borderRadius: 4,
    backgroundColor: $disabled
      ? theme.colors.sysBackgroundInactive
      : theme.colors.sysBackgroundDefault,
    border: `1px solid ${
      $disabled
        ? theme.colors.sysBorderDecorative
        : $variant === "error"
          ? theme.colors.sysDestructiveDefault
          : $focused
            ? theme.colors.sysPrimaryDefault
            : theme.colors.sysBorderDecorative
    }`,
    transition: smoothTransition,
    cursor: $disabled ? "not-allowed" : "text",

    ...(!$disabled && {
      "&:hover": {
        borderColor:
          $variant === "error"
            ? theme.colors.sysDestructiveHover
            : theme.colors.sysBorderFunctional,
      },
    }),

    ...($focused &&
      !$disabled && {
        outline: `2px solid ${
          $variant === "error"
            ? theme.colors.sysDestructiveSubtleAlt
            : theme.colors.sysPrimarySubtleAlt
        }`,
        outlineOffset: -1,
      }),
  })
);

interface IconWrapperProps {
  $position: "start" | "end";
}

const IconWrapper = styled.span<IconWrapperProps>(({ theme, $position }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.colors.sysTextPlaceholder,
  paddingLeft: $position === "start" ? 12 : 0,
  paddingRight: $position === "end" ? 12 : 0,
  flexShrink: 0,
}));

interface StyledInputProps {
  $hasIconStart: boolean;
  $hasIconEnd: boolean;
}

const StyledInput = styled.input<StyledInputProps>(
  ({ theme, $hasIconStart, $hasIconEnd }) => ({
    all: "unset",
    flex: 1,
    height: "100%",
    fontFamily: theme.font.fontFamily,
    fontSize: theme.font.fontSize300,
    color: theme.colors.sysTextDefault,
    paddingLeft: $hasIconStart ? 8 : 12,
    paddingRight: $hasIconEnd ? 8 : 12,
    boxSizing: "border-box",

    "&::placeholder": {
      color: theme.colors.sysTextPlaceholder,
    },

    "&:disabled": {
      cursor: "not-allowed",
      color: theme.colors.sysTextInactive,

      "&::placeholder": {
        color: theme.colors.sysTextInactive,
      },
    },
  })
);

interface HelperTextProps {
  $error: boolean;
}

const HelperText = styled.span<HelperTextProps>(({ theme, $error }) => ({
  fontFamily: theme.font.fontFamily,
  fontSize: theme.font.fontSize200,
  color: $error
    ? theme.colors.sysDestructiveDefault
    : theme.colors.sysTextSecondary,
  transition: smoothTransition,
}));

const TextInput = forwardRef(TextInputInternal);
TextInput.displayName = "TextInput";

export default TextInput;
