// Accessibility guide for keyboard navigation in Select/Dropdown components

import styled from "@emotion/styled";
import { Text } from "styles/utility-components";

function AccessibilityKeyboardGuideDocs() {
  return (
    <div>
      <Text h1>Keyboard Navigation & WAI-ARIA Best Practices</Text>
      <Description>
        Guide for implementing accessible keyboard navigation in Select, Dropdown, and Modal
        components following WAI-ARIA patterns.
      </Description>

      {/* --- Critical Issue --- */}
      <CriticalSection>
        <Text h2>Critical Issue: Tab Key Interception</Text>
        <Text color="sysTextSecondary">
          A common accessibility mistake is intercepting the Tab key to cycle through internal
          options. This breaks keyboard navigation and violates WAI-ARIA specifications.
        </Text>

        <IssueBox>
          <Text h3>Why This Is Wrong</Text>
          <CodeBlock>
            {`// ❌ WRONG: Intercepting Tab to cycle options
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Tab") {
    e.preventDefault(); // BREAKS standard navigation!
    focusNextOption();
  }
}

// This violates:
// - WAI-ARIA keyboard interaction patterns
// - WCAG 2.1.1 Keyboard accessibility
// - User expectations for Tab key behavior`}
          </CodeBlock>
          <WarningText>
            Users expect Tab to move focus BETWEEN widgets (to the next form element), not WITHIN
            a widget. Intercepting it breaks keyboard navigation for the entire page.
          </WarningText>
        </IssueBox>
      </CriticalSection>

      {/* --- WAI-ARIA Pattern Rule --- */}
      <Section>
        <Text h2>WAI-ARIA Keyboard Pattern Rule</Text>
        <Text color="sysTextSecondary">
          The fundamental rule for accessible interactive components:
        </Text>

        <PatternBox>
          <PatternItem>
            <KeyLabel>Tab / Shift+Tab</KeyLabel>
            <Description>
              Move focus BETWEEN widgets (next/previous element on page)
              <Example>
                Tab from Select trigger → Next form element
                <br />
                Shift+Tab from Select trigger → Previous form element
              </Example>
            </Description>
          </PatternItem>

          <PatternItem>
            <KeyLabel>Arrow Keys (↑ ↓)</KeyLabel>
            <Description>
              Navigate WITHIN a widget (options in dropdown/modal)
              <Example>
                ArrowDown → Next option in dropdown
                <br />
                ArrowUp → Previous option in dropdown
              </Example>
            </Description>
          </PatternItem>

          <PatternItem>
            <KeyLabel>Enter</KeyLabel>
            <Description>
              Activate/Select currently focused option
              <Example>
                Enter → Select the highlighted option and close dropdown
              </Example>
            </Description>
          </PatternItem>

          <PatternItem>
            <KeyLabel>Escape</KeyLabel>
            <Description>
              Close popup and return focus to trigger
              <Example>
                Escape → Close dropdown, focus returns to trigger button
              </Example>
            </Description>
          </PatternItem>
        </PatternBox>

        <RuleBox>
          <Text h4>Golden Rule</Text>
          <Text color="sysTextSecondary">
            Never intercept Tab to cycle through internal options. Let Tab close the dropdown
            and move focus naturally to the next element on the page.
          </Text>
        </RuleBox>
      </Section>

      {/* --- Best Practices --- */}
      <Section>
        <Text h2>Best Practices for Custom Dropdowns</Text>

        <BestPracticeBox>
          <Text h3>1. Use aria-activedescendant for Visual Focus</Text>
          <Text color="sysTextSecondary">
            Track visual focus of options without moving DOM focus. Keep focus on the
            trigger/input element.
          </Text>
          <CodeBlock>
            {`// Correct: DOM focus stays on input, visual focus tracked separately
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
      aria-activedescendant={focusedIndex >= 0 ? \`option-\${focusedIndex}\` : ""}
      onKeyDown={handleKeyDown}
    />
  );
};`}
          </CodeBlock>
        </BestPracticeBox>

        <BestPracticeBox>
          <Text h3>2. Keep DOM Focus on Trigger/Input</Text>
          <Text color="sysTextSecondary">
            Don't move DOM focus into the dropdown menu. Only move visual focus using
            aria-activedescendant or highlighting.
          </Text>
          <CodeBlock>
            {`// Correct: Focus stays on input element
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
      id={\`option-\${index}\`}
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
</div>`}
          </CodeBlock>
        </BestPracticeBox>

        <BestPracticeBox>
          <Text h3>3. Tab Should Close Dropdown</Text>
          <Text color="sysTextSecondary">
            When Tab is pressed, close the dropdown without preventing default. Focus will
            naturally move to the next element.
          </Text>
          <CodeBlock>
            {`// Correct: Tab closes dropdown and allows focus to move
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
  }
};`}
          </CodeBlock>
        </BestPracticeBox>

        <BestPracticeBox>
          <Text h3>4. Implement Proper ARIA Attributes</Text>
          <Text color="sysTextSecondary">
            Use semantic ARIA attributes to communicate state to assistive technologies.
          </Text>
          <CodeBlock>
            {`// Select/Combobox Pattern
<button
  aria-haspopup="listbox"
  aria-expanded={open}
  aria-controls="listbox-id"
>
  {selectedOption}
</button>

<div id="listbox-id" role="listbox" hidden={!open}>
  {options.map((option) => (
    <div
      role="option"
      aria-selected={option.value === value}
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
</div>`}
          </CodeBlock>
        </BestPracticeBox>
      </Section>

      {/* --- Testing Checklist --- */}
      <Section>
        <Text h2>Accessibility Testing Checklist</Text>
        <Text color="sysTextSecondary">
          Use this checklist to verify keyboard navigation is working correctly:
        </Text>

        <ChecklistBox>
          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Tab from input moves to next form element</CheckLabel>
              <CheckDescription>
                Press Tab in the Select input. Focus should move to the next focusable element
                on the page (not cycle through options).
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Shift+Tab moves to previous form element</CheckLabel>
              <CheckDescription>
                Press Shift+Tab in the Select input. Focus should move to the previous focusable
                element.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Arrow Down navigates to next option</CheckLabel>
              <CheckDescription>
                Press ArrowDown when dropdown is open. Visual focus should move to the next
                option (with highlighting), but DOM focus stays on the input.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Arrow Up navigates to previous option</CheckLabel>
              <CheckDescription>
                Press ArrowUp when dropdown is open. Visual focus should move to the previous
                option.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Enter selects focused option</CheckLabel>
              <CheckDescription>
                Navigate to an option with Arrow keys, then press Enter. The option should be
                selected and the dropdown should close.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Escape closes dropdown</CheckLabel>
              <CheckDescription>
                Press Escape when dropdown is open. Dropdown should close and DOM focus should
                remain on the trigger/input.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Disabled options are skipped</CheckLabel>
              <CheckDescription>
                When navigating with Arrow keys, disabled options should be skipped. Cannot be
                selected with Enter.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Assistive technology reads option information</CheckLabel>
              <CheckDescription>
                Test with screen reader (NVDA, JAWS, VoiceOver). Options, selected state, and
                disabled state should be announced correctly.
              </CheckDescription>
            </div>
          </ChecklistItem>

          <ChecklistItem>
            <Checkbox checked={true} />
            <div>
              <CheckLabel>Mouse and keyboard work together seamlessly</CheckLabel>
              <CheckDescription>
                Open dropdown with mouse, navigate with keyboard, select with Enter. Or vice
                versa. No conflicts should occur.
              </CheckDescription>
            </div>
          </ChecklistItem>
        </ChecklistBox>
      </Section>

      {/* --- Reference Sources --- */}
      <Section>
        <Text h2>Reference Sources & Standards</Text>
        <Text color="sysTextSecondary">
          These official specifications and guidelines define accessible keyboard patterns:
        </Text>

        <ReferenceBox>
          <ReferenceItem>
            <Text h4>W3C WAI-ARIA APG Listbox Pattern</Text>
            <Text color="sysTextSecondary">
              Official specification for keyboard interaction and ARIA attributes in listbox
              widgets (used in Select dropdowns).
            </Text>
            <RefLink>
              https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
            </RefLink>
          </ReferenceItem>

          <ReferenceItem>
            <Text h4>W3C WAI-ARIA APG Combobox Pattern</Text>
            <Text color="sysTextSecondary">
              Official specification for searchable selects with input fields. Details keyboard
              interaction patterns for both input and listbox.
            </Text>
            <RefLink>
              https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
            </RefLink>
          </ReferenceItem>

          <ReferenceItem>
            <Text h4>W3C WAI-ARIA APG Dialog (Modal) Pattern</Text>
            <Text color="sysTextSecondary">
              Specification for keyboard navigation in modal dialogs. Critical for preventing
              Tab from leaving the modal.
            </Text>
            <RefLink>
              https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
            </RefLink>
          </ReferenceItem>

          <ReferenceItem>
            <Text h4>WCAG 2.1.1 Keyboard Accessibility</Text>
            <Text color="sysTextSecondary">
              Level A success criterion requiring that all functionality be available from a
              keyboard.
            </Text>
            <RefLink>
              https://www.w3.org/WAI/WCAG21/Understanding/keyboard
            </RefLink>
          </ReferenceItem>

          <ReferenceItem>
            <Text h4>WCAG 2.4.7 Focus Visible</Text>
            <Text color="sysTextSecondary">
              Level AA requirement for visible focus indicators. Users must see which element
              has keyboard focus.
            </Text>
            <RefLink>
              https://www.w3.org/WAI/WCAG21/Understanding/focus-visible
            </RefLink>
          </ReferenceItem>

          <ReferenceItem>
            <Text h4>Radix UI Select Documentation</Text>
            <Text color="sysTextSecondary">
              Our Select component is built on Radix UI, which implements WAI-ARIA patterns by
              default. Reference for understanding the underlying implementation.
            </Text>
            <RefLink>
              https://www.radix-ui.com/docs/primitives/components/select
            </RefLink>
          </ReferenceItem>
        </ReferenceBox>
      </Section>

      {/* --- Common Mistakes --- */}
      <Section>
        <Text h2>Common Mistakes to Avoid</Text>

        <MistakeBox>
          <Text h3>Mistake 1: Preventing Tab Key</Text>
          <BadCodeBlock>
            {`// ❌ WRONG: This breaks keyboard navigation!
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Tab") {
    e.preventDefault();
    focusNextOption(); // Traps user in component!
  }
};`}
          </BadCodeBlock>
          <Text color="sysTextSecondary">
            This prevents Tab from moving focus to the next element on the page. Users with
            keyboards or switch devices will be trapped.
          </Text>
        </MistakeBox>

        <MistakeBox>
          <Text h3>Mistake 2: Moving DOM Focus Into Dropdown</Text>
          <BadCodeBlock>
            {`// ❌ WRONG: DOM focus shouldn't move into dropdown
const handleArrowDown = () => {
  const nextOption = getNextOption();
  nextOption.focus(); // ❌ Moves focus out of input!
};`}
          </BadCodeBlock>
          <Text color="sysTextSecondary">
            This breaks the component structure. Use aria-activedescendant to track visual focus
            instead. The input should remain focused.
          </Text>
        </MistakeBox>

        <MistakeBox>
          <Text h3>Mistake 3: Missing ARIA Attributes</Text>
          <BadCodeBlock>
            {`// ❌ WRONG: No ARIA attributes
<div onClick={toggleDropdown}>
  Select an option
</div>

<div hidden={!open}>
  <div onClick={handleSelect}>Option 1</div>
</div>`}
          </BadCodeBlock>
          <Text color="sysTextSecondary">
            Screen readers won't understand this as a select/listbox. Always include:
            role="listbox", role="option", aria-expanded, aria-selected, etc.
          </Text>
        </MistakeBox>

        <MistakeBox>
          <Text h3>Mistake 4: No Visible Focus Indicator</Text>
          <BadCodeBlock>
            {`// ❌ WRONG: No visual feedback for keyboard focus
<div role="option">Option</div>

// No outline, no background highlight, no indication that this has focus`}
          </BadCodeBlock>
          <Text color="sysTextSecondary">
            Keyboard users need to see which option is visually focused. Use background colors,
            outlines, or other visual indicators.
          </Text>
        </MistakeBox>

        <MistakeBox>
          <Text h3>Mistake 5: Arrow Keys Don't Work with Searchable</Text>
          <BadCodeBlock>
            {`// ❌ WRONG: Arrow key handling only on trigger
<input />

<div onKeyDown={handleArrowDown}> {/* Event not captured by input */}
  Option 1
</div>`}
          </BadCodeBlock>
          <Text color="sysTextSecondary">
            For searchable selects, attach keyboard handlers to the input element, not the
            dropdown. The input will receive the key events.
          </Text>
        </MistakeBox>
      </Section>

      {/* --- Implementation Example --- */}
      <Section>
        <Text h2>Correct Implementation Example</Text>
        <Text color="sysTextSecondary">
          See our Select component at src/components/select/Select.tsx for a complete, correct
          implementation.
        </Text>

        <ExampleHighlights>
          <HighlightItem>
            <HighlightLabel>Searchable Select</HighlightLabel>
            DOM focus stays on input. Visual focus tracked with focusedIndex state. Arrow keys
            navigate options, Tab closes dropdown.
          </HighlightItem>
          <HighlightItem>
            <HighlightLabel>Radix UI Select</HighlightLabel>
            Uses Radix UI's SelectPrimitive which implements WAI-ARIA patterns automatically.
            Handles all keyboard interaction correctly by default.
          </HighlightItem>
          <HighlightItem>
            <HighlightLabel>Tab Handling</HighlightLabel>
            case "Tab": setOpen(false); // No preventDefault()
          </HighlightItem>
        </ExampleHighlights>
      </Section>

      {/* --- Key Takeaways --- */}
      <Section>
        <TakeawayBox>
          <Text h2>Key Takeaways</Text>
          <TakeawayItem>
            Tab/Shift+Tab move between widgets (next/prev page element). Never intercept Tab.
          </TakeawayItem>
          <TakeawayItem>
            Arrow keys navigate within widgets (options in dropdown). Prevent default only for
            arrow keys.
          </TakeawayItem>
          <TakeawayItem>
            Keep DOM focus on trigger/input. Use aria-activedescendant for visual focus of
            options.
          </TakeawayItem>
          <TakeawayItem>
            Always include proper ARIA attributes: role, aria-expanded, aria-selected,
            aria-activedescendant.
          </TakeawayItem>
          <TakeawayItem>
            Provide visible focus indicators so keyboard users see which element is focused.
          </TakeawayItem>
          <TakeawayItem>
            Follow official W3C WAI-ARIA patterns. Don't invent custom keyboard behavior.
          </TakeawayItem>
          <TakeawayItem>Test with keyboard only, multiple screen readers, and switch devices.</TakeawayItem>
        </TakeawayBox>
      </Section>
    </div>
  );
}

