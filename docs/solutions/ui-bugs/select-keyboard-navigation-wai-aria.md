---
title: "Fix Select Keyboard Navigation to Follow WAI-ARIA Standards"
category: "ui-bugs"
tags: [accessibility, keyboard-navigation, wai-aria, select, radix-ui]
module: "select"
symptoms: "Tab key trapped in dropdown, couldn't tab to next form element"
severity: "medium"
date: "2026-01-29"
---

# Fix Select Keyboard Navigation to Follow WAI-ARIA Standards

## Problem

The `SearchableSelect` component intercepted the Tab key with `e.preventDefault()` and used it to cycle through options, trapping focus inside the dropdown.

**Symptom:** When a user opened a searchable select dropdown and pressed Tab, instead of moving to the next form element, the focus cycled through dropdown options. Users couldn't tab out of the component.

## Root Cause

Custom keyboard handling that violated WAI-ARIA listbox/combobox patterns:

```tsx
// ❌ WRONG: This was the problematic code
case "Tab":
  e.preventDefault(); // BREAKS standard navigation!
  if (e.shiftKey) {
    setFocusedIndex((prev) => prev - 1);
  } else {
    setFocusedIndex((prev) => prev + 1);
  }
  break;
```

## Solution

Follow WAI-ARIA keyboard navigation standards:

| Key | Correct Behavior |
|-----|------------------|
| **Tab/Shift+Tab** | Move focus BETWEEN widgets (close dropdown, focus next/prev element) |
| **Arrow Up/Down** | Navigate WITHIN widget (cycle through options) |
| **Enter** | Select focused option and close dropdown |
| **Escape** | Close dropdown without selecting |

**Fixed code:**

```tsx
// ✅ CORRECT: Let browser handle Tab navigation
case "Tab":
  // Don't preventDefault - let browser handle Tab
  setOpen(false); // Just close the dropdown
  break;
```

**File:** `src/components/select/Select.tsx` (lines 206-210)

## Prevention

### Golden Rule
**Never intercept Tab to cycle through internal options.** Let Tab close the dropdown and move focus naturally to the next element on the page.

### Testing Checklist
- [ ] Tab from dropdown moves to next form element
- [ ] Shift+Tab from dropdown moves to previous form element
- [ ] Arrow keys navigate options within dropdown
- [ ] Escape closes dropdown
- [ ] Enter selects focused option

## References

- [WAI-ARIA Listbox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/)
- [WAI-ARIA Combobox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
- [WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html)
- Full guide: `/ACCESSIBILITY_KEYBOARD_PREVENTION.md`
