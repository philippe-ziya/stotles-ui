---
title: "Standard 32px Height for All Form Controls"
category: "design-decisions"
tags: [design-system, height, buttons, inputs, selects, consistency]
module: "components"
symptoms: "Inconsistent UI, multiple size props, bloated component APIs"
severity: "low"
date: "2026-01-29"
---

# Standard 32px Height for All Form Controls

## Decision

All form controls use a single standard height of **32px**:
- Buttons
- Inputs
- Selects (Select, Combobox, MultiSelect)

No `size` prop or variant. No exceptions.

## Rationale

### 1. Reduces Complexity

Multiple size variants mean:
- More props to document and test
- More code branches (`$size === "small"`, `$size === "large"`)
- More decisions for consumers ("which size should I use?")

A single height eliminates these decisions.

### 2. Ensures Visual Consistency

When all form controls share the same height, they align naturally in forms and toolbars without manual adjustment.

### 3. Matches Design Intent

The Stotles design system was audited and 32px was confirmed as the standard height across all Figma designs.

## Implementation

### Component Code

```tsx
// ✅ Single height, no size prop
const StyledTrigger = styled.button(({ theme }) => ({
  height: 32,
  // ...
}));

// ❌ Don't add size variants
const StyledTrigger = styled.button<{ $size: "small" | "default" | "large" }>(
  ({ theme, $size }) => ({
    height: $size === "small" ? 32 : $size === "large" ? 48 : 40,
  })
);
```

### Props Interface

```tsx
// ✅ No size prop
interface SelectProps {
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
}

// ❌ Don't include size
interface SelectProps {
  size?: "small" | "default" | "large"; // Remove this
}
```

## Affected Components

| Component | Height | Notes |
|-----------|--------|-------|
| Button | 32px | All variants |
| Input | 32px | Including TextArea initial height |
| Select | 32px | Basic dropdown |
| Combobox | 32px | Searchable select |
| MultiSelect | 32px min | Tags may wrap, increasing height |

## Migration

If existing components have `size` props:

1. Remove the `size` prop from the interface
2. Remove size-based styling conditionals
3. Set fixed `height: 32` in styles
4. Update any consumers that passed `size`

## Files Updated

- `.claude/skills/stotles-ui/SKILL.md` - Updated "Heights" section
- `src/components/select/Select.tsx` - No size prop
- `src/components/select/Combobox.tsx` - No size prop
- `src/components/select/MultiSelect.tsx` - No size prop
- `src/components/select/shared.ts` - Fixed height in shared styles
