# Stotles Design Environment Setup Guide

A standalone development environment for designing and building UI components that match the Stotles codebase conventions.

---

## Quick Start

```bash
# 1. Create project
npx create-vite@latest stotles-design --template react-ts
cd stotles-design

# 2. Install dependencies
npm install @emotion/styled @emotion/react @radix-ui/react-collapsible @radix-ui/react-dropdown-menu @emotion/is-prop-valid

# 3. Install Storybook
npx storybook@latest init

# 4. Copy your uploaded component files into src/components/
# 5. Start developing
npm run storybook
```

---

## Project Structure

After setup, your project should look like this:

```
stotles-design/
├── src/
│   ├── components/
│   │   ├── button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── Button.test.tsx
│   │   ├── collapsible/
│   │   │   ├── Collapsible.tsx
│   │   │   ├── Collapsible.stories.tsx
│   │   │   ├── Collapsible.test.tsx
│   │   │   └── Collapsible.module.scss
│   │   └── dropdown-menu/
│   │       ├── DropdownMenu.tsx
│   │       ├── DropdownMenuItem.tsx
│   │       ├── DropdownMenuTrigger.tsx
│   │       ├── DropdownMenuSeparator.tsx
│   │       ├── DropdownMenu.stories.tsx
│   │       └── index.tsx
│   ├── lib/
│   │   ├── icons/
│   │   │   └── untitled_ui/
│   │   │       └── UIcon.tsx          # Icon component stub
│   │   └── themes/
│   │       └── colors.ts              # Color tokens
│   ├── styles/
│   │   ├── animations.ts              # Animation utilities
│   │   ├── themes.ts                  # Theme definition
│   │   ├── utility-components.tsx     # Text, etc.
│   │   └── colours.scss               # SCSS color variables
│   └── App.tsx
├── .storybook/
│   ├── main.ts
│   └── preview.tsx                    # Theme provider setup
├── package.json
└── tsconfig.json
```

---

## Step-by-Step Setup

### Step 1: Create the Project

```bash
npx create-vite@latest stotles-design --template react-ts
cd stotles-design
```

### Step 2: Install Dependencies

```bash
# Core styling
npm install @emotion/styled @emotion/react @emotion/is-prop-valid

# Radix UI primitives (accessibility)
npm install @radix-ui/react-collapsible @radix-ui/react-dropdown-menu

# SCSS support (for legacy CSS modules)
npm install -D sass
```

### Step 3: Install Storybook

```bash
npx storybook@latest init
```

When prompted, select "Yes" to install the recommended addons.

### Step 4: Create the Theme System

Create `src/lib/themes/colors.ts`:

```typescript
// Color tokens - these should match your main codebase
// Ask your engineers for the actual values

export const sysPrimaryDefault = "#2563EB";
export const sysPrimaryHover = "#1D4ED8";
export const sysPrimaryPressed = "#1E40AF";
export const sysPrimarySubtle = "#EFF6FF";
export const sysPrimarySubtleAlt = "#DBEAFE";

export const sysDestructiveDefault = "#DC2626";
export const sysDestructiveHover = "#B91C1C";
export const sysDestructivePressed = "#991B1B";
export const sysDestructiveSubtle = "#FEF2F2";
export const sysDestructiveSubtleAlt = "#FEE2E2";

export const sysTextDefault = "#111827";
export const sysTextSecondary = "#6B7280";
export const sysTextInactive = "#9CA3AF";
export const sysTextWhite = "#FFFFFF";

export const sysBackgroundDefault = "#FFFFFF";
export const sysBackgroundAlternative = "#F9FAFB";
export const sysBackgroundInactive = "#F3F4F6";

export const sysBorderDecorative = "#E5E7EB";
```

Create `src/styles/themes.ts`:

```typescript
import * as colors from "../lib/themes/colors";

export type ColorProp = keyof typeof theme.colors | string;

export const theme = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  colors: {
    sysPrimaryDefault: colors.sysPrimaryDefault,
    sysPrimaryHover: colors.sysPrimaryHover,
    sysPrimaryPressed: colors.sysPrimaryPressed,
    sysPrimarySubtle: colors.sysPrimarySubtle,
    sysPrimarySubtleAlt: colors.sysPrimarySubtleAlt,
    
    sysDestructiveDefault: colors.sysDestructiveDefault,
    sysDestructiveHover: colors.sysDestructiveHover,
    sysDestructivePressed: colors.sysDestructivePressed,
    sysDestructiveSubtle: colors.sysDestructiveSubtle,
    sysDestructiveSubtleAlt: colors.sysDestructiveSubtleAlt,
    
    sysTextDefault: colors.sysTextDefault,
    sysTextSecondary: colors.sysTextSecondary,
    sysTextInactive: colors.sysTextInactive,
    sysTextWhite: colors.sysTextWhite,
    
    sysBackgroundDefault: colors.sysBackgroundDefault,
    sysBackgroundAlternative: colors.sysBackgroundAlternative,
    sysBackgroundInactive: colors.sysBackgroundInactive,
    
    sysBorderDecorative: colors.sysBorderDecorative,
  },
};

export type Theme = typeof theme;

// Helper function used in components
export const getColorFromTheme = (
  color: ColorProp | undefined,
  theme: Theme
): string | undefined => {
  if (!color) return undefined;
  if (color in theme.colors) {
    return theme.colors[color as keyof typeof theme.colors];
  }
  return color; // Return as-is if it's a custom color string
};
```

