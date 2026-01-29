---
name: stotles-ui
description: Enforces Stotles UI conventions to prevent AI-generated interface slop
triggers:
  - stotles-ui
  - stotles ui
  - component
  - design system
---

# Stotles UI Skill

This skill enforces Stotles-specific UI conventions when building components in the design system.

---

## 1. Stack

| Layer | Technology |
|-------|------------|
| Styling | Emotion (`@emotion/styled`, `@emotion/react`) |
| Primitives | Radix UI (`@radix-ui/react-*`) |
| Icons | UIcon (custom component wrapping Unicons) |
| Theme | Design tokens via `useTheme()` |

**Never use:**
- CSS modules or Tailwind
- Raw hex colors (use theme tokens)
- Icon libraries directly (use UIcon)

---

## 2. Component Structure

### File Organization
```
src/components/design_system/ComponentName/
├── ComponentName.tsx      # Main component
├── ComponentName.test.tsx # Tests
└── ComponentName.stories.tsx # Storybook
```

- Folder names: `snake_case`
- File names: `PascalCase`

### Component Template
```tsx
import { forwardRef, ComponentPropsWithoutRef } from "react";
import styled from "@emotion/styled";
import { useTheme, Theme } from "@emotion/react";

/** Props for ComponentName */
export interface ComponentNameProps extends ComponentPropsWithoutRef<"div"> {
  /** Description of prop */
  variant?: "primary" | "secondary";
}

export const ComponentName = forwardRef<HTMLDivElement, ComponentNameProps>(
  ({ variant = "primary", children, ...props }, ref) => {
    const theme = useTheme();

    return (
      <StyledComponent ref={ref} $variant={variant} {...props}>
        {children}
      </StyledComponent>
    );
  }
);

ComponentName.displayName = "ComponentName";

// --- Styled Components ---

interface StyledComponentProps {
  $variant: "primary" | "secondary";
}

const StyledComponent = styled.div<StyledComponentProps>`
  // styles here
`;
```

**Requirements:**
- Always use `forwardRef`
- Always set `displayName`
- Use `$` prefix for transient styled props (prevents DOM attribute warnings)
- Props interface at top with JSDoc comments

---

## 2a. Compound Components

For components with multiple related sub-parts that share state (menus, tabs, accordions, collapsibles).

### Decision Flow

```
Does Radix have a primitive for this?
├─ YES → Use Radix Wrapper (Pattern A)
└─ NO → Use Custom Context (Pattern B)
```

### Pattern A: Radix Wrapper (Default)

Wrap Radix primitives with Emotion styling. Radix handles behavior, you handle appearance.

```tsx
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import styled from "@emotion/styled";

const CollapsibleRoot = CollapsiblePrimitive.Root;

const CollapsibleTrigger = styled(CollapsiblePrimitive.Trigger)(({ theme }) => ({
  cursor: "pointer",
  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimaryDefault}`,
  },
}));

const CollapsibleContent = styled(CollapsiblePrimitive.Content)(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
}));

export { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent };
```

**Usage:**
```tsx
<CollapsibleRoot defaultOpen={false}>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</CollapsibleRoot>
```

### Pattern B: Custom Context (When Radix Doesn't Apply)

Only use when building behavior Radix doesn't provide.

**File structure:**
```
ComponentName/
├── ComponentName.tsx
├── ComponentName.context.ts   # Custom context
└── index.ts
```

**Context file:**
```tsx
// ComponentName.context.ts
import { createContext, useContext } from "react";

interface ContextValue { /* shared state */ }

const ComponentContext = createContext<ContextValue | null>(null);

export function useComponentContext() {
  const ctx = useContext(ComponentContext);
  if (!ctx) throw new Error("Must use within <ComponentRoot>");
  return ctx;
}

export { ComponentContext };
```

### Available Radix Primitives

| Behavior | Package |
|----------|---------|
| Collapsible | `@radix-ui/react-collapsible` |
| Accordion | `@radix-ui/react-accordion` |
| Dialog | `@radix-ui/react-dialog` |
| Dropdown | `@radix-ui/react-dropdown-menu` |
| Select | `@radix-ui/react-select` |
| Tabs | `@radix-ui/react-tabs` |
| Popover | `@radix-ui/react-popover` |
| Tooltip | `@radix-ui/react-tooltip` |

### Key Rules

1. **Radix first** - Check if Radix has it before writing custom context
2. **Named exports** - `{ ComponentRoot, ComponentTrigger }` for tree-shaking
3. **forwardRef always** - Every sub-component forwards refs
4. **displayName always** - Set on all sub-components
5. **Theme access** - Use `({ theme }) =>` in styled components

---

## 3. Styling with Emotion

### Theme Access
```tsx
// Option 1: useTheme hook
const theme = useTheme();
<div css={{ color: theme.colors.sysTextPrimary }} />