export default AccessibilityKeyboardGuideDocs;

// --- Styled Components ---

const Description = styled(Text)(({ theme }) => ({
  color: theme.colors.sysTextSecondary,
  marginTop: 16,
  marginBottom: 48,
  maxWidth: 800,
  lineHeight: "170%",
}));

const Section = styled.section({
  marginTop: 48,
  marginBottom: 32,

  "& h2": {
    marginBottom: 16,
  },
  "& h3": {
    marginBottom: 12,
    marginTop: 20,
  },
  "& h4": {
    marginBottom: 8,
    marginTop: 16,
  },
});

const CriticalSection = styled(Section)(({ theme }) => ({
  backgroundColor: "rgba(220, 38, 38, 0.05)",
  border: `2px solid ${theme.colors.sysDestructiveDefault}`,
  borderRadius: 8,
  padding: 24,
  marginBottom: 48,
}));

const IssueBox = styled.div(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 4,
  padding: 16,
  marginTop: 16,
}));

const WarningText = styled(Text)(({ theme }) => ({
  color: theme.colors.sysDestructiveDefault,
  marginTop: 12,
  fontWeight: 500,
  lineHeight: "160%",
}));

const PatternBox = styled.div(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 4,
  padding: 0,
  marginTop: 16,
  marginBottom: 24,
}));

