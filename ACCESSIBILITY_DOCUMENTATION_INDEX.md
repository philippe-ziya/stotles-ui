# Accessibility Keyboard Navigation Documentation Index

## Overview

This documentation provides comprehensive prevention strategies for WAI-ARIA keyboard navigation issues in Select components and other interactive UI elements. All strategies are based on official W3C WAI-ARIA specifications and proven accessibility best practices.

---

## Documentation Files

### 1. Quick Reference Guide
**File:** `/ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md`
**Purpose:** Fast lookup for keyboard patterns and common mistakes
**Audience:** Developers who need quick answers
**Contents:**
- Golden Rule (never prevent Tab)
- Keyboard patterns table (Tab, Arrow, Enter, Escape)
- Code snippets (correct vs wrong)
- ARIA attributes quick reference
- Test checklist
- Common mistakes & fixes

**Use this when:** You need a quick answer about keyboard handling

---

### 2. Comprehensive Prevention Guide
**File:** `/ACCESSIBILITY_KEYBOARD_PREVENTION.md`
**Purpose:** Deep dive into WAI-ARIA patterns and prevention strategies
**Audience:** Developers implementing custom components, accessibility auditors
**Contents:**
- Critical issue explanation (Tab interception)
- Prevention Strategy 1: WAI-ARIA Keyboard Pattern Rule
- Prevention Strategy 2: Best Practices for Custom Dropdowns
  - Using aria-activedescendant
  - Keeping DOM focus on input
  - Tab behavior
  - ARIA attributes implementation
- Prevention Strategy 3: Comprehensive Testing Checklist
- Prevention Strategy 4: Common Mistakes & Solutions
- Prevention Strategy 5: Reference Sources & Standards
- Prevention Strategy 6: Correct Implementation Example
- Summary and Key Takeaways

**Use this when:** You're building a custom component or auditing accessibility

---

### 3. Interactive Documentation Page
**File:** `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx`
**Purpose:** Interactive, styled documentation within the component library
**Audience:** All team members (designers, developers, QA)
**Contents:**
- Same comprehensive content as Prevention Guide
- Interactive styled components
- Formatted sections with visual hierarchy
- Code examples with syntax
- Styled checklist with checkboxes
- Reference sources with links
- Takeaway box with key points

**Use this when:** Viewing the documentation in the component library or presenting to team

---

### 4. Code Examples File
**File:** `/src/docs/code-examples/accessibility-keyboard.ts`
**Purpose:** Copy-paste ready code examples
**Audience:** Developers implementing features
**Contents:**
- Wrong implementations (Tab prevention, moving focus, missing ARIA, etc.)
- Correct implementations (Tab handling, focus management, ARIA, etc.)
- Complete working example of SearchableSelect
- Comparison examples (correct vs wrong)
- Testing code examples (Jest + React Testing Library)

**Use this when:** You need working code to reference or test with

---

## The 4 Prevention Strategies

### Strategy 1: WAI-ARIA Keyboard Pattern Rule

The fundamental rule for all interactive components:

| Key | Scope | preventDefault() |
|-----|-------|-----------------|
| Tab / Shift+Tab | Between widgets | ❌ Never |
| Arrow Up / Down | Within widget | ✓ Yes |
| Enter | Activate | ✓ Yes |
| Escape | Close/Cancel | ✓ Yes |

**Golden Rule:** Never intercept Tab to cycle through internal options.

**Key Takeaway:** Tab moves focus to the next element on the page, not within a component.

---

### Strategy 2: Best Practices for Custom Dropdowns

#### 2.1 Use aria-activedescendant for Visual Focus
- Track visual focus of options without moving DOM focus
- Keep focus on the trigger/input element
- Screen readers announce the active option

#### 2.2 Keep DOM Focus on Trigger/Input
- Don't move DOM focus into the dropdown menu
- Only move visual focus using aria-activedescendant
- Users can still type/search in input

#### 2.3 Tab Should Close Dropdown
- When Tab is pressed, close the dropdown
- Don't prevent default—let browser handle Tab
- Focus will naturally move to next element

#### 2.4 Implement Proper ARIA Attributes
- `role="listbox"` on container
- `role="option"` on each item
- `aria-expanded` on trigger
- `aria-activedescendant` on input
- `aria-selected` on options
- `aria-disabled` on disabled items

---

### Strategy 3: Testing Checklist

#### Keyboard Navigation Tests
1. Tab from input moves to next form element
2. Shift+Tab moves to previous form element
3. Arrow Down navigates to next option
4. Arrow Up navigates to previous option
5. Enter selects focused option
6. Escape closes dropdown
7. Disabled options are skipped
8. Very long list scrolls correctly
9. Search filters options (if searchable)

