// DatePicker - A date selection component with calendar popup

import { forwardRef, useState, useCallback, useMemo, ComponentPropsWithoutRef } from "react";
import styled from "@emotion/styled";
import * as PopoverPrimitive from "@radix-ui/react-popover";

import UIcon from "lib/icons/untitled_ui/UIcon";
import { Text, Flex } from "styles/utility-components";
import { smoothTransition } from "styles/animations";

// --- Types ---

export interface DatePickerProps extends Omit<ComponentPropsWithoutRef<"button">, "value" | "onChange"> {
  /** Currently selected date */
  value?: Date | null;
  /** Callback when date is selected */
  onChange?: (date: Date | null) => void;
  /** Placeholder text when no date selected */
  placeholder?: string;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Disable the date picker */
  disabled?: boolean;
  /** Format function for displaying the selected date */
  formatDate?: (date: Date) => string;
  /** Clear button visibility */
  showClearButton?: boolean;
}

// --- Helpers ---

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function defaultFormatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

// --- Component ---

const DatePickerInternal = (
  {
    value,
    onChange,
    placeholder = "Select date",
    minDate,
    maxDate,
    disabled = false,
    formatDate = defaultFormatDate,
    showClearButton = true,
    ...rest
  }: DatePickerProps,
  ref: React.Ref<HTMLButtonElement>
) => {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => value || new Date());

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();

  // --- Calendar Grid ---

  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days: (Date | null)[] = [];

    // Empty cells for days before the first of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(currentYear, currentMonth, day));
    }

    return days;
  }, [currentYear, currentMonth]);

  // --- Handlers ---

  const handlePrevMonth = useCallback(() => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  }, []);

  const handleNextMonth = useCallback(() => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  }, []);

  const handleSelectDate = useCallback(
    (date: Date) => {
      onChange?.(date);
      setOpen(false);
    },
    [onChange]
  );

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange?.(null);
    },
    [onChange]
  );

  const isDateDisabled = useCallback(
    (date: Date): boolean => {
      if (minDate && date < minDate) return true;
      if (maxDate && date > maxDate) return true;
      return false;
    },
    [minDate, maxDate]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, date: Date) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!isDateDisabled(date)) {
          handleSelectDate(date);
        }
      }
    },
    [handleSelectDate, isDateDisabled]
  );

  // --- Render ---

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <TriggerButton
          ref={ref}
          type="button"
          aria-disabled={disabled}
          data-state={open ? "open" : "closed"}
          {...rest}
        >
          <UIcon icon="calendar" size={16} className="calendar-icon" />
          <Text inline color={value ? "sysTextDefault" : "sysTextPlaceholder"} ellipsis>
            {value ? formatDate(value) : placeholder}
          </Text>
          {value && showClearButton && (
            <ClearButton
              type="button"
              onClick={handleClear}
              aria-label="Clear date"
              className="clear-button"
            >
              <UIcon icon="xClose" size={14} />
            </ClearButton>
          )}
        </TriggerButton>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <CalendarContent sideOffset={4} align="start">
          {/* Header */}
          <CalendarHeader>
            <NavButton
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
            >
              <UIcon icon="chevronLeft" size={16} />
            </NavButton>
            <Text bold>
              {MONTHS[currentMonth]} {currentYear}
            </Text>
            <NavButton
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
            >
              <UIcon icon="chevronRight" size={16} />
            </NavButton>
          </CalendarHeader>

          {/* Day labels */}
          <DayLabels>
            {DAYS_OF_WEEK.map((day) => (
              <DayLabel key={day}>{day}</DayLabel>
            ))}
          </DayLabels>

          {/* Calendar grid */}
          <CalendarGrid role="grid" aria-label={`${MONTHS[currentMonth]} ${currentYear}`}>
            {calendarDays.map((date, index) => {
              if (!date) {
                return <EmptyCell key={`empty-${index}`} />;
              }

              const isSelected = value && isSameDay(date, value);
              const isToday = isSameDay(date, new Date());
              const isDisabled = isDateDisabled(date);

              return (
                <DayCell
                  key={date.toISOString()}
                  type="button"
                  onClick={() => !isDisabled && handleSelectDate(date)}
                  onKeyDown={(e) => handleKeyDown(e, date)}
                  $isSelected={isSelected}
                  $isToday={isToday}
                  aria-disabled={isDisabled}
                  aria-selected={isSelected}
                  aria-label={date.toLocaleDateString("en-GB", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                >
                  {date.getDate()}
                </DayCell>
              );
            })}
          </CalendarGrid>

          {/* Today button */}
          <TodayButton type="button" onClick={() => handleSelectDate(new Date())}>
            Today
          </TodayButton>
        </CalendarContent>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
};

// --- Styled Components ---

const TriggerButton = styled.button(({ theme }) => ({
  all: "unset",
  boxSizing: "border-box",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  height: 32,
  padding: "0 12px",
  backgroundColor: theme.colors.sysBackgroundDefault,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 4,
  cursor: "pointer",
  transition: smoothTransition,
  minWidth: 180,

  ".calendar-icon": {
    color: theme.colors.sysTextSecondary,
    flexShrink: 0,
  },

  ".clear-button": {
    opacity: 0,
    transition: smoothTransition,
  },

  "&:hover:not([aria-disabled='true'])": {
    borderColor: theme.colors.sysPrimaryHover,
    ".clear-button": {
      opacity: 1,
    },
  },

  "&:focus-within": {
    ".clear-button": {
      opacity: 1,
    },
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
    outlineOffset: 2,
  },

  "&[data-state='open']": {
    borderColor: theme.colors.sysPrimaryDefault,
  },

  "&[aria-disabled='true']": {
    cursor: "not-allowed",
    backgroundColor: theme.colors.sysBackgroundInactive,
    color: theme.colors.sysTextInactive,
    ".calendar-icon": {
      color: theme.colors.sysTextInactive,
    },
    ".clear-button": {
      display: "none",
    },
  },
}));

const ClearButton = styled.button(({ theme }) => ({
  all: "unset",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 18,
  height: 18,
  marginLeft: "auto",
  borderRadius: "50%",
  cursor: "pointer",
  color: theme.colors.sysTextSecondary,
  transition: smoothTransition,
  flexShrink: 0,

  "&:hover": {
    backgroundColor: theme.colors.sysBackgroundInactive,
    color: theme.colors.sysTextDefault,
  },

  "&:focus-visible": {
    opacity: 1,
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
  },
}));

const CalendarContent = styled(PopoverPrimitive.Content)(({ theme }) => ({
  zIndex: 1000,
  backgroundColor: theme.colors.sysBackgroundDefault,
  borderRadius: 8,
  padding: 16,
  boxShadow:
    "rgba(0, 0, 0, 0.08) 0px 6px 16px 0px, rgba(0, 0, 0, 0.12) 0px 3px 6px -4px, rgba(0, 0, 0, 0.05) 0px 9px 28px 8px",
  width: 280,

  "&[data-state='open']": {
    animation: "fadeIn 150ms ease",
  },

  "@keyframes fadeIn": {
    from: { opacity: 0, transform: "translateY(-4px)" },
    to: { opacity: 1, transform: "translateY(0)" },
  },
}));

const CalendarHeader = styled(Flex)({
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 16,
});

const NavButton = styled.button(({ theme }) => ({
  all: "unset",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 28,
  height: 28,
  borderRadius: 4,
  cursor: "pointer",
  color: theme.colors.sysTextSecondary,
  transition: smoothTransition,

  "&:hover": {
    backgroundColor: theme.colors.sysBackgroundAlternative,
    color: theme.colors.sysTextDefault,
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
  },
}));

const DayLabels = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  marginBottom: 8,
});