const PatternItem = styled.div(({ theme }) => ({
  padding: "16px",
  borderBottom: `1px solid ${theme.colors.sysBorderDecorative}`,

  "&:last-child": {
    borderBottom: "none",
  },
}));

const KeyLabel = styled.div(({ theme }) => ({
  fontWeight: theme.font.fontWeightMedium,
  fontSize: "14px",
  color: theme.colors.sysPrimaryDefault,
  marginBottom: 8,
  fontFamily: "monospace",
  letterSpacing: "0.5px",
}));

const Example = styled.div(({ theme }) => ({
  backgroundColor: "rgba(0,0,0,0.02)",
  padding: "8px 12px",
  borderRadius: 3,
  fontSize: "13px",
  color: theme.colors.sysTextSecondary,
  fontFamily: "monospace",
  marginTop: 8,
  lineHeight: "150%",
}));

const RuleBox = styled.div(({ theme }) => ({
  backgroundColor: "rgba(34, 197, 94, 0.05)",
  border: `1px solid ${theme.colors.sysPrimaryDefault}`,
  borderRadius: 4,
  padding: 16,
  marginTop: 24,
}));

const BestPracticeBox = styled.div(({ theme }) => ({
  backgroundColor: theme.colors.sysBackgroundDefault,
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 4,
  padding: 20,
  marginTop: 20,
  marginBottom: 20,
}));

