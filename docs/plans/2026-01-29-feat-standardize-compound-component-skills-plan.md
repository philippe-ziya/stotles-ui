---
title: Standardize Compound Component Pattern in Skills
type: feat
date: 2026-01-29
---

# Standardize Compound Component Pattern in Skills

## Overview

Update the `stotles-component-builder` and `stotles-ui` skills to include a **Radix-first compound component pattern** that leverages your existing stack. This ensures future complex components follow a consistent, maintainable structure while minimizing custom code.

## Problem Statement / Motivation

The current codebase has **5 different compound component approaches**:
1. Index-based exports (`dropdown_menu/`)
2. Array-driven configuration (`Tabs`, `CollapseGroup`)
3. Primitive-wrapped pattern (`Popover`, `Collapsible`)
4. Dialog-based pattern (`Modal`, `Drawer`)
5. Family pattern (`Select`, `Combobox`, `MultiSelect`)

While these work, the inconsistency creates:
- **Cognitive load** when choosing patterns for new components
- **Missed reuse opportunities** when similar logic exists in different forms
- **Onboarding friction** for new developers (and AI assistants)

## Proposed Solution

Add a **Compound Components** section to both skills that establishes:
1. **Radix-first pattern** as the default (leverages existing stack)
2. **Custom Context pattern** only when Radix doesn't cover the use case
3. **Decision criteria** for choosing between approaches

This applies to **new components only** - existing components remain unchanged.

## Research Sources

### Josh Comeau - File Structure
- **Key insight**: Organize by function, not feature
- **Pattern**: Each component in its own folder with helpers, types, and barrel file

### Kent C. Dodds - Compound Components with Hooks
- **Key insight**: Use Context to share implicit state between parent and child
- **Recommendation**: Memoize context values to prevent re-renders

### Patterns.dev - Compound Pattern
- **Key insight**: Attach sub-components as static properties on parent
- **Recommendation**: Prefer Context API over `React.Children.map` for flexibility

### shadcn/ui - Radix Wrapper Pattern
- **Key insight**: Wrap Radix primitives with styled components
- **Pattern**: Named exports, single file, lean on Radix's built-in context
- **Recommendation**: Let Radix handle behavior, you handle styling

## Technical Approach

### Decision Flow

```
Does Radix have a primitive for this behavior?
├─ YES → Use Pattern A: Radix Wrapper (default)
│        Examples: Dropdown, Tabs, Dialog, Tooltip, Accordion, Collapsible
│
└─ NO → Does it need shared state between children?
        ├─ YES → Use Pattern B: Custom Context
        │        Examples: Custom stepper, multi-select with tags, wizard
        │
        └─ NO → Use simple component (no compound needed)
                Examples: Button, Badge, Card, Alert
```

### Pattern A: Radix Wrapper (Default - 80% of cases)

**When to use**: Radix has a primitive for the behavior you need.

**File structure** (single file for simple wrappers):
```
src/components/design_system/component_name/
├── ComponentName.tsx        # Wraps Radix + adds Emotion styles
├── ComponentName.test.tsx
├── ComponentName.stories.tsx
└── index.ts                 # Re-exports
```

**Template**:
```tsx
// Collapsible.tsx
import { forwardRef, ComponentPropsWithoutRef } from "react";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import styled from "@emotion/styled";

// --- Root (pass-through) ---

const CollapsibleRoot = CollapsiblePrimitive.Root;

// --- Trigger (styled wrapper) ---

interface CollapsibleTriggerProps
  extends ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Trigger> {}

const CollapsibleTrigger = forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  ({ children, ...props }, ref) => (
    <StyledTrigger ref={ref} {...props}>
      {children}
    </StyledTrigger>
  )
);
CollapsibleTrigger.displayName = "CollapsibleTrigger";

// --- Content (styled wrapper) ---

interface CollapsibleContentProps
  extends ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content> {}

const CollapsibleContent = forwardRef<HTMLDivElement, CollapsibleContentProps>(
  ({ children, ...props }, ref) => (
    <StyledContent ref={ref} {...props}>
      {children}
    </StyledContent>
  )
);
CollapsibleContent.displayName = "CollapsibleContent";

// --- Styled Components ---

const StyledTrigger = styled(CollapsiblePrimitive.Trigger)(({ theme }) => ({
  cursor: "pointer",
  "&:hover:not(:disabled)": {
    backgroundColor: theme.colors.sysBackgroundSecondary,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimaryDefault}`,
    outlineOffset: 2,
  },
}));

