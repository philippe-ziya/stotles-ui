# WAI-ARIA Keyboard Navigation Prevention Guide

## Critical Issue: Tab Key Interception

A common accessibility mistake is **intercepting the Tab key to cycle through internal options**. This breaks keyboard navigation and violates WAI-ARIA specifications.

### Why This Is Wrong

```typescript
// ❌ WRONG: Intercepting Tab to cycle options
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Tab") {
    e.preventDefault(); // BREAKS standard navigation!
    focusNextOption();
  }
}

// This violates:
// - WAI-ARIA keyboard interaction patterns
// - WCAG 2.1.1 Keyboard accessibility
// - User expectations for Tab key behavior
```

**Impact:** Users expect Tab to move focus BETWEEN widgets (to the next form element), not WITHIN a widget. Intercepting it breaks keyboard navigation for the entire page.

---

## Prevention Strategy 1: WAI-ARIA Keyboard Pattern Rule

The fundamental rule for accessible interactive components:

### Tab / Shift+Tab
**Move focus BETWEEN widgets (next/previous element on page)**
- Tab from Select trigger → Next form element
- Shift+Tab from Select trigger → Previous form element

### Arrow Keys (↑ ↓)
**Navigate WITHIN a widget (options in dropdown/modal)**
- ArrowDown → Next option in dropdown
- ArrowUp → Previous option in dropdown

### Enter
**Activate/Select currently focused option**
- Enter → Select the highlighted option and close dropdown

### Escape
**Close popup and return focus to trigger**
- Escape → Close dropdown, focus returns to trigger button

### Golden Rule
**Never intercept Tab to cycle through internal options. Let Tab close the dropdown and move focus naturally to the next element on the page.**

---

## Prevention Strategy 2: Best Practices for Custom Dropdowns

### 2.1 Use aria-activedescendant for Visual Focus

Track visual focus of options without moving DOM focus. Keep focus on the trigger/input element.

```typescript
// Correct: DOM focus stays on input, visual focus tracked separately
const SearchableSelect = () => {
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(); // Only prevent default for arrows
        setFocusedIndex((prev) => prev + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => prev - 1);
        break;
      case "Tab":
        // Don't preventDefault! Let browser handle Tab
        setOpen(false); // Just close the dropdown
        break;
    }
  };

  return (
    <input
      ref={inputRef}
      role="combobox"
      aria-expanded={open}
      aria-activedescendant={focusedIndex >= 0 ? `option-${focusedIndex}` : ""}
      onKeyDown={handleKeyDown}
    />
  );
};
```

**Key Points:**
- DOM focus stays on input element
- Visual focus tracked with state variable
- aria-activedescendant points to currently "focused" option
- Screen readers announce the active option to users

### 2.2 Keep DOM Focus on Trigger/Input

Don't move DOM focus into the dropdown menu. Only move visual focus using aria-activedescendant or highlighting.

```typescript
// Correct: Focus stays on input element
<input
  type="text"
  role="combobox"
  aria-expanded={open}
  aria-activedescendant={focusedId}
  onKeyDown={handleKeyDown}
  ref={inputRef}
/>

// Options are highlighted visually, not focused
<div role="listbox">
  {options.map((option, index) => (
    <div
      key={option.value}
      id={`option-${index}`}
      role="option"
      aria-selected={option.value === value}
      // Visual highlight when focused
      data-focused={index === focusedIndex}
      style={{
        backgroundColor: index === focusedIndex ? "lightblue" : "white",
      }}
    >
      {option.label}
    </div>
  ))}
</div>
```

**Why This Works:**
- Users can type to filter/search in the input
- Arrow keys work intuitively from input
- Tab moves to next page element (expected behavior)
- Screen readers announce option as active without moving focus

### 2.3 Tab Should Close Dropdown

When Tab is pressed, close the dropdown without preventing default. Focus will naturally move to the next element.

```typescript
// Correct: Tab closes dropdown and allows focus to move
const handleKeyDown = (e: React.KeyboardEvent) => {
  switch (e.key) {
    case "Tab":
      // DON'T preventDefault() - let browser handle Tab
      setOpen(false); // Just close the dropdown
      // Focus will move to next element automatically
      break;

    case "Escape":
      e.preventDefault();
      setOpen(false);
      // Optionally refocus the trigger if desired
      triggerRef.current?.focus();
      break;

    case "ArrowDown":
      e.preventDefault(); // OK to prevent for arrow keys
      setFocusedIndex((prev) => prev + 1);
      break;

    case "Enter":
      e.preventDefault();
      selectOption(focusedIndex);
      break;
  }
};
```

