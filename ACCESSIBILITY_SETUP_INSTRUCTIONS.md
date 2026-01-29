# Accessibility Documentation Setup Instructions

## What Was Created

Complete WAI-ARIA keyboard navigation prevention documentation for Select components and other interactive UI elements. This documentation prevents one of the most common accessibility mistakes: intercepting the Tab key.

## Files Created

### 1. Quick Reference Guide
- **Location:** `/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md`
- **Size:** 8.6 KB
- **Purpose:** Fast lookup for developers
- **Contains:** 
  - Golden Rule
  - Keyboard patterns table
  - Code snippets
  - ARIA quick reference
  - Test checklist

### 2. Comprehensive Prevention Guide
- **Location:** `/ACCESSIBILITY_KEYBOARD_PREVENTION.md`
- **Size:** 23 KB
- **Purpose:** Deep dive into prevention strategies
- **Contains:**
  - 4 complete prevention strategies
  - 6 common mistakes with solutions
  - Reference standards
  - Testing guidelines
  - Implementation examples

### 3. Interactive Documentation Page
- **Location:** `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx`
- **Size:** 25 KB
- **Purpose:** Interactive docs in component library
- **Contains:**
  - All prevention strategies
  - Styled components and sections
  - Code examples
  - Checklists
  - Key takeaways

### 4. Code Examples File
- **Location:** `/src/docs/code-examples/accessibility-keyboard.ts`
- **Size:** 16 KB
- **Purpose:** Copy-paste ready code
- **Contains:**
  - Wrong implementations (7 examples)
  - Correct implementations (7 examples)
  - Working complete example
  - Comparison examples
  - Jest test examples

### 5. Documentation Index
- **Location:** `/ACCESSIBILITY_DOCUMENTATION_INDEX.md`
- **Size:** ~15 KB
- **Purpose:** Navigation guide for all documents
- **Contains:**
  - File overview
  - 4 prevention strategies summary
  - How to use resources
  - Integration with workflow
  - Troubleshooting guide

## Quick Start

### For Developers
1. Read `/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md` (5 minutes)
2. Reference tables when implementing components
3. Copy code from `/src/docs/code-examples/accessibility-keyboard.ts`
4. Study `/src/components/select/Select.tsx` for real implementation

### For Accessibility Auditors
1. Read `/ACCESSIBILITY_KEYBOARD_PREVENTION.md` (20 minutes)
2. Use testing checklist from Strategy 3
3. Reference standards in Strategy 5
4. Check code against common mistakes in Strategy 4

### For Team Leads/Designers
1. Open `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx` in browser
2. Present key takeaways section to team
3. Reference prevention strategies in design reviews

## The Golden Rule (Remember This!)

**Never intercept Tab key. Let Tab move focus naturally to the next element on the page.**

```typescript
// ❌ WRONG
case "Tab":
  e.preventDefault();
  focusNextOption();
  break;

// ✓ CORRECT
case "Tab":
  setOpen(false); // Just close dropdown
  break;
```

## 4 Prevention Strategies at a Glance

### Strategy 1: Keyboard Pattern Rule
| Key | Purpose | preventDefault() |
|-----|---------|-----------------|
| Tab/Shift+Tab | Next/prev element | ❌ Never |
| Arrow Up/Down | Navigate options | ✓ Yes |
| Enter | Select option | ✓ Yes |
| Escape | Close dropdown | ✓ Yes |

### Strategy 2: Best Practices
1. Use aria-activedescendant for visual focus (not DOM focus)
2. Keep DOM focus on input element
3. Tab should close dropdown, not cycle
4. Include all ARIA attributes

### Strategy 3: Testing Checklist
- 9 keyboard navigation tests
- 3 assistive technology tests
- 2 hybrid tests

### Strategy 4: Common Mistakes
1. Preventing Tab (breaks navigation)
2. Moving DOM focus (breaks input)
3. Missing ARIA (breaks screen readers)
4. No visual focus (breaks keyboard UX)
5. Wrong event listeners (breaks arrows)
6. Focus not returned (loses context)
7. Disabled options selectable (violates rules)

## Using the Documentation

### When Implementing Components
```
1. Reference Quick Reference → Keyboard Patterns table
2. Copy code → Code Examples file
3. Study example → Select.tsx implementation
4. Test → Strategy 3 checklist
```

### When Reviewing Code
```
1. Check → Strategy 4 common mistakes
2. Verify → aria-activedescendant usage
3. Test → Complete Strategy 3 checklist
```

### When Auditing Accessibility
```
1. Read → Full Prevention Guide
2. Run → Strategy 3 testing checklist
3. Check → Against Standards (Strategy 5)
4. Document → Using Prevention Strategies
```

## File Locations for Easy Access

