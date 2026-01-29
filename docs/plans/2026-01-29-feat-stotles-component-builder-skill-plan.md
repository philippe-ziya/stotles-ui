---
title: "feat: Stotles Component Builder Skill"
type: feat
date: 2026-01-29
---

# Stotles Component Builder Skill

## Overview

Create a Claude Code skill that generates React components from Figma designs following Stotles conventions.

## Problem Statement

Building design system components from Figma requires manually extracting values and writing boilerplate. This skill automates that by using Figma MCP to fetch design data and generating convention-compliant code.

## Proposed Solution

Create a minimal skill at `.claude/skills/stotles-component-builder/SKILL.md` with:

1. **3-step workflow** - Fetch → Analyze → Generate
2. **Single file output** - Just ComponentName.tsx (stories/tests on request)
3. **No lookup tables** - Claude reads source files directly
4. **Reference existing skill** - Points to stotles-ui for conventions

## Skill Content

```markdown
---
name: stotles-component-builder
description: Generate React components from Figma designs following Stotles conventions
triggers:
  - figma component
  - build component
  - component from figma
---

# Stotles Component Builder

Generate a React component from a Figma design using the Stotles design system.

## Prerequisites

- Figma MCP tools available
- Read `.claude/skills/stotles-ui/SKILL.md` for conventions

## Workflow

### Step 1: Fetch Figma Data

Parse the Figma URL to extract fileKey and nodeId:
- `figma.com/file/{fileKey}/...?node-id={nodeId}`
- `figma.com/design/{fileKey}/...?node-id={nodeId}`

Call `mcp__figma__get_figma_data` with those parameters.

### Step 2: Analyze Design

From the Figma data, identify:
- **Colors** → Match to tokens in `src/lib/themes/colors.ts`
- **Typography** → Match to theme font tokens in `src/styles/theme.ts`
- **Spacing/sizing** → Use standard values (4, 8, 12, 16, 24, 32)
- **Interactive states** → Look for Hover/Focus/Disabled variants
- **Structure** → Determine base element (div, button, input)

If a color doesn't match existing tokens, add a `// TODO: verify color` comment.

### Step 3: Generate Component

Create `src/components/{snake_case_name}/ComponentName.tsx`

Reference `src/components/button/Button.tsx` as the canonical example.

## Component Template

```tsx
import { forwardRef, ComponentPropsWithoutRef } from "react";
import styled from "@emotion/styled";
import { smoothTransition } from "styles/animations";

// --- Types ---

interface ComponentNameProps extends ComponentPropsWithoutRef<"div"> {
  /** Visual style variant */
  variant?: "primary" | "secondary";
  /** Disabled state */
  disabled?: boolean;
}

// --- Component ---

const ComponentNameInternal = (
  { variant = "primary", disabled, children, ...rest }: ComponentNameProps,
  ref: React.Ref<HTMLDivElement>
) => {
  return (
    <Wrapper ref={ref} $variant={variant} aria-disabled={disabled} {...rest}>
      {children}
    </Wrapper>
  );
};

// --- Styled Components ---

interface WrapperProps {
  $variant: "primary" | "secondary";
}

const Wrapper = styled.div<WrapperProps>(({ theme, $variant }) => ({
  fontFamily: theme.fontFamily,
  transition: smoothTransition,
  ...($variant === "primary" && {
    backgroundColor: theme.colors.sysPrimaryDefault,
    color: theme.colors.sysTextWhite,
  }),
  ...($variant === "secondary" && {
    backgroundColor: theme.colors.sysBackgroundDefault,
    color: theme.colors.sysTextDefault,
    border: `1px solid ${theme.colors.sysBorderDecorative}`,
  }),
  "&:hover:not([aria-disabled='true'])": {
    backgroundColor: theme.colors.sysPrimaryHover,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.colors.sysPrimarySubtleAlt}`,
  },
  "&[aria-disabled='true']": {
    cursor: "not-allowed",
    opacity: 0.5,
  },
}));

const ComponentName = forwardRef(ComponentNameInternal);
ComponentName.displayName = "ComponentName";

export default ComponentName;
```

## Key Conventions

- **Transient props**: Use `$` prefix (e.g., `$variant`) to prevent DOM warnings
- **Type safety**: Use exact union types, not `string`
- **Props extension**: Always extend `ComponentPropsWithoutRef<"element">`
- **Hover guard**: Use `:not([aria-disabled='true'])` on hover states
- **forwardRef**: Always use with `displayName`

## What NOT to Generate

- **Stories** - Ask user: "Want me to create a Storybook file?"
- **Tests** - Ask user: "Want me to create a test file?"
- **New tokens** - Use existing theme tokens only

## Reference Files

| Purpose | Path |
|---------|------|
| Conventions | `.claude/skills/stotles-ui/SKILL.md` |
| Theme | `src/styles/theme.ts` |
| Colors | `src/lib/themes/colors.ts` |
| Example | `src/components/button/Button.tsx` |

## After Generation

1. Ask if user wants stories/tests
2. Run `npx tsc --noEmit` to verify it compiles
```

## Files to Create

| Action | Path |
|--------|------|
| Create | `.claude/skills/stotles-component-builder/SKILL.md` |

## Acceptance Criteria

- [x] Skill file created and loads when invoked
- [x] Generated component compiles without errors
- [x] Generated code follows stotles-ui conventions

## What's Deferred to v2

- Automatic Storybook generation
- Automatic test generation
- Radix primitive detection
- Image/icon downloading
- Variant recognition tables

These will be added if users request them after using v1.