**Critical Distinction:**
- `e.preventDefault()` on Tab → BREAKS standard navigation
- `e.preventDefault()` on Arrow keys → CORRECT, prevents page scroll
- `e.preventDefault()` on Enter → CORRECT, prevents form submission
- `e.preventDefault()` on Escape → OPTIONAL, but usually good

### 2.4 Implement Proper ARIA Attributes

Use semantic ARIA attributes to communicate state to assistive technologies.

```typescript
// Select/Combobox Pattern
<button
  aria-haspopup="listbox"
  aria-expanded={open}
  aria-controls="listbox-id"
  aria-label="Select an option"
>
  {selectedOption || "Choose..."}
</button>

<div id="listbox-id" role="listbox" hidden={!open}>
  {options.map((option, index) => (
    <div
      id={`option-${index}`}
      role="option"
      aria-selected={option.value === selectedValue}
      aria-disabled={option.disabled}
    >
      {option.label}
    </div>
  ))}
</div>

// Modal/Dialog Pattern (for custom modals)
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <h2 id="modal-title">Modal Title</h2>
  <p id="modal-description">Modal description</p>
</div>
```

**ARIA Attributes to Include:**
- `role="listbox"` on dropdown container
- `role="option"` on each option
- `aria-expanded` on trigger (true when open, false when closed)
- `aria-selected` on options (true for selected)
- `aria-activedescendant` on input (id of visually focused option)
- `aria-disabled` on disabled options
- `aria-controls` linking trigger to listbox
- `aria-label` or `aria-labelledby` for describing purpose

---

## Prevention Strategy 3: Testing Checklist

### Keyboard Navigation Tests
- [ ] **Tab from input moves to next form element**
  - Expectation: Focus should move to the next focusable element on the page (not cycle through options)
  - Test: Press Tab in the Select input. Use browser dev tools to see which element gets focus.

- [ ] **Shift+Tab moves to previous form element**
  - Expectation: Focus should move to the previous focusable element
  - Test: Press Shift+Tab in the Select input. Verify focus moves backward.

- [ ] **Arrow Down navigates to next option**
  - Expectation: Visual focus moves to next option with highlighting, but DOM focus stays on input
  - Test: Press ArrowDown when dropdown is open. Check `document.activeElement` - should still be input.

- [ ] **Arrow Up navigates to previous option**
  - Expectation: Visual focus moves to previous option
  - Test: Press ArrowUp multiple times. Should wrap around to last option.

- [ ] **Enter selects focused option**
  - Expectation: Currently highlighted option is selected, dropdown closes
  - Test: Navigate to option with arrows, press Enter. Option should be selected, dropdown hidden.

- [ ] **Escape closes dropdown**
  - Expectation: Dropdown closes, DOM focus remains on trigger/input
  - Test: Open dropdown, press Escape. Check that `document.activeElement` is still the input.

- [ ] **Disabled options are skipped**
  - Expectation: Arrow keys skip disabled options, Enter doesn't select them
  - Test: Add disabled option, navigate past it. Should jump to next enabled option.

### Assistive Technology Tests
- [ ] **Screen reader announces option information**
  - Test with: NVDA (Windows), JAWS (Windows), VoiceOver (macOS/iOS)
  - Expectations:
    - Options announced with label
    - Selected state announced
    - Disabled state announced
    - Total count announced (e.g., "1 of 5")

- [ ] **Screen reader announces dropdown open/close**
  - Test opening and closing dropdown
  - Should announce something like "listbox expanded" or "menu opened"

- [ ] **Screen reader announces aria-activedescendant changes**
  - Test navigating with arrow keys
  - Should announce which option is now active

### Mouse + Keyboard Hybrid Tests
- [ ] **Mouse and keyboard work together seamlessly**
  - Open dropdown with mouse, navigate with keyboard, select with Enter
  - Or vice versa: navigate with keyboard, click with mouse
  - No conflicts should occur

- [ ] **Mouse hover updates visual focus**
  - Hover over options with mouse while keyboard focus is elsewhere
  - Options should highlight on hover

### Edge Cases
- [ ] **Very long list scrolls correctly**
  - Arrow keys scroll viewport to keep focused item visible
  - Test: `focusedItem.scrollIntoView({ block: "nearest" })`

- [ ] **Search filters options correctly**
  - For searchable selects, typing updates filtered list
  - Arrow key focusing should work on filtered results

- [ ] **Empty state is handled**
  - When no options match search, appropriate message shown
  - Arrow keys don't crash

---

## Prevention Strategy 4: Common Mistakes to Avoid