```
/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md
  ↑ Use this for quick answers

/ACCESSIBILITY_KEYBOARD_PREVENTION.md
  ↑ Use this for complete understanding

/ACCESSIBILITY_DOCUMENTATION_INDEX.md
  ↑ Use this to navigate all resources

/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx
  ↑ Use this in component library browser

/src/docs/code-examples/accessibility-keyboard.ts
  ↑ Use this for copy-paste code

/src/components/select/Select.tsx
  ↑ Use this to see real implementation
```

## Key Implementation Points

From our Select.tsx component (the reference implementation):

**Tab Handling (Lines 206-210)**
```typescript
case "Tab":
  // Don't prevent default - let browser handle Tab navigation
  // Just close the dropdown so focus moves to next/prev element
  setOpen(false);
  break;
```

**aria-activedescendant Usage (Line 273)**
```typescript
<StyledSearchList ref={listRef} role="listbox">
  {/* Options with role="option" and aria attributes */}
</StyledSearchList>
```

**DOM Focus on Input (Line 265)**
```typescript
<StyledPopoverContent
  onOpenAutoFocus={(e) => e.preventDefault()}
  onKeyDown={handleKeyDown} // Handlers capture events from input
>
  <StyledSearchInput ref={inputRef} /> {/* Focus stays here */}
</StyledPopoverContent>
```

## Testing Your Implementation

### Keyboard Testing
```javascript
// In browser DevTools console:
// 1. Press Tab - focus should move to next element
// 2. Check which element has focus:
console.log(document.activeElement);
// Should be the input, not an option
```

### Screen Reader Testing
- NVDA (Windows): https://www.nvaccess.org/
- JAWS (Windows): https://www.freedomscientific.com/
- VoiceOver (macOS): Built-in

### Automated Testing
```typescript
test("Tab moves focus to next element", () => {
  render(<SelectWithNextElement />);
  const input = screen.getByRole("combobox");
  const nextButton = screen.getByRole("button", { name: "Next" });

  input.focus();
  userEvent.tab();

  expect(nextButton).toHaveFocus();
});
```

## Standards This Follows

All strategies are based on:
- W3C WAI-ARIA APG Listbox Pattern
- W3C WAI-ARIA APG Combobox Pattern
- WCAG 2.1.1 Keyboard Accessibility
- WCAG 2.4.7 Focus Visible

See `/ACCESSIBILITY_KEYBOARD_PREVENTION.md` (Strategy 5) for links.

## Common Issues & Solutions

| Issue | Solution | Reference |
|-------|----------|-----------|
| Tab cycles through options | Remove preventDefault() | Quick Ref + Prevention Guide |
| Focus moved out of input | Use aria-activedescendant | Prevention Guide Strategy 2 |
| Screen reader can't read | Add ARIA attributes | Prevention Guide Strategy 2 |
| Can't see focus with keyboard | Add visual indicator | Prevention Guide Strategy 4 |
| Arrows don't navigate | Listen on input, not dropdown | Prevention Guide Strategy 4 |

## Next Steps

1. **Read the Quick Reference** (5 minutes)
   - Bookmark `/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md`

2. **Study the Implementation** (10 minutes)
   - Review `/src/components/select/Select.tsx` lines 181-230

3. **Run the Tests** (15 minutes)
   - Use checklist from Prevention Guide Strategy 3

4. **Implement in Your Component** (30 minutes)
   - Copy pattern from Select.tsx
   - Copy test cases from code-examples

5. **Review with Team** (Optional)
   - Share `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx`
   - Present key takeaways section

## Questions?

All documentation includes:
- Clear explanations
- Before/after code examples
- Why something matters
- How to test it
- References to standards

If something is unclear, expand the relevant section or reference the full Prevention Guide.

## Maintenance

Documentation is maintained in:
- `/ACCESSIBILITY_KEYBOARD_PREVENTION.md` - Main source
- `/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md` - Quick lookup
- `/ACCESSIBILITY_DOCUMENTATION_INDEX.md` - Navigation
- Code examples stay in `/src/docs/code-examples/accessibility-keyboard.ts`
- Interactive docs in `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx`

**Last Updated:** January 29, 2026
**Status:** Ready for team use
**Review Schedule:** Quarterly or when W3C specs update

---

## Summary

You now have comprehensive, multi-format documentation preventing WAI-ARIA keyboard navigation issues:

✓ Quick reference for developers
✓ Deep guide for implementers
✓ Interactive docs for team viewing
✓ Code examples for copy-paste
✓ Navigation guide for easy access
✓ Real implementation to study
✓ Testing checklist to verify
✓ Standards references

All based on official W3C WAI-ARIA specifications.

**Start with:** `/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md` (5 min read)
**Then reference:** Specific files as needed
**Remember:** Never prevent Tab key!
