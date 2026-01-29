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
- **Compound structure** → Look for parent/child relationships in Figma layers
  - If component has trigger + content areas: compound pattern
  - If component has repeating items: compound pattern
  - Check: Does Radix have this? → Use Radix wrapper
  - Reference: `.claude/skills/stotles-ui/SKILL.md` section "2a. Compound Components"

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

## Compound Component Detection

| Figma Structure | Pattern |
|-----------------|---------|
| Single frame, no variations | Simple component |
| Trigger + Content layers | Radix Collapsible/Dialog/Popover |
| Repeating "Item" layers | Radix Dropdown/Select/Tabs |
| Custom multi-step flow | Custom Context (Pattern B) |

**Default to Radix.** Only use custom context when Radix doesn't cover the behavior.

See `.claude/skills/stotles-ui/SKILL.md` section "2a. Compound Components" for full patterns.

## Keyboard Navigation Checklist

For any component with popups, dropdowns, or focus management:

- [ ] Tab moves focus to next element on page (never trapped)
- [ ] Arrow keys navigate within component (options, items)
- [ ] Escape closes any open popups
- [ ] Enter activates/selects focused item
- [ ] **Never call `e.preventDefault()` on Tab key**

See: `/ACCESSIBILITY_KEYBOARD_PREVENTION.md` for full WAI-ARIA guide.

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
3. **Design System Site**: Create or update docs page (see below)

---

## Design System Site Integration

When creating a new component, add it to the design system documentation site.

### Files to Create/Update

| Purpose | Path |
|---------|------|
| Docs page | `src/docs/pages/[ComponentName]Docs.tsx` |
| Code examples | `src/docs/code-examples/[component-name].ts` |
| Router | `src/docs/index.tsx` |
| Sidebar nav | `src/docs/components/DocsSidebar.tsx` |

### Step 1: Create Code Examples File

Create `src/docs/code-examples/[component-name].ts`:

```ts
// ComponentName code examples

export const componentNameExamples = {
  default: `import ComponentName from 'components/component_name/ComponentName';

function Example() {
  return <ComponentName>Default</ComponentName>;
}`,

  variant: `import ComponentName from 'components/component_name/ComponentName';

function Example() {
  return <ComponentName variant="secondary">Secondary</ComponentName>;
}`,
};
```

### Step 2: Create Docs Page

Create `src/docs/pages/[ComponentName]Docs.tsx`:

```tsx
// ComponentName documentation

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";
import ComponentName from "components/component_name/ComponentName";
import ComponentPreview from "../components/ComponentPreview";
import { componentNameExamples } from "../code-examples/component-name";

function ComponentNameDocs() {
  return (
    <div>
      <Text h1>ComponentName</Text>
      <Description>
        Brief description of what this component does and when to use it.
      </Description>

      <ComponentPreview title="Default" code={componentNameExamples.default}>
        <ComponentName>Default</ComponentName>
      </ComponentPreview>

      <Section>
        <Text h2>Variants</Text>
        <Text color="sysTextSecondary">
          Description of variant usage.
        </Text>
      </Section>

      <ComponentPreview title="Secondary" code={componentNameExamples.variant}>
        <ComponentName variant="secondary">Secondary</ComponentName>
      </ComponentPreview>
    </div>
  );
}

export default ComponentNameDocs;

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 600,
  lineHeight: "170%",
}));

const Section = styled.section({
  marginTop: 48,
  marginBottom: 24,

  "& h2": {
    marginBottom: 8,
  },
});
```

### Step 3: Add Route

In `src/docs/index.tsx`, add:

1. **Import** (alphabetically with other component imports):
```tsx
import ComponentNameDocs from "./pages/ComponentNameDocs";
```

2. **Route** (alphabetically within Routes):
```tsx
<Route path="/component-name" element={<ComponentNameDocs />} />
```

### Step 4: Add to Sidebar Navigation

In `src/docs/components/DocsSidebar.tsx`, add to `componentItems` array **in alphabetical order**:

```tsx
const componentItems = [
  { path: "/alert", label: "Alert" },
  // ... insert alphabetically
  { path: "/component-name", label: "ComponentName" },
  // ...
];
```

### Updating Existing Components

If the component already has a docs page, update the existing page instead:

1. Add new `ComponentPreview` sections for new variants/states
2. Add corresponding code examples to the examples file
3. Keep sections organized by category (variants, states, sizes, etc.)

### Reference Examples

| Component | Docs Page | Examples |
|-----------|-----------|----------|
| Badge | `src/docs/pages/BadgeDocs.tsx` | `src/docs/code-examples/badge.ts` |
| Button | `src/docs/pages/ButtonDocs.tsx` | `src/docs/code-examples/button.ts` |