const DayLabel = styled.div(({ theme }) => ({
  textAlign: "center",
  fontSize: 12,
  fontWeight: 500,
  color: theme.colors.sysTextSecondary,
  padding: "4px 0",
}));

const CalendarGrid = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: 2,
});

const EmptyCell = styled.div({
  width: 32,
  height: 32,
});

interface DayCellProps {
  $isSelected?: boolean;
  $isToday?: boolean;
}

const DayCell = styled.button<DayCellProps>(({ theme, $isSelected, $isToday }) => ({
  all: "unset",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 32,
  height: 32,
  borderRadius: 4,
  fontSize: 14,
  cursor: "pointer",
  transition: smoothTransition,
  color: theme.colors.sysTextDefault,

  ...($isToday &&
    !$isSelected && {
      border: `1px solid ${theme.colors.sysPrimaryDefault}`,
      color: theme.colors.sysPrimaryDefault,
      fontWeight: 500,
    }),

  ...($isSelected && {
    backgroundColor: theme.colors.sysPrimaryDefault,
    color: theme.colors.sysTextWhite,
    fontWeight: 500,
  }),

  "&:hover:not([aria-disabled='true'])": {
    backgroundColor: $isSelected
      ? theme.colors.sysPrimaryHover
      : theme.colors.sysPrimarySubtle,
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
    outlineOffset: -2,
  },

  "&[aria-disabled='true']": {
    cursor: "not-allowed",
    color: theme.colors.sysTextInactive,
    "&:hover": {
      backgroundColor: "transparent",
    },
  },
}));

const TodayButton = styled.button(({ theme }) => ({
  all: "unset",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: 32,
  marginTop: 12,
  borderRadius: 4,
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  color: theme.colors.sysPrimaryDefault,
  transition: smoothTransition,

  "&:hover": {
    backgroundColor: theme.colors.sysPrimarySubtle,
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
  },
}));

const DatePicker = forwardRef(DatePickerInternal);
DatePicker.displayName = "DatePicker";

export default DatePicker;