const CodeBlock = styled.pre(({ theme }) => ({
  backgroundColor: "rgba(0,0,0,0.05)",
  border: `1px solid ${theme.colors.sysBorderDecorative}`,
  borderRadius: 4,
  padding: 16,
  overflow: "auto",
  fontSize: "12px",
  fontFamily: "monospace",
  color: theme.colors.sysTextDefault,
  lineHeight: "150%",
  marginTop: 12,
  marginBottom: 12,
}));

const BadCodeBlock = styled(CodeBlock)(({ theme }) => ({
  backgroundColor: "rgba(220, 38, 38, 0.05)",
  borderColor: theme.colors.sysDestructiveDefault,
}));

const ChecklistBox = styled.div({
  marginTop: 20,
});

const ChecklistItem = styled.div({
  display: "flex",
  gap: 16,
  padding: "12px 0",
  alignItems: "flex-start",

  "&:not(:last-child)": {
    borderBottom: "1px solid #e5e7eb",
  },
});

const Checkbox = styled.input.attrs({ type: "checkbox" })(({ theme }) => ({
  marginTop: 4,
  cursor: "pointer",
  accentColor: theme.colors.sysPrimaryDefault,
  minWidth: 20,
  width: 20,
  height: 20,
}));

const CheckLabel = styled.div(({ theme }) => ({
  fontWeight: theme.font.fontWeightMedium,
  color: theme.colors.sysTextDefault,
  marginBottom: 4,
}));