#### Assistive Technology Tests
10. Screen reader announces option information
11. Screen reader announces dropdown open/close
12. Screen reader announces aria-activedescendant changes

#### Hybrid Tests
13. Mouse and keyboard work together seamlessly
14. Mouse hover updates visual focus

---

### Strategy 4: Common Mistakes to Avoid

1. **Preventing Tab Key** - Breaks standard page navigation
2. **Moving DOM Focus Into Dropdown** - Breaks component structure
3. **Missing ARIA Attributes** - Screen readers can't understand component
4. **No Visible Focus Indicator** - Keyboard users can't see what's focused
5. **Arrow Keys Don't Work** - Event handlers on wrong elements
6. **Focus Not Returned** - User loses keyboard context
7. **Disabled Options Selectable** - Violates accessibility rules

For each mistake, the documentation provides:
- Problem explanation
- Code example of wrong implementation
- Solution with correct code
- Impact statement

---

## File Structure

```
stotles-ui/
├── ACCESSIBILITY_DOCUMENTATION_INDEX.md (this file)
├── ACCESSIBILITY_KEYBOARD_PREVENTION.md (comprehensive guide)
├── ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md (quick lookup)
│
├── src/
│   ├── components/
│   │   └── select/
│   │       └── Select.tsx (implementation reference)
│   │
│   └── docs/
│       ├── pages/
│       │   └── AccessibilityKeyboardGuideDocs.tsx (interactive docs)
│       │
│       └── code-examples/
│           └── accessibility-keyboard.ts (code examples)
```

---

## How to Use These Resources

### For Quick Reference
→ Use `ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md`
- Looking for a keyboard pattern? Check the table
- Need a code snippet? Copy from the snippets section
- Making a mistake? Check the common mistakes section

### For Understanding the Full Context
→ Read `ACCESSIBILITY_KEYBOARD_PREVENTION.md`
- New to accessibility? Start with "Why This Is Wrong"
- Implementing custom component? Study Prevention Strategies 2 & 4
- Auditing a component? Use Testing Checklist (Strategy 3)

### For Interactive Learning
→ Visit `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx` in component library
- Styled, formatted documentation
- Easy to navigate with headings
- Visual distinction of sections
- Good for presentations and team discussions

### For Copy-Paste Code
→ Reference `/src/docs/code-examples/accessibility-keyboard.ts`
- Wrong implementations (learn what NOT to do)
- Correct implementations (learn what TO do)
- Testing examples (see how to test accessibility)

### For Implementation Reference
→ Check `/src/components/select/Select.tsx`
- Real, production code
- Shows proper Tab handling (line 206-210)
- Shows aria-activedescendant usage (line 273)
- Shows DOM focus management (line 265)
- Shows visual focus tracking (line 296-298)

---

## Key Points Summary

### Never Do This
```typescript
// ❌ WRONG: Intercept Tab
case "Tab":
  e.preventDefault();
  focusNextOption();
  break;

// ❌ WRONG: Move DOM focus
const handleArrow = () => nextOption.focus();

// ❌ WRONG: Skip ARIA
<div onClick={toggle}>Select</div>
```

### Always Do This
```typescript
// ✓ CORRECT: Let Tab close dropdown
case "Tab":
  setOpen(false); // No preventDefault()
  break;

// ✓ CORRECT: Update visual focus state
const handleArrow = () => setFocusedIndex(i => i + 1);

// ✓ CORRECT: Include ARIA
<button aria-haspopup="listbox" aria-expanded={open}>
  <input role="combobox" aria-activedescendant={focusedId} />
</button>
```

---

## Standards & References

All prevention strategies are based on:

1. **W3C WAI-ARIA APG Listbox Pattern**
   - https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
   - Defines keyboard patterns for listbox widgets

2. **W3C WAI-ARIA APG Combobox Pattern**
   - https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
   - Defines keyboard patterns for searchable selects

3. **WCAG 2.1.1 Keyboard Accessibility**
   - https://www.w3.org/WAI/WCAG21/Understanding/keyboard
   - Ensures all functionality available from keyboard

4. **WCAG 2.4.7 Focus Visible**
   - https://www.w3.org/WAI/WCAG21/Understanding/focus-visible
   - Ensures visible focus indicators for keyboard users

5. **WCAG 2.1.2 No Keyboard Trap**
   - https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap
   - Ensures users can escape from components

---

## Testing With Different Tools

### Keyboard Testing
- Use keyboard only (no mouse)
- Test Tab, Shift+Tab, Arrows, Enter, Escape
- Check `document.activeElement` in DevTools

### Screen Reader Testing
- NVDA (Windows) - https://www.nvaccess.org/
- JAWS (Windows) - https://www.freedomscientific.com/products/software/jaws/
- VoiceOver (macOS/iOS) - Built-in