const StyledContent = styled(CollapsiblePrimitive.Content)(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
  overflow: "hidden",
}));

// --- Exports (named, for tree-shaking) ---

export { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent };
export type { CollapsibleTriggerProps, CollapsibleContentProps };
```

**Usage**:
```tsx
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from "@/components/design_system/collapsible";

<CollapsibleRoot defaultOpen={false}>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Hidden content</CollapsibleContent>
</CollapsibleRoot>
```

### Pattern B: Custom Context (20% of cases)

**When to use**: Radix doesn't have a primitive for the behavior you need.

**File structure** (separate context file):
```
src/components/design_system/component_name/
├── ComponentName.tsx
├── ComponentName.context.ts   # Only for custom context
├── ComponentName.test.tsx
├── ComponentName.stories.tsx
└── index.ts
```

**Template**:
```tsx
// Stepper.context.ts
import { createContext, useContext } from "react";

interface StepperContextValue {
  currentStep: number;
  totalSteps: number;
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const StepperContext = createContext<StepperContextValue | null>(null);

export function useStepperContext() {
  const context = useContext(StepperContext);
  if (!context) {
    throw new Error("Stepper.* components must be used within <StepperRoot>");
  }
  return context;
}

export { StepperContext };
```

```tsx
// Stepper.tsx
import { forwardRef, useState, useMemo, ReactNode } from "react";
import styled from "@emotion/styled";
import { StepperContext, useStepperContext } from "./Stepper.context";

interface StepperRootProps {
  totalSteps: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  children: ReactNode;
}

const StepperRoot = forwardRef<HTMLDivElement, StepperRootProps>(
  ({ totalSteps, defaultStep = 0, onStepChange, children, ...props }, ref) => {
    const [currentStep, setCurrentStep] = useState(defaultStep);

    const goToStep = (step: number) => {
      const clamped = Math.max(0, Math.min(step, totalSteps - 1));
      setCurrentStep(clamped);
      onStepChange?.(clamped);
    };

    const value = useMemo(
      () => ({
        currentStep,
        totalSteps,
        goToStep,
        nextStep: () => goToStep(currentStep + 1),
        prevStep: () => goToStep(currentStep - 1),
      }),
      [currentStep, totalSteps]
    );

    return (
      <StepperContext.Provider value={value}>
        <Wrapper ref={ref} {...props}>{children}</Wrapper>
      </StepperContext.Provider>
    );
  }
);

const StepperStep = forwardRef<HTMLDivElement, { step: number; children: ReactNode }>(
  ({ step, children, ...props }, ref) => {
    const { currentStep } = useStepperContext();
    if (currentStep !== step) return null;
    return <div ref={ref} {...props}>{children}</div>;
  }
);

const StepperPrev = forwardRef<HTMLButtonElement, { children: ReactNode }>(
  ({ children, ...props }, ref) => {
    const { prevStep, currentStep } = useStepperContext();
    return (
      <button ref={ref} onClick={prevStep} disabled={currentStep === 0} {...props}>
        {children}
      </button>
    );
  }
);

const StepperNext = forwardRef<HTMLButtonElement, { children: ReactNode }>(
  ({ children, ...props }, ref) => {
    const { nextStep, currentStep, totalSteps } = useStepperContext();
    return (
      <button ref={ref} onClick={nextStep} disabled={currentStep === totalSteps - 1} {...props}>
        {children}
      </button>
    );
  }
);

const Wrapper = styled.div``;

// Named exports
export { StepperRoot, StepperStep, StepperPrev, StepperNext };
```

### Available Radix Primitives (Use Pattern A)

| Behavior | Radix Package |
|----------|---------------|
| Collapsible | `@radix-ui/react-collapsible` |
| Accordion | `@radix-ui/react-accordion` |
| Dialog/Modal | `@radix-ui/react-dialog` |
| Alert Dialog | `@radix-ui/react-alert-dialog` |
| Dropdown Menu | `@radix-ui/react-dropdown-menu` |
| Context Menu | `@radix-ui/react-context-menu` |
| Select | `@radix-ui/react-select` |
| Tabs | `@radix-ui/react-tabs` |
| Popover | `@radix-ui/react-popover` |
| Tooltip | `@radix-ui/react-tooltip` |
| Toggle | `@radix-ui/react-toggle` |
| Radio Group | `@radix-ui/react-radio-group` |
| Checkbox | `@radix-ui/react-checkbox` |
| Switch | `@radix-ui/react-switch` |

## Acceptance Criteria

### Functional Requirements

- [x] `stotles-ui/SKILL.md` includes new "Compound Components" section with:
  - Decision flow diagram
  - Pattern A: Radix Wrapper template
  - Pattern B: Custom Context template (for non-Radix cases)
  - Available Radix primitives table

- [x] `stotles-component-builder/SKILL.md` updated with:
  - Detection logic for compound vs simple components
  - Reference to compound pattern in stotles-ui skill

### Quality Gates

- [x] Skills pass manual review for clarity
- [x] Example code compiles without errors
- [x] Patterns align with existing Radix + Emotion stack

## MVP

### .claude/skills/stotles-ui/SKILL.md (additions)

Add new section after "## 2. Component Structure":

```markdown
## 2a. Compound Components

For components with multiple related sub-parts that share state.

### Decision Flow

\`\`\`
Does Radix have a primitive for this?
├─ YES → Use Radix Wrapper (Pattern A)
└─ NO → Use Custom Context (Pattern B)
\`\`\`

### Pattern A: Radix Wrapper (Default)

Wrap Radix primitives with Emotion styling. Radix handles behavior, you handle appearance.

\`\`\`tsx
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import styled from "@emotion/styled";

const CollapsibleRoot = CollapsiblePrimitive.Root;

const CollapsibleTrigger = styled(CollapsiblePrimitive.Trigger)(({ theme }) => ({
  cursor: "pointer",
  "&:focus-visible": {
    outline: \`2px solid \${theme.colors.sysPrimaryDefault}\`,
  },
}));

const CollapsibleContent = styled(CollapsiblePrimitive.Content)(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
}));

export { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent };
\`\`\`

**Usage:**
\`\`\`tsx
<CollapsibleRoot defaultOpen={false}>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</CollapsibleRoot>
\`\`\`

### Pattern B: Custom Context (When Radix Doesn't Apply)

Only use when building behavior Radix doesn't provide.

**File structure:**
\`\`\`
ComponentName/
├── ComponentName.tsx
├── ComponentName.context.ts   # Custom context
└── index.ts
\`\`\`

**Context file:**
\`\`\`tsx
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
\`\`\`

### Available Radix Primitives

| Behavior | Package |
|----------|---------|
| Collapsible | \`@radix-ui/react-collapsible\` |
| Accordion | \`@radix-ui/react-accordion\` |
| Dialog | \`@radix-ui/react-dialog\` |
| Dropdown | \`@radix-ui/react-dropdown-menu\` |
| Select | \`@radix-ui/react-select\` |
| Tabs | \`@radix-ui/react-tabs\` |
| Popover | \`@radix-ui/react-popover\` |
| Tooltip | \`@radix-ui/react-tooltip\` |

### Key Rules

1. **Radix first** - Check if Radix has it before writing custom context
2. **Named exports** - \`{ ComponentRoot, ComponentTrigger }\` for tree-shaking
3. **forwardRef always** - Every sub-component forwards refs
4. **displayName always** - Set on all sub-components
5. **Theme access** - Use \`({ theme }) =>\` in styled components
```

### .claude/skills/stotles-component-builder/SKILL.md (additions)

Add to "### Step 2: Analyze Design":

```markdown
- **Compound structure** → Look for parent/child relationships in Figma layers
  - If component has trigger + content areas: compound pattern
  - If component has repeating items: compound pattern
  - Check: Does Radix have this? → Use Radix wrapper
  - Reference: \`.claude/skills/stotles-ui/SKILL.md\` section "2a. Compound Components"
```

Add new section after "## Key Conventions":

```markdown
## Compound Component Detection

| Figma Structure | Pattern |
|-----------------|---------|
| Single frame, no variations | Simple component |
| Trigger + Content layers | Radix Collapsible/Dialog/Popover |
| Repeating "Item" layers | Radix Dropdown/Select/Tabs |
| Custom multi-step flow | Custom Context (Pattern B) |

**Default to Radix.** Only use custom context when Radix doesn't cover the behavior.
```

## References & Research

### Internal References
- Current dropdown: `src/components/dropdown_menu/index.tsx`
- Current tabs: `src/components/tabs/Tabs.tsx`
- Current collapsible: `src/components/collapsible/Collapsible.tsx`

### External References
- Josh Comeau file structure: https://www.joshwcomeau.com/react/file-structure/
- Kent C. Dodds compound components: https://kentcdodds.com/blog/compound-components-with-react-hooks
- Patterns.dev compound pattern: https://www.patterns.dev/react/compound-pattern/
- shadcn/ui anatomy: https://manupa.dev/blog/anatomy-of-shadcn-ui