const CheckDescription = styled.div(({ theme }) => ({
  fontSize: "13px",
  color: theme.colors.sysTextSecondary,
  lineHeight: "150%",
}));

const ReferenceBox = styled.div({
  marginTop: 20,
});

const ReferenceItem = styled.div({
  marginBottom: 24,
  paddingBottom: 24,

  "&:not(:last-child)": {
    borderBottom: "1px solid #e5e7eb",
  },

  "& h4": {
    marginTop: 0,
    marginBottom: 8,
  },
});

const RefLink = styled.a(({ theme }) => ({
  display: "inline-block",
  marginTop: 8,
  color: theme.colors.sysPrimaryDefault,
  textDecoration: "none",
  fontSize: "13px",
  fontFamily: "monospace",
  wordBreak: "break-all",

  "&:hover": {
    textDecoration: "underline",
  },
}));

const MistakeBox = styled.div(({ theme }) => ({
  backgroundColor: "rgba(220, 38, 38, 0.05)",
  border: `1px solid ${theme.colors.sysDestructiveDefault}`,
  borderRadius: 4,
  padding: 16,
  marginTop: 16,
  marginBottom: 16,
}));

const ExampleHighlights = styled.div({
  marginTop: 20,
});

const HighlightItem = styled.div(({ theme }) => ({
  padding: 16,
  marginBottom: 12,
  backgroundColor: "rgba(34, 197, 94, 0.05)",
  border: `1px solid ${theme.colors.sysPrimaryDefault}`,
  borderRadius: 4,
  fontSize: "14px",
  lineHeight: "160%",
}));

const HighlightLabel = styled.div(({ theme }) => ({
  fontWeight: theme.font.fontWeightMedium,
  color: theme.colors.sysPrimaryDefault,
  marginBottom: 4,
}));

const TakeawayBox = styled.div(({ theme }) => ({
  backgroundColor: "rgba(59, 130, 246, 0.05)",
  border: `2px solid ${theme.colors.sysPrimaryDefault}`,
  borderRadius: 8,
  padding: 24,
  marginTop: 20,
}));

const TakeawayItem = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: 12,
  marginBottom: 12,
  fontSize: "14px",
  lineHeight: "160%",
  color: theme.colors.sysTextDefault,

  "&:before": {
    content: '"✓"',
    color: theme.colors.sysPrimaryDefault,
    fontWeight: "bold",
    marginTop: "2px",
    minWidth: "20px",
  },

  "&:last-child": {
    marginBottom: 0,
  },
}));