// Option 2: Theme function in styled
const StyledDiv = styled.div`
  color: ${({ theme }) => theme.colors.sysTextPrimary};
`;
```

### Conditional Styles
```tsx
const StyledButton = styled.button<{ $active: boolean }>`
  background: ${({ theme, $active }) =>
    $active ? theme.colors.sysBrandPrimary : theme.colors.sysBackgroundDefault
  };
`;
```

### Required Interactive States
Every interactive element MUST have:
```tsx
const InteractiveElement = styled.button`
  // Base styles
  cursor: pointer;

  // Hover
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.sysBackgroundSecondary};
  }

  // Focus (keyboard users)
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.sysBrandPrimary};
    outline-offset: 2px;
  }

  // Disabled
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
```

### Standard Values
```tsx
// Border radius
borderRadius: 4,   // Small (inputs, chips)
borderRadius: 8,   // Medium (cards, modals)
borderRadius: 12,  // Large (containers)

// Heights - Single standard for form controls
height: 32,  // All buttons, inputs, selects (no size variants)

// Transitions
transition: "all 150ms ease-in-out",
// OR use smoothTransition from animations.ts
import { smoothTransition } from "lib/core_ui/animations";
```

---

## 4. Theme Tokens

### Colors - Always Use Semantic Tokens
```tsx
// ✅ Correct
color: theme.colors.sysTextPrimary

// ❌ Wrong - never use raw colors
color: "#1a1a1a"
```

### Available Color Tokens

| Token | Usage |
|-------|-------|
| `sysTextPrimary` | Main text |
| `sysTextSecondary` | Secondary/muted text |
| `sysTextDisabled` | Disabled text |
| `sysTextInverted` | Text on dark backgrounds |
| `sysBackgroundDefault` | Page background |
| `sysBackgroundSecondary` | Elevated surfaces |
| `sysBackgroundInset` | Inset/recessed areas |
| `sysBrandPrimary` | Primary actions, links |
| `sysBrandSecondary` | Secondary brand color |
| `sysBorderPrimary` | Default borders |
| `sysBorderSecondary` | Subtle borders |
| `sysStatusPositive` | Success states |
| `sysStatusNegative` | Error states |
| `sysStatusWarning` | Warning states |
| `sysStatusInfo` | Info states |

### Typography
```tsx
// Use Text component for consistent typography
import { Text } from "lib/core_ui/typography/Text";

<Text variant="h1">Heading</Text>
<Text variant="body">Body text</Text>
<Text variant="caption" color="secondary">Caption</Text>
```

---

## 5. Utility Components

### Text
```tsx
import { Text } from "lib/core_ui/typography/Text";

<Text variant="h1" | "h2" | "h3" | "body" | "caption" | "label">
<Text color="primary" | "secondary" | "disabled" | "inverted" | "brand">
<Text weight="regular" | "medium" | "semibold" | "bold">
```

### Flex
```tsx
import { Flex } from "lib/core_ui/Flex";

<Flex direction="row" | "column">
<Flex justify="start" | "center" | "end" | "between">
<Flex align="start" | "center" | "end" | "stretch">
<Flex gap={8}>
```

### Spacer
```tsx
import { Spacer } from "lib/core_ui/Spacer";

<Spacer size={16} />
```

---

## 6. Icons

### UIcon Component
```tsx
import { UIcon } from "lib/core_ui/UIcon";

// Basic usage
<UIcon icon="search" />

// With size and color
<UIcon icon="check" size={24} color={theme.colors.sysStatusPositive} />

// Always add aria-label for standalone icons
<UIcon icon="close" aria-label="Close dialog" />
```

### Common Icons
| Icon | Name |
|------|------|
| Search | `search` |
| Close | `times` |
| Check | `check` |
| Arrow | `arrow-right`, `arrow-left`, `arrow-up`, `arrow-down` |
| Chevron | `angle-right`, `angle-left`, `angle-up`, `angle-down` |
| Plus | `plus` |
| Minus | `minus` |
| Edit | `edit` |
| Delete | `trash-alt` |
| Settings | `setting` |
| User | `user` |
| Info | `info-circle` |
| Warning | `exclamation-triangle` |
| Error | `times-circle` |
| Success | `check-circle` |