### Mistake 1: Preventing Tab Key
```typescript
// ❌ WRONG: This breaks keyboard navigation!
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Tab") {
    e.preventDefault();
    focusNextOption(); // Traps user in component!
  }
};
```

**Problem:** Prevents Tab from moving focus to the next element on the page. Users with keyboards or switch devices will be trapped.

**Solution:** Never prevent Tab. Instead, close the dropdown:
```typescript
case "Tab":
  // DON'T preventDefault()
  setOpen(false); // Close dropdown, focus will move naturally
  break;
```

### Mistake 2: Moving DOM Focus Into Dropdown
```typescript
// ❌ WRONG: DOM focus shouldn't move into dropdown
const handleArrowDown = () => {
  const nextOption = getNextOption();
  nextOption.focus(); // ❌ Moves focus out of input!
};
```

**Problem:** This breaks the component structure. Input loses focus, typing stops working.

**Solution:** Use aria-activedescendant to track visual focus:
```typescript
const handleArrowDown = () => {
  setFocusedIndex((prev) => prev + 1); // Just update state
  // aria-activedescendant will update DOM attribute
};
```

### Mistake 3: Missing ARIA Attributes
```typescript
// ❌ WRONG: No ARIA attributes
<div onClick={toggleDropdown}>
  Select an option
</div>

<div hidden={!open}>
  <div onClick={handleSelect}>Option 1</div>
</div>
```

**Problem:** Screen readers won't understand this as a select/listbox. Semantic information is lost.

**Solution:** Always include proper ARIA:
```typescript
<button
  aria-haspopup="listbox"
  aria-expanded={open}
  aria-controls="listbox-id"
>
  {value || "Select..."}
</button>

<div id="listbox-id" role="listbox">
  <div role="option" aria-selected={isSelected}>
    Option 1
  </div>
</div>
```

### Mistake 4: No Visible Focus Indicator
```typescript
// ❌ WRONG: No visual feedback for keyboard focus
<div role="option">Option</div>

// No outline, no background highlight, no indication that this has focus
```

**Problem:** Keyboard users need to see which option is visually focused.

**Solution:** Add visual indicators:
```typescript
<div
  role="option"
  data-focused={isFocused}
  style={{
    backgroundColor: isFocused ? "lightblue" : "transparent",
    outline: isFocused ? "2px solid blue" : "none",
  }}
>
  Option
</div>
```

### Mistake 5: Arrow Keys Don't Work with Searchable
```typescript
// ❌ WRONG: Arrow key handling only on dropdown
<input />

<div onKeyDown={handleArrowDown}> {/* Event not captured by input */}
  Option 1
</div>
```

**Problem:** Input captures key events before they reach dropdown container.

**Solution:** Attach keyboard handlers to the input element:
```typescript
<input
  onKeyDown={handleKeyDown} // Attach here
  role="combobox"
  aria-expanded={open}
  aria-activedescendant={focusedId}
/>
```

### Mistake 6: Not Handling Focus Return After Close
```typescript
// ❌ WRONG: Focus is lost after closing dropdown
const handleSelect = (value) => {
  setSelected(value);
  setOpen(false);
  // User clicks outside, focus is nowhere
};
```

**Problem:** After closing, keyboard user doesn't know where focus went.

**Solution:** Return focus to trigger:
```typescript
const handleSelect = (value) => {
  setSelected(value);
  setOpen(false);
  triggerRef.current?.focus(); // Return focus explicitly
};
```

---

## Prevention Strategy 5: Reference Sources & Standards

### Official WAI-ARIA Specifications

1. **W3C WAI-ARIA APG Listbox Pattern**
   - https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
   - Specification for keyboard interaction and ARIA attributes in listbox widgets
   - Used in Select dropdowns
   - Key requirements:
     - Owner element: role="listbox"
     - Focusable items: role="option"
     - Keyboard support: Arrow keys, Enter, Escape
     - Focus management: aria-activedescendant

2. **W3C WAI-ARIA APG Combobox Pattern**
   - https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
   - Specification for searchable selects with input fields
   - Details keyboard interaction for both input and listbox
   - Key requirements:
     - Textbox with role="combobox"
     - Input combined with listbox popup
     - Arrow key navigation within listbox
     - Character keys for search/filtering

3. **W3C WAI-ARIA APG Dialog (Modal) Pattern**
   - https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
   - Specification for keyboard navigation in modal dialogs
   - Critical for preventing Tab from leaving the modal
   - Key requirements:
     - role="dialog" with aria-modal="true"
     - Focus trap (Tab stays within dialog)
     - Escape closes dialog
     - Initial focus managed appropriately

### WCAG Success Criteria

