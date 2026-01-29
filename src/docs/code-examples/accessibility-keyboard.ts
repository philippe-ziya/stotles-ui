// Accessibility keyboard navigation code examples

export const accessibilityKeyboardExamples = {
  // Wrong implementations
  wrongTabPrevention: `// ❌ WRONG: Intercepting Tab to cycle options
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Tab") {
    e.preventDefault(); // BREAKS standard navigation!
    focusNextOption();
  }
};

// Problem: This traps keyboard users in your component.
// They can't Tab to the next element on the page.`,

  wrongMovingFocus: `// ❌ WRONG: Moving DOM focus into dropdown
const handleArrowDown = () => {
  const nextOption = getNextOption();
  nextOption.focus(); // ❌ Moves focus out of input!
};

// Problem: Input loses focus, typing stops working.
// Component structure is broken.`,

  wrongMissingAria: `// ❌ WRONG: No ARIA attributes
<div onClick={toggleDropdown}>
  Select an option
</div>

<div hidden={!open}>
  <div onClick={handleSelect}>Option 1</div>
</div>

// Problem: Screen readers don't understand this is a select/listbox.
// Semantic information is completely lost.`,

  wrongNoVisualFocus: `// ❌ WRONG: No visual feedback for keyboard focus
<div role="option">Option</div>

// Problem: Keyboard users can't see which option is focused.
// Violates WCAG 2.4.7 Focus Visible.`,

  // Correct implementations
  correctTabHandling: `// ✓ CORRECT: Tab closes dropdown, doesn't prevent default
const handleKeyDown = (e: React.KeyboardEvent) => {
  const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);

  switch (e.key) {
    case "Escape":
      e.preventDefault(); // OK for escape
      setOpen(false);
      break;

    case "ArrowDown":
      e.preventDefault(); // OK for arrow keys (prevents page scroll)
      setFocusedIndex((prev) => {
        const nextIndex = prev + 1;
        return nextIndex >= enabledOptions.length ? 0 : nextIndex;
      });
      break;

    case "ArrowUp":
      e.preventDefault(); // OK for arrow keys
      setFocusedIndex((prev) => {
        const nextIndex = prev - 1;
        return nextIndex < 0 ? enabledOptions.length - 1 : nextIndex;
      });
      break;

    case "Tab":
      // DON'T preventDefault() - let browser handle Tab
      // Just close the dropdown
      setOpen(false);
      // Focus will move to next element automatically
      break;

    case "Enter":
      e.preventDefault(); // OK for enter
      if (focusedIndex >= 0) {
        handleSelect(enabledOptions[focusedIndex].value);
      }
      break;
  }
};

// Key points:
// - Tab doesn't call preventDefault()
// - Arrow keys call preventDefault() to prevent page scroll
// - Escape and Enter call preventDefault() as needed
// - Dropdown closes on Tab, focus moves naturally`,

  correctFocusManagement: `// ✓ CORRECT: DOM focus stays on input, visual focus tracked separately
const SearchableSelect = forwardRef<HTMLButtonElement, SearchableSelectProps>(
  ({
    placeholder = "Select an option",
    options,
    value,
    onValueChange,
  }, ref) => {
    const [open, setOpen] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [searchValue, setSearchValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const currentValue = value !== undefined ? value : internalValue;

    const handleKeyDown = (e: React.KeyboardEvent) => {
      // Handle all keyboard events on input element
      // Input maintains DOM focus throughout
      const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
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
          // Don't prevent default - let browser handle Tab
          setOpen(false);
          break;

        case "Enter":
          e.preventDefault();
          if (focusedIndex >= 0) {
            handleSelect(enabledOptions[focusedIndex].value);
          }
          break;

        case "Escape":
          e.preventDefault();
          setOpen(false);
          break;
      }
    };

    return (
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-activedescendant={
              focusedIndex >= 0 ? \`option-\${focusedIndex}\` : ""
            }
            aria-controls="listbox-id"
            placeholder={placeholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Select option"
          />
        </Popover.Trigger>

        <Popover.Portal>
          <div role="listbox" id="listbox-id">
            {filteredOptions.map((option, index) => {
              const isFocused = index === focusedIndex;

              return (
                <div
                  key={option.value}
                  id={\`option-\${index}\`}
                  role="option"
                  aria-selected={option.value === currentValue}
                  aria-disabled={option.disabled}
                  onClick={() => !option.disabled && handleSelect(option.value)}
                  style={{
                    backgroundColor: isFocused ? "lightblue" : "white",
                    padding: "8px 12px",
                    cursor: option.disabled ? "not-allowed" : "pointer",
                    opacity: option.disabled ? 0.5 : 1,
                  }}
                >
                  {option.label}
                </div>
              );
            })}
          </div>
        </Popover.Portal>
      </Popover.Root>
    );
  }
);

// Key points:
// - DOM focus stays on input element
// - Visual focus tracked with focusedIndex state
// - aria-activedescendant points to currently focused option
// - Screen readers announce the focused option
// - Tab closes dropdown and moves to next element
// - Arrow keys navigate within dropdown`,

  correctAriaAttributes: `// ✓ CORRECT: Complete ARIA implementation for Select
<button
  ref={triggerRef}
  aria-haspopup="listbox"
  aria-expanded={open}
  aria-controls="listbox-container"
  aria-label="Select a country"
  onClick={() => setOpen(!open)}
>
  {selectedOption?.label || "Choose..."}
</button>

{open && (
  <div
    id="listbox-container"
    role="listbox"
    aria-label="List of countries"
  >
    {options.map((option, index) => (
      <div
        key={option.value}
        id={\`option-\${index}\`}
        role="option"
        aria-selected={option.value === selectedValue}
        aria-disabled={option.disabled}
        tabIndex={-1}
        onClick={() => handleSelect(option.value)}
      >
        {option.label}
      </div>
    ))}
  </div>
)}

// ARIA attributes explanation:
// - aria-haspopup="listbox": Button opens a listbox
// - aria-expanded: True when open, false when closed
// - aria-controls: Links trigger to listbox by ID
// - aria-label: Accessible name for button
// - role="listbox": Container is a listbox
// - role="option": Each item is an option
// - aria-selected: True for selected option
// - aria-disabled: True for disabled options`,

  correctVisualFocus: `// ✓ CORRECT: Visual focus indicator for keyboard users
const StyledOption = styled.div<{ $isFocused: boolean }>(
  ({ $isFocused, theme }) => ({
    padding: "8px 12px",
    backgroundColor: $isFocused ? theme.colors.sysPrimarySubtle : "transparent",
    outline: $isFocused ? \`2px solid \${theme.colors.sysPrimaryDefault}\` : "none",
    outlineOffset: "-2px",
    transition: "background-color 0.15s",
    cursor: "pointer",
  })
);

// In component:
{options.map((option, index) => (
  <StyledOption
    key={option.value}
    role="option"
    aria-selected={option.value === currentValue}
    \$isFocused={index === focusedIndex}
  >
    {option.label}
  </StyledOption>
))}

// Visual indicators used:
// - Background color highlight
// - Outline to show focus clearly
// - Smooth transition for visual feedback`,

  correctScrollIntoView: `// ✓ CORRECT: Scroll focused item into view
const listRef = useRef<HTMLDivElement>(null);

// Scroll focused item into view when it changes
useEffect(() => {
  if (focusedIndex >= 0 && listRef.current) {
    const items = listRef.current.querySelectorAll("[role='option']");
    const focusedItem = items[focusedIndex] as HTMLElement;
    if (focusedItem) {
      // Scroll to show focused item with minimal movement
      focusedItem.scrollIntoView({ block: "nearest" });
    }
  }
}, [focusedIndex]);

// In render:
<div ref={listRef} role="listbox" style={{ maxHeight: "300px", overflow: "auto" }}>
  {options.map((option, index) => (
    <div key={option.value} role="option">
      {option.label}
    </div>
  ))}
</div>

// block: "nearest" means:
// - If item is visible, don't scroll
// - If item is above viewport, scroll up minimally
// - If item is below viewport, scroll down minimally
// This provides smooth keyboard navigation experience`,

  correctHandleDisabledOptions: `// ✓ CORRECT: Skip disabled options in navigation
const handleArrowDown = () => {
  const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);

  setFocusedIndex((prev) => {
    const currentEnabledIndex = enabledOptions.findIndex(
      (opt) => opt.value === filteredOptions[prev]?.value
    );
    const nextEnabledIndex = (currentEnabledIndex + 1) % enabledOptions.length;
    const nextOption = enabledOptions[nextEnabledIndex];

    // Find index of next enabled option in full list
    return filteredOptions.findIndex((opt) => opt.value === nextOption.value);
  });
};

// Alternative simpler approach:
setFocusedIndex((prev) => {
  let nextIndex = prev + 1;
  // Skip disabled options
  while (nextIndex < filteredOptions.length && filteredOptions[nextIndex].disabled) {
    nextIndex++;
  }
  // Wrap around to beginning
  if (nextIndex >= filteredOptions.length) {
    nextIndex = filteredOptions.findIndex((opt) => !opt.disabled);
  }
  return nextIndex;
});

// Key point: Users should never land on disabled options when navigating.`,

  correctModalFocusTrap: `// ✓ CORRECT: Focus trap for modals (Tab stays in modal)
// Note: This is an exception - modals SHOULD trap focus with Escape to exit

const ModalContent = ({ isOpen, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }

    // Focus trap: Tab stays within modal
    if (e.key === "Tab") {
      const focusableElements = containerRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
      const activeElement = document.activeElement;

      if (e.shiftKey) {
        // Shift+Tab on first element: move to last
        if (activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab on last element: move to first
        if (activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <h2 id="modal-title">Modal Title</h2>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

// Key points:
// - Modals SHOULD trap Tab (unlike dropdowns)
// - Tab wraps from last to first focusable element
// - Shift+Tab wraps from first to last
// - Escape always closes the modal
// - Focus returned to trigger when closed`,

  comparisonCorrectVsWrong: `// COMPARISON: Tab Key Handling

// ❌ WRONG
case "Tab":
  e.preventDefault(); // BREAKS navigation
  focusNextOption(); // Cycles within dropdown
  break;
// Result: User trapped in dropdown, can't Tab to next page element

// ✓ CORRECT
case "Tab":
  // Don't preventDefault()
  setOpen(false); // Close dropdown
  // Browser handles Tab, focus moves to next element naturally
  break;
// Result: Dropdown closes, focus moves to next element, standard navigation works

---

// ❌ WRONG
case "ArrowDown":
  // No preventDefault()
  nextOption.focus(); // Moves focus into dropdown
  break;
// Result: Page scrolls, focus moved to dropdown, confusing UX

// ✓ CORRECT
case "ArrowDown":
  e.preventDefault(); // Prevents page scroll
  setFocusedIndex((prev) => prev + 1); // Only update visual focus state
  // Focus stays on input, visual focus tracked separately
  break;
// Result: Smooth navigation, no page scroll, focus stays on input`,

  checklistTest: `// Testing Checklist Code Examples

// Test 1: Tab from input moves to next form element
test("Tab moves focus to next element", () => {
  render(<SelectWithNextElement />);
  const input = screen.getByRole("combobox");
  const nextButton = screen.getByRole("button", { name: "Next" });

  input.focus();
  userEvent.tab();

  expect(nextButton).toHaveFocus();
});

// Test 2: Arrow Down navigates options without moving focus
test("Arrow Down navigates options without moving DOM focus", () => {
  render(<SearchableSelect open={true} />);
  const input = screen.getByRole("combobox");
  const option1 = screen.getByText("Option 1");

  input.focus();
  userEvent.keyboard("{ArrowDown}");

  // Input should still have focus
  expect(input).toHaveFocus();
  // But option 1 should have aria-activedescendant
  expect(input).toHaveAttribute("aria-activedescendant");
});

// Test 3: Escape closes dropdown and returns focus
test("Escape closes dropdown and keeps focus on input", () => {
  render(<SearchableSelect open={true} />);
  const input = screen.getByRole("combobox");
  const listbox = screen.getByRole("listbox");

  input.focus();
  expect(listbox).toBeVisible();

  userEvent.keyboard("{Escape}");

  expect(listbox).not.toBeVisible();
  expect(input).toHaveFocus();
});

// Test 4: Enter selects focused option
test("Enter selects the focused option", () => {
  const onSelect = jest.fn();
  render(<SearchableSelect open={true} onSelect={onSelect} />);
  const input = screen.getByRole("combobox");

  input.focus();
  userEvent.keyboard("{ArrowDown}{Enter}");

  expect(onSelect).toHaveBeenCalled();
});

// Test 5: Disabled options are skipped
test("Arrow Down skips disabled options", () => {
  const options = [
    { value: "1", label: "Active 1" },
    { value: "2", label: "Disabled", disabled: true },
    { value: "3", label: "Active 2" },
  ];
  render(<SearchableSelect options={options} open={true} />);
  const input = screen.getByRole("combobox");
  const option1 = screen.getByText("Active 1");
  const option2 = screen.getByText("Active 2");

  input.focus();
  userEvent.keyboard("{ArrowDown}{ArrowDown}");

  // Should skip disabled option and focus Active 2
  expect(input).toHaveAttribute("aria-activedescendant", \`option-2\`);
});

// Test 6: Screen reader announces focused option
test("Screen reader announces focused option via aria-activedescendant", () => {
  render(<SearchableSelect open={true} />);
  const input = screen.getByRole("combobox");

  input.focus();
  userEvent.keyboard("{ArrowDown}");

  // aria-activedescendant should point to first option
  const activeDescendant = input.getAttribute("aria-activedescendant");
  expect(activeDescendant).toBe("option-0");
});`,
};