### Automated Testing
- Jest + React Testing Library
- See code examples in `accessibility-keyboard.ts`

### Manual Accessibility Audit
- Use WebAIM tools - https://webaim.org/articles/
- Use WAVE - https://wave.webaim.org/
- Use axe DevTools - https://www.deque.com/axe/devtools/

---

## Integration with Your Workflow

### During Development
1. Reference `ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md`
2. Copy code examples from `accessibility-keyboard.ts`
3. Refer to `/src/components/select/Select.tsx` as implementation guide

### During Code Review
1. Use testing checklist from Strategy 3
2. Check for Tab prevention (Strategy 4, Mistake 1)
3. Verify aria-activedescendant usage (Strategy 2, Practice 2.1)

### During QA Testing
1. Use testing checklist from Strategy 3
2. Test with keyboard only
3. Test with screen reader
4. Compare against `Select.tsx` implementation

### During Accessibility Audit
1. Read full `ACCESSIBILITY_KEYBOARD_PREVENTION.md`
2. Use testing checklist for comprehensive evaluation
3. Reference standards for compliance
4. Document findings against prevention strategies

---

## Troubleshooting Guide

### Issue: Tab is cycling through options instead of leaving component
**Solution:** Remove `e.preventDefault()` from Tab case
**Prevention Strategy:** Strategy 2, Practice 2.3
**Reference:** ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md

### Issue: Focus moved out of input, can't type
**Solution:** Remove `.focus()` call on options, use aria-activedescendant instead
**Prevention Strategy:** Strategy 2, Practice 2.1
**Reference:** ACCESSIBILITY_KEYBOARD_PREVENTION.md (Mistake 2)

### Issue: Screen reader doesn't understand component
**Solution:** Add role="listbox", role="option", aria-* attributes
**Prevention Strategy:** Strategy 2, Practice 2.4
**Reference:** ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md (ARIA Attributes section)

### Issue: Can't see which option is focused with keyboard
**Solution:** Add visual indicator (background color, outline)
**Prevention Strategy:** Strategy 4, Mistake 4
**Reference:** ACCESSIBILITY_KEYBOARD_PREVENTION.md (Mistake 4)

### Issue: Arrow keys don't navigate options
**Solution:** Attach keyboard handler to input, not dropdown container
**Prevention Strategy:** Strategy 4, Mistake 5
**Reference:** ACCESSIBILITY_KEYBOARD_PREVENTION.md (Mistake 5)

---

## When to Reference Each File

| Situation | File | Section |
|-----------|------|---------|
| Quick keyboard pattern lookup | Quick Reference | Keyboard Patterns table |
| Copy code example | Code Examples | Section matching your need |
| Understand Tab issue | Prevention Guide | Strategy 1 & 4 Mistake 1 |
| Implement custom dropdown | Prevention Guide | Strategy 2 (all practices) |
| Screen reader testing | Prevention Guide | Strategy 3 (AT tests) |
| Learn from real code | Select.tsx | Lines 181-230 |
| Present to team | Interactive Docs | Use in browser |

---

## Maintenance & Updates

This documentation is:
- ✓ Based on current W3C standards (as of 2026-01-29)
- ✓ Aligned with Radix UI implementation
- ✓ Validated against Select.tsx component
- ✓ Ready for team training

**Last Updated:** January 29, 2026
**Next Review:** Quarterly or when WAI-ARIA specs update
**Owner:** Accessibility Team
**Status:** Active - All developers should review

---

## Quick Links for Common Tasks

**Need to know if Tab should be prevented?**
→ ACCESSIBILITY_KEYBOARD_QUICK_REFERENCE.md (Table)

**Building a custom select component?**
→ ACCESSIBILITY_KEYBOARD_PREVENTION.md (Strategy 2)

**Testing accessibility?**
→ ACCESSIBILITY_KEYBOARD_PREVENTION.md (Strategy 3)

**Want code to copy?**
→ /src/docs/code-examples/accessibility-keyboard.ts

**Need to explain to team?**
→ /src/docs/pages/AccessibilityKeyboardGuideDocs.tsx

**Real implementation to study?**
→ /src/components/select/Select.tsx

---

## Summary

This comprehensive documentation prevents WAI-ARIA keyboard navigation issues through 4 prevention strategies:

1. **Keyboard Pattern Rule** - Tab vs Arrow keys, when to preventDefault()
2. **Best Practices** - aria-activedescendant, DOM focus, ARIA attributes
3. **Testing Checklist** - 13 test cases covering keyboard and AT
4. **Common Mistakes** - 7 mistakes with solutions

Use these resources during development, code review, testing, and auditing to ensure all interactive components are fully accessible to keyboard users and assistive technology.

All strategies are based on official W3C WAI-ARIA specifications and proven best practices.