Create `src/styles/animations.ts`:

```typescript
import { keyframes } from "@emotion/react";

export const smoothTransition = "all 0.2s ease-in-out";

export const fadeInAndSlideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;
```

Create `src/styles/utility-components.tsx`:

```typescript
import styled from "@emotion/styled";
import { theme, ColorProp, getColorFromTheme } from "./themes";

type TextProps = {
  color?: ColorProp;
  description?: boolean;
  ellipsis?: boolean;
};

export const Text = styled.span<TextProps>(({ color, description, ellipsis }) => ({
  color: color ? getColorFromTheme(color, theme) : "inherit",
  fontSize: description ? 12 : 14,
  lineHeight: description ? "16px" : "20px",
  ...(ellipsis && {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }),
}));
```

Create `src/styles/colours.scss`:

```scss
// SCSS color variables for CSS modules (legacy)
$grey50: #E5E7EB;
$text-primary: #111827;
$text-secondary: #6B7280;
$sysBackgroundAlternative: #F9FAFB;
```

### Step 5: Create Icon Component Stub

Create `src/lib/icons/untitled_ui/UIcon.tsx`:

```typescript
import React from "react";

// Icon names used in your components
type IconName = 
  | "file02"
  | "settings01"
  | "xCircle"
  | "infoCircle"
  | "chevronDown"
  | "spinner"
  | "user"
  | string; // Allow any string for flexibility

export type IconProps = {
  icon: IconName;
  size?: number;
  color?: string;
  fill?: string;
  className?: string;
};

/**
 * Stub icon component for design environment.
 * Replace with actual icons or use a library like lucide-react.
 */
const UIcon: React.FC<IconProps> = ({ 
  icon, 
  size = 16, 
  color = "currentColor",
  className 
}) => {
  // Simple placeholder - replace with actual icon library
  // Options: lucide-react, heroicons, or your actual UIcon implementation
  
  if (icon === "chevronDown") {
    return (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke={color}
        strokeWidth="2"
        className={className}
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    );
  }
  
  if (icon === "spinner") {
    return (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        className={className}
        style={{ animation: "spin 1s linear infinite" }}
      >
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" fill="none" opacity="0.25" />
        <path d="M12 2a10 10 0 0 1 10 10" stroke={color} strokeWidth="2" fill="none" />
      </svg>
    );
  }

  // Default placeholder for other icons
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke={color}
      strokeWidth="2"
      className={className}
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <text x="12" y="16" fontSize="8" textAnchor="middle" fill={color}>
        {icon.slice(0, 2)}
      </text>
    </svg>
  );
};

export default UIcon;
```

### Step 6: Configure Storybook Theme Provider

Update `.storybook/preview.tsx`:

```tsx
import React from "react";
import type { Preview } from "@storybook/react";
import { ThemeProvider } from "@emotion/react";
import { theme } from "../src/styles/themes";

// Global styles
import "../src/index.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#FFFFFF" },
        { name: "dark", value: "#1F2937" },
        { name: "grey", value: "#F3F4F6" },
      ],
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <Story />
      </ThemeProvider>
    ),
  ],
};

export default preview;
```

### Step 7: Add Global Styles

Update `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

### Step 8: Copy Your Component Files

Copy the uploaded files into the appropriate folders, updating import paths:

**For Button component** (`src/components/button/Button.tsx`):
- Change: `import UIcon from "../../../lib/icons/untitled_ui/UIcon"`
- To: `import UIcon from "../../lib/icons/untitled_ui/UIcon"`

Similar path updates for other imports.

---

## Creating New Components

When creating new components, follow these conventions from your codebase:

### File Structure

```
src/components/my-component/
├── MyComponent.tsx           # Main component
├── MyComponent.stories.tsx   # Storybook stories
├── MyComponent.test.tsx      # Tests (optional for design work)
└── MyComponent.module.scss   # Only if using CSS modules
```

### Component Template

```tsx
import React, { forwardRef, Ref } from "react";
import styled from "@emotion/styled";

/**
 * Props for the MyComponent component
 * @property label - Main text to display
 * @property variant - Visual variant (default, outlined)
 * @property disabled - Whether the component is disabled
 */
type MyComponentProps = {
  label: string;
  variant?: "default" | "outlined";
  disabled?: boolean;
  children?: React.ReactNode;
};