4. **WCAG 2.1.1 Keyboard (Level A)**
   - https://www.w3.org/WAI/WCAG21/Understanding/keyboard
   - All functionality available from keyboard
   - No keyboard trap (except for modal/dialog)
   - No reliance on specific keyboard patterns beyond standard

5. **WCAG 2.4.7 Focus Visible (Level AA)**
   - https://www.w3.org/WAI/WCAG21/Understanding/focus-visible
   - Users must see which element has keyboard focus
   - Either browser default or custom visible indicator required
   - Outline, background color, or underline commonly used

6. **WCAG 2.1.2 No Keyboard Trap (Level A)**
   - https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap
   - Keyboard focus must not be trapped in component
   - Exception: modals/dialogs intentionally trap focus with escape to exit

7. **WCAG 3.2.1 On Focus (Level A)**
   - https://www.w3.org/WAI/WCAG21/Understanding/on-focus
   - Focus change shouldn't cause unexpected context changes
   - Opening a dropdown is acceptable context change
   - But focus moving unexpectedly is not

### Implementation References

8. **Radix UI Documentation**
   - https://www.radix-ui.com/docs/primitives/components/select
   - Our Select component built on Radix UI
   - Implements WAI-ARIA patterns automatically
   - Good reference for understanding underlying implementation

9. **Stotles UI Select Component**
   - `/Users/philippeziya/projects/stotles-ui/src/components/select/Select.tsx`
   - Complete, correct implementation
   - Shows proper Tab handling: `case "Tab": setOpen(false);`
   - Shows proper aria-activedescendant usage
   - Shows proper DOM focus management

---

## Prevention Strategy 6: Correct Implementation Example

Our Select component at `src/components/select/Select.tsx` demonstrates all best practices:

### Key Implementation Details

**1. Searchable Select Implementation**
```typescript
// Lines 181-219: Keyboard handling in SearchableSelect
const handleKeyDown = (e: React.KeyboardEvent) => {
  const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);

  switch (e.key) {
    case "Escape":
      e.preventDefault();
      setOpen(false);
      break;

    case "ArrowDown":
      e.preventDefault(); // OK to prevent for arrow keys
      setFocusedIndex((prev) => {
        const nextIndex = prev + 1;
        return nextIndex >= enabledOptions.length ? 0 : nextIndex;
      });
      break;

    case "ArrowUp":
      e.preventDefault();
      setFocusedIndex((prev) => {
        const nextIndex = prev - 1;
        return nextIndex < 0 ? enabledOptions.length - 1 : nextIndex;
      });
      break;

    case "Tab":
      // Don't prevent default - let browser handle Tab navigation
      // Just close the dropdown so focus moves to next/prev element
      setOpen(false);
      break;

    case "Enter":
      e.preventDefault();
      if (focusedIndex >= 0 && focusedIndex < enabledOptions.length) {
        handleSelect(enabledOptions[focusedIndex].value);
      }
      break;
  }
};
```

**2. aria-activedescendant Usage**
```typescript
// Line 273: Listbox with role and proper ARIA
<StyledSearchList ref={listRef} role="listbox">
  {filteredOptions.map((option, index) => {
    // ...
    return (
      <StyledSearchItem
        key={option.value}
        data-search-item
        role="option"
        aria-selected={option.value === currentValue}
        aria-disabled={option.disabled}
        // Visual focus tracked with state
        $focused={isFocused}
      >
        {option.label}
      </StyledSearchItem>
    );
  })}
</StyledSearchList>
```

**3. DOM Focus on Input**
```typescript
// Line 265: Focus stays on input element
<StyledPopoverContent
  align={align}
  side={side}
  sideOffset={4}
  onOpenAutoFocus={(e) => e.preventDefault()}
  onKeyDown={handleKeyDown} // Handlers on PopoverContent capture events from input
>
  <StyledSearchInput
    ref={inputRef}
    placeholder="Search..."
    value={searchValue}
    onChange={(e) => setSearchValue(e.target.value)}
    aria-label="Search options"
  />
```

**4. Visual Focus Management**
```typescript
// Lines 222-230: Scroll focused item into view
useEffect(() => {
  if (focusedIndex >= 0 && listRef.current) {
    const items = listRef.current.querySelectorAll("[data-search-item]");
    const focusedItem = items[focusedIndex] as HTMLElement;
    if (focusedItem) {
      focusedItem.scrollIntoView({ block: "nearest" });
    }
  }
}, [focusedIndex]);
```

### Radix UI Select (Simple Use Case)

