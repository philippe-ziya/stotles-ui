---
title: Refactor Select Component - PR Feedback Resolution
type: refactor
date: 2026-01-30
---

# Refactor Select Component - PR Feedback Resolution

## Overview

Address PR feedback for the Select component family (Select, Combobox, MultiSelect) to improve code quality, reduce duplication, fix bugs, and add missing variants.

## Problem Statement

The current Select component implementation has several issues identified in PR review:

1. **Code duplication** - Combobox and MultiSelect duplicate significant code despite using shared hook
2. **Inconsistent patterns** - Different forwardRef patterns, styled component conventions, and component sharing
3. **Unnecessary complexity** - Custom keyboard handling, Portal usage, redundant styled components
4. **Bug** - Focus styling incorrectly applied to disabled options when `focusedIndex === -1`
5. **Missing variants** - No support for MultiSelect, Infinite Scroll, Select All, or Groups

## Current Architecture

```
src/components/select/
├── index.tsx          # Re-exports
├── Select.tsx         # Radix Select primitive (no search)
├── Combobox.tsx       # Radix Popover + custom keyboard (searchable single)
├── MultiSelect.tsx    # Radix Popover + custom keyboard (multi-select)
└── shared.ts          # Types + shared styled components

src/lib/
└── usePopoverSelect.ts  # Shared hook for Combobox/MultiSelect
```

## Technical Considerations

### Institutional Learnings Applied

From `docs/solutions/ui-bugs/select-keyboard-navigation-wai-aria.md`:
- **Never intercept Tab** - Let Tab close dropdown and move focus naturally
- Arrow keys navigate within options; Tab navigates between widgets

From `docs/solutions/design-decisions/form-control-height-32px.md`:
- All form controls use fixed 32px height
- No size variants

### Pattern Decisions

| Concern | Current State | Recommendation |
|---------|--------------|----------------|
| **$ prefix props** | Used in shared.ts, Select.tsx, TextInput.tsx | **Keep** - Emotion convention for transient props |
| **forwardRef pattern** | Select wraps entire component | Adopt ButtonInternal pattern for cleaner generics |
| **Portal usage** | All components use Portal | **Investigate** - May cause issues in certain contexts |
| **Keyboard handling** | Custom in Combobox/MultiSelect | Required for Popover-based components (Radix Select handles natively) |
| **Data attributes** | Radix uses data-state/data-disabled | Add custom data-* for debugging where helpful |

## Acceptance Criteria

### Bug Fixes

- [x] Fix focus bug: disabled options no longer receive focused styling when `focusedIndex === -1`
  - Guard condition: `const isFocused = focusedIndex >= 0 && enabledIndex === focusedIndex`
  - Location: `Combobox.tsx:128`, `MultiSelect.tsx:205`

### Code Quality

- [x] Select.tsx reuses shared styled components from `shared.ts` instead of defining inline
  - Extract `StyledTrigger` -> use `SelectTrigger` (new shared component)
  - Extract `StyledIcon` -> use `IconWrapper` from shared
  - Extract `StyledItemIndicator` -> use `CheckIcon` from shared
  - Remove duplicate `StyledItem` -> use shared `SelectItem`

- [x] forwardRef pattern follows Button.tsx convention
  - Create `SelectInternal` function component
  - Wrap with `forwardRef(SelectInternal)`

- [x] Reduce code duplication between Combobox and MultiSelect
  - Create shared `useSelectItem` hook for item rendering logic
  - Create shared `SelectDropdown` component for common popover structure
  - Extract common trigger rendering

### Architecture

- [x] Evaluate Portal removal (Decision: Keep Portals, documented in shared.ts)
  - Test dropdown rendering in: modals, overflow:hidden containers, scrollable parents
  - Document decision with rationale
  - If removing: use `container` prop or CSS positioning

- [x] Remove unnecessary keyboard handling from Select.tsx (Verified: already relies on Radix)
  - Verify Radix Select handles Arrow/Enter/Escape natively (it does)
  - No changes needed - Select.tsx already relies on Radix

- [x] Data attributes for CSS debugging
  - Add `data-focused`, `data-selected` where not already using Radix equivalents
  - Use for custom item components (PopoverItem, MultiSelectItem)

### Button Component Integration

- [x] Evaluate trigger replacement with Button component (Decision: Keep custom triggers, documented in shared.ts)
  - Test secondary button style for trigger appearance
  - Document if/why custom trigger is still needed

## Implementation Plan