const MyComponentInternal = (
  { label, variant = "default", disabled = false, children }: MyComponentProps,
  ref: Ref<HTMLDivElement>
) => {
  return (
    <Wrapper ref={ref} variant={variant} disabled={disabled}>
      <Label>{label}</Label>
      {children}
    </Wrapper>
  );
};

const Wrapper = styled.div<{ variant: string; disabled: boolean }>(
  ({ theme, variant, disabled }) => ({
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    borderRadius: 4,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    
    ...(variant === "default" && {
      backgroundColor: theme.colors.sysBackgroundDefault,
      border: `1px solid ${theme.colors.sysBorderDecorative}`,
    }),
    
    ...(variant === "outlined" && {
      backgroundColor: "transparent",
      border: `1px solid ${theme.colors.sysPrimaryDefault}`,
    }),
    
    "&:hover": {
      backgroundColor: theme.colors.sysBackgroundAlternative,
    },
  })
);

const Label = styled.span(({ theme }) => ({
  color: theme.colors.sysTextDefault,
  fontSize: 14,
  lineHeight: "20px",
}));

/**
 * MyComponent description here
 *
 * @example
 * ```tsx
 * <MyComponent label="Hello" variant="outlined" />
 * ```
 */
const MyComponent = forwardRef(MyComponentInternal);
MyComponent.displayName = "MyComponent";

export default MyComponent;
```

### Story Template

```tsx
import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import MyComponent from "./MyComponent";

const meta: Meta<typeof MyComponent> = {
  title: "Design System v4 / MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
  parameters: {
    chromatic: {
      disableSnapshot: true,
    },
  },
  argTypes: {
    variant: {
      options: ["default", "outlined"],
      control: { type: "inline-radio" },
    },
    disabled: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
  args: {
    label: "My Component",
    variant: "default",
    disabled: false,
  },
};

export const Outlined: Story = {
  args: {
    label: "Outlined variant",
    variant: "outlined",
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled state",
    disabled: true,
  },
};
```

---

## Code Conventions Checklist

When building components, ensure they follow these patterns from your codebase:

### Styling
- [ ] Use `@emotion/styled` for new components
- [ ] Access theme via `({ theme }) => ({ ... })`
- [ ] Use theme color tokens: `theme.colors.sysPrimaryDefault`
- [ ] Use conditional styling with spread: `...(condition && { styles })`
- [ ] Include hover, active, focus-visible, and disabled states

### TypeScript
- [ ] Define props types above the component
- [ ] Use JSDoc comments for props documentation
- [ ] Use discriminated unions for mutually exclusive props
- [ ] Export prop types if they might be needed elsewhere

### Accessibility
- [ ] Use Radix UI primitives when available
- [ ] Include proper ARIA attributes
- [ ] Support keyboard navigation
- [ ] Handle disabled states properly (including on links)

### Component Structure
- [ ] Use `forwardRef` when the component might need a ref
- [ ] Set `displayName` for debugging
- [ ] Export as default
- [ ] Include example in JSDoc

---

## Running the Environment

```bash
# Start Storybook (recommended for component development)
npm run storybook

# Start Vite dev server (for testing in an app context)
npm run dev

# Build for production
npm run build
```

---

## Handing Off to Engineers

When your component is ready:

1. **Export the files**: Copy the entire component folder
2. **Document dependencies**: Note any new npm packages used
3. **Update import paths**: Engineers will adjust paths for the main codebase
4. **Test coverage**: Optionally include `.test.tsx` file following the existing pattern

### Handoff Checklist
- [ ] Component file(s)
- [ ] Stories file (helps engineers understand usage)
- [ ] Any new color tokens or theme additions
- [ ] List of dependencies (if any new ones)

---

## Troubleshooting

### "Theme is undefined" errors
Make sure the ThemeProvider is wrapping your component in `.storybook/preview.tsx`

### Import path errors
Double-check relative paths. Common structure:
- From component to theme: `../../styles/themes`
- From component to icons: `../../lib/icons/untitled_ui/UIcon`

### SCSS modules not working
Ensure `sass` is installed: `npm install -D sass`

### Emotion types not working
Add to `tsconfig.json`:
```json
{
  "compilerOptions": {
    "jsxImportSource": "@emotion/react"
  }
}
```

---

## Next Steps for Claude Code

When you start working in Claude Code with this project:

1. **Tell Claude Code to examine your uploaded files first** — including any additional styling files you have
2. **Ask it to set up the project** following this guide
3. **Request it matches your existing patterns** when creating new components

Example prompt for Claude Code:
> "Look at the files in my project directory, especially the styling files in /styles and /lib/themes. Set up a new component called `Card` that follows the same patterns as Button.tsx and Collapsible.tsx."

---

## Files to Request from Engineers

To make this environment more accurate, ask your engineers for:

1. **Full color tokens** — `colors.ts` or equivalent
2. **Theme definition** — the complete theme object
3. **Icon component** — `UIcon.tsx` or icon library details
4. **Any shared utilities** — `Text`, `Divider`, etc.
5. **Typography tokens** — font sizes, weights, line heights