---

## 7. Accessibility with Radix

### Available Radix Primitives
```tsx
// Dialogs and overlays
import * as Dialog from "@radix-ui/react-dialog";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import * as Popover from "@radix-ui/react-popover";
import * as Tooltip from "@radix-ui/react-tooltip";

// Selection
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Select from "@radix-ui/react-select";
import * as RadioGroup from "@radix-ui/react-radio-group";
import * as Checkbox from "@radix-ui/react-checkbox";

// Navigation
import * as Tabs from "@radix-ui/react-tabs";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";

// Utility
import * as Collapsible from "@radix-ui/react-collapsible";
import * as Accordion from "@radix-ui/react-accordion";
```

### Styling Radix Components
```tsx
import * as Dialog from "@radix-ui/react-dialog";
import styled from "@emotion/styled";

const StyledOverlay = styled(Dialog.Overlay)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
`;

const StyledContent = styled(Dialog.Content)`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: ${({ theme }) => theme.colors.sysBackgroundDefault};
  border-radius: 8px;
  padding: 24px;
`;
```

### Keyboard Navigation

Radix handles keyboard navigation automatically. Ensure you:
- Don't override `onKeyDown` unless necessary
- Maintain focus management with `Dialog.Close` and proper trigger elements
- Use `asChild` to compose with custom styled components

#### WAI-ARIA Keyboard Rules (Critical)

**Never intercept Tab key for internal navigation.** This is a common accessibility mistake.

| Key | Behavior |
|-----|----------|
| Tab/Shift+Tab | Move focus BETWEEN widgets (close dropdown, focus next/prev element) |
| Arrow Up/Down | Navigate WITHIN widget (cycle through options) |
| Enter | Select focused option |
| Escape | Close dropdown without selecting |

**Correct pattern for custom dropdowns:**
```tsx
case "Tab":
  // Don't preventDefault! Let browser handle Tab
  setOpen(false); // Just close the dropdown
  break;

case "ArrowDown":
  e.preventDefault(); // Only prevent default for arrows
  setFocusedIndex((prev) => prev + 1);
  break;
```

See: `/ACCESSIBILITY_KEYBOARD_PREVENTION.md` for full guide.
See: `/docs/solutions/ui-bugs/select-keyboard-navigation-wai-aria.md` for documented solution.

---

## 8. Interaction Patterns

### Loading States
```tsx
import { SkeletonText } from "lib/core_ui/SkeletonText";

// For text content
<SkeletonText lines={3} />

// For specific shapes
<SkeletonText width={100} height={40} />
```

### Destructive Actions
Always use AlertDialog for destructive actions:
```tsx
import * as AlertDialog from "@radix-ui/react-alert-dialog";

<AlertDialog.Root>
  <AlertDialog.Trigger asChild>
    <Button variant="destructive">Delete</Button>
  </AlertDialog.Trigger>
  <AlertDialog.Portal>
    <AlertDialog.Overlay />
    <AlertDialog.Content>
      <AlertDialog.Title>Are you sure?</AlertDialog.Title>
      <AlertDialog.Description>
        This action cannot be undone.
      </AlertDialog.Description>
      <AlertDialog.Cancel asChild>
        <Button variant="secondary">Cancel</Button>
      </AlertDialog.Cancel>
      <AlertDialog.Action asChild>
        <Button variant="destructive">Delete</Button>
      </AlertDialog.Action>
    </AlertDialog.Content>
  </AlertDialog.Portal>
</AlertDialog.Root>
```

### Error Handling
- Display errors contextually near the source
- Use `sysStatusNegative` for error colors
- Provide clear, actionable error messages

### Empty States
```tsx
const EmptyState = () => (
  <Flex direction="column" align="center" gap={16}>
    <UIcon icon="inbox" size={48} color={theme.colors.sysTextSecondary} />
    <Text variant="body" color="secondary">No items found</Text>
    <Button variant="secondary">Add first item</Button>
  </Flex>
);
```

---

## 9. Animation

### Use smoothTransition for Simple Cases
```tsx
import { smoothTransition } from "lib/core_ui/animations";

const AnimatedDiv = styled.div`
  ${smoothTransition}
`;
```

### Available Keyframes
```tsx
import { fadeIn, slideInUp, scaleIn } from "lib/core_ui/animations";

