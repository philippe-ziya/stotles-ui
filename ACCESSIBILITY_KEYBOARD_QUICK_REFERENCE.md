# Quick Reference: WAI-ARIA Keyboard Navigation

## The Golden Rule
**Never intercept Tab. Let Tab move focus naturally to the next element on the page.**

---

## Keyboard Patterns

| Key | Purpose | preventDefault() | Example |
|-----|---------|------------------|---------|
| **Tab** | Move focus to NEXT element on page | ❌ NO | `setOpen(false)` |
| **Shift+Tab** | Move focus to PREVIOUS element on page | ❌ NO | `setOpen(false)` |
| **ArrowDown** | Move focus to NEXT option IN dropdown | ✓ YES | `setFocusedIndex(i => i + 1)` |
| **ArrowUp** | Move focus to PREVIOUS option IN dropdown | ✓ YES | `setFocusedIndex(i => i - 1)` |
| **Enter** | Activate/Select focused option | ✓ YES | `handleSelect(focusedIndex)` |
| **Escape** | Close dropdown/modal | ✓ YES | `setOpen(false)` |

---

## Critical Implementation Checklist

### ✓ DO:
- [ ] Keep DOM focus on input/trigger element
- [ ] Use `aria-activedescendant` for visual focus of options
- [ ] Call `preventDefault()` only for Arrow keys, Enter, Escape
- [ ] Let Tab close dropdown and move focus naturally
- [ ] Provide visible focus indicators (color, outline, etc.)
- [ ] Include all ARIA attributes (role, aria-expanded, aria-selected)
- [ ] Skip disabled options in arrow key navigation
- [ ] Test with keyboard only (no mouse)
- [ ] Test with screen readers (NVDA, JAWS, VoiceOver)

### ✗ DON'T:
- [ ] ❌ Prevent Tab with `e.preventDefault()`
- [ ] ❌ Move DOM focus into dropdown options
- [ ] ❌ Cycle through options with Tab key
- [ ] ❌ Skip ARIA attributes (role, aria-*)
- [ ] ❌ Forget visible focus indicator
- [ ] ❌ Use custom keyboard patterns not in WAI-ARIA spec
- [ ] ❌ Trap focus in non-modal dropdowns
- [ ] ❌ Lose focus after closing dropdown

---

## Code Snippets

### Tab Handling
```typescript
// ✓ CORRECT
case "Tab":
  setOpen(false);
  // Don't preventDefault()
  break;

// ❌ WRONG
case "Tab":
  e.preventDefault();
  focusNextOption();
  break;
```

### Arrow Key Handling
```typescript
// ✓ CORRECT
case "ArrowDown":
  e.preventDefault();
  setFocusedIndex(prev => prev + 1);
  break;

// ❌ WRONG
case "ArrowDown":
  nextOption.focus(); // Moves focus out of input!
  break;
```

### ARIA Attributes
```typescript
// ✓ CORRECT
<input
  role="combobox"
  aria-expanded={open}
  aria-activedescendant={focusedId}
  aria-controls="listbox-id"
/>

<div role="listbox" id="listbox-id">
  <div role="option" aria-selected={isSelected}>
    Option
  </div>
</div>

// ❌ WRONG
<div onClick={toggle}>Select</div>
<div onClick={select}>Option</div>
```

### Visual Focus
```typescript
// ✓ CORRECT
<StyledOption $isFocused={index === focusedIndex}>
  {label}
</StyledOption>

const StyledOption = styled.div<{ $isFocused: boolean }>`
  background-color: ${props => props.$isFocused ? "lightblue" : "white"};
  outline: ${props => props.$isFocused ? "2px solid blue" : "none"};
`;

// ❌ WRONG
<div>{label}</div> {/* No visual feedback */}
```

---

## ARIA Attributes Quick Reference

### On Trigger/Button
- `aria-haspopup="listbox"` - Opens a listbox
- `aria-expanded="true|false"` - Listbox is open or closed
- `aria-controls="id"` - Links to the listbox element
- `aria-label="..."` - Accessible name

### On Input (Combobox)
- `role="combobox"` - This is a combobox
- `aria-expanded="true|false"` - Dropdown is open or closed
- `aria-activedescendant="option-X"` - Currently focused option
- `aria-controls="listbox-id"` - Links to listbox

### On Listbox Container
- `role="listbox"` - This is a listbox
- `id="..."` - Must have ID for aria-controls link

### On Each Option
- `role="option"` - This is an option
- `aria-selected="true|false"` - Is this option selected
- `aria-disabled="true|false"` - Is this option disabled
- `id="option-X"` - Used by aria-activedescendant

---

## Test Checklist

- [ ] Tab moves to next form element (not trapped)
- [ ] Shift+Tab moves to previous form element
- [ ] ArrowDown highlights next option
- [ ] ArrowUp highlights previous option
- [ ] Enter selects highlighted option and closes dropdown
- [ ] Escape closes dropdown and returns focus
- [ ] Disabled options cannot be selected
- [ ] Disabled options are skipped by arrow keys
- [ ] Visual focus indicator is clearly visible
- [ ] Screen reader announces option information
- [ ] Screen reader announces selected state
- [ ] Screen reader announces disabled state
- [ ] Mouse and keyboard work together seamlessly
- [ ] Very long lists scroll correctly
- [ ] Search filters options correctly (if searchable)