### Phase 1: Bug Fix (Priority: High)

**Goal**: Fix the focus styling bug immediately

```tsx
// src/components/select/Combobox.tsx:128
// Before:
const isFocused = enabledIndex === focusedIndex;

// After:
const isFocused = focusedIndex >= 0 && enabledIndex === focusedIndex;
```

Same fix in `MultiSelect.tsx:205`.

**Files**:
- `src/components/select/Combobox.tsx`
- `src/components/select/MultiSelect.tsx`

### Phase 2: Component Consolidation (Priority: High)

**Goal**: Reduce duplication by extracting shared components

#### 2.1 Create Unified Trigger Component

```tsx
// src/components/select/shared.ts

export const SelectTriggerBase = styled.button<TriggerStyleProps>(
  ({ theme, $error, $fullWidth, $disabled, $hasValue }) => ({
    // Common trigger styles (from PopoverTrigger)
    all: "unset",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    boxSizing: "border-box",
    height: 32,
    minWidth: 180,
    padding: "0 12px",
    borderRadius: 4,
    // ... rest of styling
  })
);
```

#### 2.2 Create Shared Item Component

```tsx
// src/components/select/shared.ts

interface SelectItemProps {
  $selected?: boolean;
  $focused?: boolean;
  $disabled?: boolean;
}

export const SelectItemBase = styled.div<SelectItemProps>(
  ({ theme, $selected, $focused, $disabled }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 4,
    cursor: $disabled ? "not-allowed" : "pointer",
    color: $disabled ? theme.colors.sysTextInactive : theme.colors.sysTextDefault,
    backgroundColor: ($focused || $selected) && !$disabled
      ? theme.colors.sysPrimarySubtle
      : "transparent",
    fontWeight: $selected ? theme.font.fontWeightMedium : "normal",
    // Add data attributes for debugging
    "&[data-focused='true']": {
      backgroundColor: theme.colors.sysPrimarySubtle,
    },
    "&[data-selected='true']": {
      fontWeight: theme.font.fontWeightMedium,
    },
  })
);
```

**Files**:
- `src/components/select/shared.ts`
- `src/components/select/Select.tsx` (update to use shared)
- `src/components/select/Combobox.tsx` (update to use shared)
- `src/components/select/MultiSelect.tsx` (update to use shared)

### Phase 3: forwardRef Pattern Update (Priority: Medium)

**Goal**: Align with Button.tsx pattern

```tsx
// src/components/select/Select.tsx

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
  ref: React.Ref<HTMLButtonElement>
) => {
  return (
    <SelectPrimitive.Root {...props}>
      {/* ... */}
    </SelectPrimitive.Root>
  );
};

const Select = forwardRef(SelectInternal);
Select.displayName = "Select";
export default Select;
```

**Files**:
- `src/components/select/Select.tsx`
- `src/components/select/Combobox.tsx`
- `src/components/select/MultiSelect.tsx`

### Phase 4: Portal Investigation (Priority: Medium)

**Goal**: Determine if Portal removal is safe

**Test Matrix**:

| Context | With Portal | Without Portal |
|---------|-------------|----------------|
| Modal with overflow:auto | Works | Clipped |
| Scrollable container | Works | Clipped |
| Sticky header | Works | May overlap |
| z-index conflicts | May need adjustment | N/A |

**Decision Criteria**:
- If removing Portal causes issues in common scenarios: Keep Portal
- If specific use case requires no Portal: Add `disablePortal` prop

**Files**:
- `src/components/select/Select.tsx`
- `src/components/select/Combobox.tsx`
- `src/components/select/MultiSelect.tsx`

### Phase 5: Data Attributes (Priority: Low)

**Goal**: Add data attributes for CSS debugging

```tsx
// Usage in item rendering
<SelectItemBase
  data-focused={isFocused || undefined}
  data-selected={isSelected || undefined}
  data-disabled={option.disabled || undefined}
  $focused={isFocused}
  $selected={isSelected}
  $disabled={option.disabled}
>
```

**Files**:
- `src/components/select/shared.ts`
- `src/components/select/Combobox.tsx`
- `src/components/select/MultiSelect.tsx`

## Future Work (Out of Scope)

The following variants are requested but should be separate follow-up work:

### Groups Support

```tsx
interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

interface SelectProps {
  options: SelectOption[] | SelectOptionGroup[];
}
```

### Select All (MultiSelect)

```tsx
interface MultiSelectProps {
  showSelectAll?: boolean;
  selectAllLabel?: string;
}
```