For non-searchable selects, we use Radix UI's SelectPrimitive which handles everything:
```typescript
<SelectPrimitive.Root disabled={disabled} {...props}>
  <StyledTrigger aria-label="Select">
    <SelectPrimitive.Value placeholder={placeholder} />
    <StyledIcon><UIcon icon="chevronDown" size={16} /></StyledIcon>
  </StyledTrigger>

  <SelectPrimitive.Portal>
    <StyledContent position="popper" align={align} side={side} sideOffset={4}>
      <StyledViewport>
        {options.map((option) => (
          <StyledItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
            <StyledItemIndicator>
              <UIcon icon="checkOutlined" size={16} />
            </StyledItemIndicator>
          </StyledItem>
        ))}
      </StyledViewport>
    </StyledContent>
  </SelectPrimitive.Portal>
</SelectPrimitive.Root>
```

**Why Radix UI works:**
- Implements WAI-ARIA Listbox pattern by default
- Handles Tab correctly (closes dropdown)
- Handles Arrow keys correctly (navigates options)
- Manages focus correctly (aria-activedescendant)
- Provides all ARIA attributes automatically

---

## Summary: Key Takeaways

1. **Tab moves between widgets, not within**
   - Never prevent Tab to cycle through internal options
   - Tab should close dropdown and move focus to next element

2. **Arrow keys navigate within widgets**
   - Use ArrowUp/ArrowDown for option navigation
   - Prevent default to avoid page scroll
   - Keep DOM focus on input, use aria-activedescendant for visual focus

3. **Keep focus on trigger/input**
   - Don't move DOM focus into dropdown
   - Use aria-activedescendant to track "focused" option
   - Users can still type/interact with input

4. **ARIA attributes are essential**
   - role="listbox", role="option"
   - aria-expanded, aria-selected, aria-activedescendant
   - Screen readers rely on these for understanding component

5. **Visual focus indicators are critical**
   - Background color, outline, or highlight shows keyboard focus
   - Keyboard users must see which option is active
   - WCAG 2.4.7 requires visible focus

6. **Follow official specifications**
   - W3C WAI-ARIA APG patterns define correct keyboard behavior
   - Don't invent custom keyboard patterns
   - Radix UI, Headless UI, etc. implement these correctly by default

7. **Test comprehensively**
   - Keyboard only (no mouse)
   - Multiple screen readers
   - Edge cases (empty state, long lists, disabled options)
   - Mouse + keyboard combinations

---

## Quick Reference: Correct vs Incorrect

### Tab Key Handling
```typescript
// ❌ WRONG
case "Tab":
  e.preventDefault(); // BREAKS navigation!
  focusNextOption();
  break;

// ✓ CORRECT
case "Tab":
  // Don't preventDefault()
  setOpen(false); // Close dropdown, focus moves naturally
  break;
```

### Focus Management
```typescript
// ❌ WRONG
const handleArrowDown = () => {
  nextOption.focus(); // Moves DOM focus
};

// ✓ CORRECT
const handleArrowDown = () => {
  setFocusedIndex(i => i + 1); // Only update visual focus
};
```

### ARIA Attributes
```typescript
// ❌ WRONG
<div onClick={toggleDropdown}>Select</div>
<div onClick={handleSelect}>Option</div>

// ✓ CORRECT
<button aria-haspopup="listbox" aria-expanded={open}>
  Select
</button>
<div role="listbox">
  <div role="option" aria-selected={isSelected}>
    Option
  </div>
</div>
```

### Visual Focus
```typescript
// ❌ WRONG
<div role="option">{label}</div> {/* No visual feedback */}

// ✓ CORRECT
<div
  role="option"
  style={{
    backgroundColor: isFocused ? "lightblue" : "white",
    outline: isFocused ? "2px solid blue" : "none",
  }}
>
  {label}
</div>
```

---

## For Developers

When implementing custom dropdowns or modals:

1. **Start with Radix UI or Headless UI**
   - These libraries implement WAI-ARIA patterns correctly
   - Keyboard navigation works by default
   - ARIA attributes handled automatically

2. **If you must build custom:**
   - Reference W3C WAI-ARIA APG patterns
   - Don't prevent Tab
   - Keep DOM focus on input
   - Use aria-activedescendant for visual focus
   - Test with keyboard and screen readers

3. **Test with:**
   - Keyboard only (Tab, Arrows, Enter, Escape)
   - Screen readers: NVDA, JAWS, VoiceOver
   - Switch devices or voice control testing
   - Browser dev tools to check activeElement

4. **Document keyboard patterns**
   - Make it clear to users and developers
   - Include in component documentation
   - Test against documentation

---

**Last Updated:** January 29, 2026
**Status:** Active Prevention Guide
**Applicable To:** Select, Dropdown, Modal, and all interactive components