---

## Reference Standards

- **W3C WAI-ARIA APG Listbox Pattern**
  https://www.w3.org/WAI/ARIA/apg/patterns/listbox/

- **W3C WAI-ARIA APG Combobox Pattern**
  https://www.w3.org/WAI/ARIA/apg/patterns/combobox/

- **WCAG 2.1.1 Keyboard**
  https://www.w3.org/WAI/WCAG21/Understanding/keyboard

- **WCAG 2.4.7 Focus Visible**
  https://www.w3.org/WAI/WCAG21/Understanding/focus-visible

---

## Common Mistakes & Fixes

### Mistake 1: Preventing Tab
```typescript
// ❌ WRONG - Traps user
e.preventDefault() in Tab case

// ✓ FIX - Just close dropdown
case "Tab": setOpen(false); break;
```

### Mistake 2: Moving Focus
```typescript
// ❌ WRONG - Breaks component
nextOption.focus()

// ✓ FIX - Update state
setFocusedIndex(i => i + 1)
```

### Mistake 3: Missing ARIA
```typescript
// ❌ WRONG - No semantics
<div onClick={toggle}>Select</div>

// ✓ FIX - Proper roles
<button aria-haspopup="listbox" aria-expanded={open}>
  Select
</button>
```

### Mistake 4: No Visual Focus
```typescript
// ❌ WRONG - Can't see focus
<div role="option">{label}</div>

// ✓ FIX - Add highlight
<div style={{ background: isFocused ? "blue" : "white" }}>
  {label}
</div>
```

### Mistake 5: Wrong Listener
```typescript
// ❌ WRONG - Input doesn't capture events
<input />
<div onKeyDown={handleArrow}>Options</div>

// ✓ FIX - Listen on input
<input onKeyDown={handleKeyDown} />
```

---

## Browser DevTools Testing

### Check DOM Focus
```javascript
// What element currently has focus?
console.log(document.activeElement);

// Should be input element, not an option!
```

### Check aria-activedescendant
```javascript
// What option is "visually" focused?
const input = document.querySelector('[role="combobox"]');
console.log(input.getAttribute("aria-activedescendant"));

// Should point to currently highlighted option
```

### Check ARIA Attributes
```javascript
// What ARIA attributes exist?
const input = document.querySelector('[role="combobox"]');
console.log({
  role: input.getAttribute("role"),
  ariaExpanded: input.getAttribute("aria-expanded"),
  ariaActiveDescendant: input.getAttribute("aria-activedescendant"),
  ariaControls: input.getAttribute("aria-controls"),
});
```

---

## Screen Reader Testing

### NVDA (Windows)
- Insert + Space = Activate
- Arrow keys = Navigate options
- Tab = Move to next element

### JAWS (Windows)
- Enter = Activate
- Arrow keys = Navigate
- Tab = Move to next element

### VoiceOver (macOS)
- VO + Space = Activate
- VO + Arrow keys = Navigate
- Tab = Move to next element

---

## Performance Notes

### Avoid These
- Large lists: Use virtualization (react-window, react-virtual)
- Complex ARIA updates: Batch updates with useCallback
- Event listener thrashing: Debounce if needed

### Optimize These
- `aria-activedescendant` updates: Minimal DOM changes
- `scrollIntoView()`: Use `block: "nearest"` for smooth scrolling
- Option filtering: Use useMemo for expensive operations

---

## When to Use Libraries

| Need | Library | Reason |
|------|---------|--------|
| Simple select | Radix UI | Implements WAI-ARIA by default |
| Searchable select | Headless UI | Has Combobox pattern |
| Complex dropdown | Radix UI Dropdown | Battle-tested keyboard handling |
| Modal dialog | Radix UI Dialog | Focus trap + escape handling |
| Custom component | Build your own | Follow W3C APG pattern exactly |

---

## Key Takeaways (TL;DR)

1. **Tab = Next page element** (never prevent)
2. **Arrows = Next option** (OK to prevent)
3. **Focus stays on input** (not in dropdown)
4. **Visual focus = aria-activedescendant** (not DOM focus)
5. **ARIA attributes = Required** (all of them)
6. **Test with keyboard** (no mouse allowed)
7. **Test with screen reader** (NVDA, JAWS, VO)

---

## Documentation Files

For detailed information, see:

- **Full Guide:** `/ACCESSIBILITY_KEYBOARD_PREVENTION.md`
- **Code Examples:** `/src/docs/code-examples/accessibility-keyboard.ts`
- **Interactive Docs:** `/src/docs/pages/AccessibilityKeyboardGuideDocs.tsx`
- **Implementation:** `/src/components/select/Select.tsx`

---

**Last Updated:** January 29, 2026
**Confidence Level:** High - Based on W3C WAI-ARIA APG specifications
**Apply To:** Select, Dropdown, Modal, Combobox, and all interactive components