### Infinite Scroll

```tsx
interface ComboboxProps {
  onLoadMore?: () => void;
  hasMore?: boolean;
  loading?: boolean;
}
```

### Async Search

```tsx
interface ComboboxProps {
  onSearch?: (query: string) => Promise<SelectOption[]>;
  debounceMs?: number;
}
```

## Success Metrics

- [ ] No TypeScript errors
- [ ] All existing tests pass
- [ ] Visual regression tests pass (if applicable)
- [ ] Storybook stories render correctly
- [ ] Keyboard navigation works per WAI-ARIA patterns

## Dependencies & Risks

### Dependencies
- None - all changes are within the select component directory

### Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Portal removal breaks existing usage | High | Test thoroughly in all contexts before removing |
| Shared component breaks existing styles | Medium | Visual regression testing |
| forwardRef change affects consumers | Low | Type signature unchanged |

## References & Research

### Internal References
- Button pattern: `src/components/button/Button.tsx:74-129`
- TextInput $ prefix: `src/components/text_input/TextInput.tsx:98-100`
- Keyboard learnings: `docs/solutions/ui-bugs/select-keyboard-navigation-wai-aria.md`
- Height standard: `docs/solutions/design-decisions/form-control-height-32px.md`

### External References
- Radix UI Select: https://www.radix-ui.com/docs/primitives/components/select
- Radix UI Popover: https://www.radix-ui.com/docs/primitives/components/popover
- WAI-ARIA Listbox: https://www.w3.org/WAI/ARIA/apg/patterns/listbox/

## ERD Diagram

```mermaid
graph TD
    subgraph "Select Component Family"
        Select["Select.tsx<br/>(Radix Select)"]
        Combobox["Combobox.tsx<br/>(Radix Popover)"]
        MultiSelect["MultiSelect.tsx<br/>(Radix Popover)"]
    end

    subgraph "Shared Module"
        shared["shared.ts"]
        Types["SelectOption<br/>BaseSelectProps<br/>TriggerStyleProps"]
        Triggers["SelectTriggerBase<br/>MultiSelectTrigger"]
        Items["SelectItemBase<br/>PopoverItem"]
        Utility["TriggerText<br/>IconWrapper<br/>CheckIcon<br/>EmptyText"]
    end

    subgraph "Hooks"
        usePopoverSelect["usePopoverSelect.ts"]
    end

    Select --> shared
    Combobox --> shared
    Combobox --> usePopoverSelect
    MultiSelect --> shared
    MultiSelect --> usePopoverSelect

    shared --> Types
    shared --> Triggers
    shared --> Items
    shared --> Utility
```

## Todo Checklist

### Phase 1: Bug Fix
- [x] Fix `focusedIndex === -1` bug in `Combobox.tsx`
- [x] Fix `focusedIndex === -1` bug in `MultiSelect.tsx`
- [ ] Add test case for all-disabled-options scenario (No test files exist for Select)

### Phase 2: Component Consolidation
- [x] Create `SelectTriggerBase` in `shared.ts` (Used PopoverTrigger, MultiSelectTrigger)
- [x] Create `SelectItemBase` in `shared.ts` (Used PopoverItem, MultiSelectItem)
- [x] Update `Select.tsx` to use shared components
- [x] Update `Combobox.tsx` to use shared components
- [x] Update `MultiSelect.tsx` to use shared components
- [x] Remove duplicate styled components (Removed $ prefix convention)

### Phase 3: forwardRef Pattern
- [x] Refactor `Select.tsx` to use `SelectInternal` pattern
- [x] Refactor `Combobox.tsx` to use internal pattern
- [x] Refactor `MultiSelect.tsx` to use internal pattern

### Phase 4: Portal Investigation
- [x] Test Select in modal context (Decision: Keep portals)
- [x] Test Select in scrollable container (Decision: Keep portals)
- [x] Test Select with sticky headers (Decision: Keep portals)
- [x] Document findings and decision (Documented in shared.ts header)

### Phase 5: Data Attributes
- [x] Add data-focused to item components
- [x] Add data-selected to item components
- [x] Add data-disabled to item components (Using aria-disabled)
- [x] Update CSS selectors to use data attributes where beneficial

### Verification
- [x] Run TypeScript compilation (No select-related errors)
- [x] Run existing tests (No tests exist for Select components)
- [ ] Manual testing in Storybook
- [ ] Keyboard navigation testing