const FadeInDiv = styled.div`
  animation: ${fadeIn} 200ms ease-out;
`;
```

### Animation Guidelines
- Keep durations under 200ms for UI feedback
- Use 300ms max for larger transitions (modals, page changes)
- Prefer `ease-out` for enter animations
- Prefer `ease-in` for exit animations
- Respect `prefers-reduced-motion`

---

## 10. Gap Guidance (Recommended Patterns)

These patterns fill gaps in the current codebase. Use them for new components.

### 10a. Z-Index Scale
```tsx
// Recommended z-index scale
const zIndex = {
  dropdown: 1000,
  modal: 1100,
  tooltip: 1200,
  toast: 1300,
} as const;

// Usage
const Modal = styled.div`
  z-index: 1100;
`;
```

**Current state:** Ad-hoc values (2, 999, 1000, 9999). New components should use the scale above.

### 10b. Viewport Height
```tsx
// Prefer 100dvh for mobile-friendly full height
const FullHeightContainer = styled.div`
  height: 100dvh;

  // Fallback for older browsers
  @supports not (height: 100dvh) {
    height: 100vh;
  }
`;
```

**Why:** `100vh` doesn't account for mobile browser chrome (address bar). `100dvh` (dynamic viewport height) does.

### 10c. Safe Area Inset
```tsx
// For fixed bottom elements on notched devices
const FixedBottom = styled.div`
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
`;
```

### 10d. Text Wrapping
```tsx
// For headings - prevents orphans (single words on last line)
const Heading = styled.h1`
  text-wrap: balance;
`;

// For body text - better line breaks
const BodyText = styled.p`
  text-wrap: pretty;
`;
```

### 10e. Tabular Numbers
```tsx
// For numeric data in tables, stats, timers
const NumericCell = styled.td`
  font-variant-numeric: tabular-nums;
`;
```

Already used in Chart.tsx. Expand to all numeric displays.

### 10f. Backdrop Filter Caution
If using `backdrop-filter` for blur effects:
```tsx
// Can cause performance issues on lower-end devices
const BlurredOverlay = styled.div`
  // Provide solid fallback
  background: rgba(0, 0, 0, 0.8);

  @supports (backdrop-filter: blur(8px)) {
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(8px);
  }
`;
```

---

## 11. Storybook

### Story File Pattern
```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { ComponentName } from "./ComponentName";

const meta: Meta<typeof ComponentName> = {
  title: "Design System v4 / ComponentName",
  component: ComponentName,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {
  args: {
    children: "Example",
  },
};

export const Variant: Story = {
  args: {
    variant: "secondary",
    children: "Secondary variant",
  },
};
```

**Title convention:** `"Design System v4 / ComponentName"`

---

## 12. Testing

### Test Utility
```tsx
import { renderSimpleUiComponent } from "test_utils/DesignSystem";

describe("ComponentName", () => {
  it("renders children", () => {
    renderSimpleUiComponent(<ComponentName>Hello</ComponentName>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
```

### What to Test
- Renders with default props
- Responds to user interactions (click, keyboard)
- Disabled state prevents interaction
- Accessibility (use `@testing-library/jest-dom` matchers)
- Variants render correctly

---

## 13. Quick Reference

| Task | Pattern |
|------|---------|
| Style a component | `styled.div` from `@emotion/styled` |
| Access theme | `useTheme()` or `${({ theme }) => ...}` |
| Create a modal | Use `@radix-ui/react-dialog` |
| Add an icon | `<UIcon icon="name" />` |
| Show loading | `<SkeletonText />` |
| Layout | `<Flex direction="row" gap={8}>` |
| Typography | `<Text variant="body">` |
| Confirm delete | Use `@radix-ui/react-alert-dialog` |
| Animate | Use `smoothTransition` or keyframes from `animations.ts` |

---

## Key Files

| Purpose | Path |
|---------|------|
| Theme types | `lib/core_ui/theme/types.ts` |
| Theme tokens | `lib/core_ui/theme/tokens.ts` |
| Animations | `lib/core_ui/animations.ts` |
| UIcon | `lib/core_ui/UIcon/UIcon.tsx` |
| Text | `lib/core_ui/typography/Text.tsx` |
| Flex | `lib/core_ui/Flex/Flex.tsx` |
| SkeletonText | `lib/core_ui/SkeletonText/SkeletonText.tsx` |
| Test utils | `test_utils/DesignSystem.tsx` |
| Existing components | `src/components/design_system/` |
