// Multi-select with tags
//
// Uses Radix Popover for the dropdown container with custom keyboard navigation.
// Portal ensures dropdown isn't clipped by overflow:hidden containers or modals.

import { Ref, forwardRef, useState, useRef, useCallback, useMemo } from "react";
import * as Popover from "@radix-ui/react-popover";

import UIcon from "lib/icons/untitled_ui/UIcon";
import Checkbox from "components/checkbox/Checkbox";
import { usePopoverSelect } from "lib/usePopoverSelect";
import {
  MultiSelectTrigger,
  PopoverContent,
  MultiSelectItem,
  SearchInput,
  ItemList,
  TriggerText,
  IconWrapper,
  TagsWrapper,
  SelectTag,
  TagRemoveButton,
  EmptyText,
  type BaseSelectProps,
} from "./shared";

// --- Types ---

export interface MultiSelectProps extends BaseSelectProps {
  value?: string[];
  onValueChange?: (value: string[]) => void;
  maxSelections?: number;
  searchable?: boolean;
}

// --- Component ---

const MultiSelectInternal = (
  {
    placeholder = "Select options",
    options,
    disabled,
    error,
    fullWidth,
    align = "start",
    side = "bottom",
    value,
    onValueChange,
    maxSelections,
    searchable = false,
  }: MultiSelectProps,
  ref: Ref<HTMLButtonElement>
) => {
  const [internalValue, setInternalValue] = useState<string[]>([]);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentValue = value !== undefined ? value : internalValue;

  const {
    open,
    setOpen,
    filteredOptions,
    enabledIndexMap,
    focusedIndex,
    searchValue,
    setSearchValue,
    contentRef,
    inputRef,
    listRef,
    createKeyboardHandler,
    handleMouseEnter,
  } = usePopoverSelect({ options, searchable });

  const selectedOptions = useMemo(
    () => options.filter((opt) => currentValue.includes(opt.value)),
    [options, currentValue]
  );

  // --- Ref merging ---
  const mergedRef = useCallback(
    (node: HTMLButtonElement) => {
      triggerRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      }
    },
    [ref]
  );

  // --- Handlers ---
  const handleToggle = useCallback(
    (optionValue: string) => {
      const newValues = currentValue.includes(optionValue)
        ? currentValue.filter((v) => v !== optionValue)
        : [...currentValue, optionValue];

      if (maxSelections && newValues.length > maxSelections) {
        return;
      }

      if (value === undefined) {
        setInternalValue(newValues);
      }
      onValueChange?.(newValues);
    },
    [currentValue, maxSelections, value, onValueChange]
  );

  const handleRemove = useCallback(
    (optionValue: string, e?: React.MouseEvent) => {
      e?.stopPropagation();
      const newValues = currentValue.filter((v) => v !== optionValue);
      if (value === undefined) {
        setInternalValue(newValues);
      }
      onValueChange?.(newValues);
    },
    [currentValue, value, onValueChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Backspace" && (!searchable || searchValue === "") && currentValue.length > 0) {
        e.preventDefault();
        handleRemove(currentValue[currentValue.length - 1]);
        return;
      }
      createKeyboardHandler(handleToggle, () => setOpen(false))(e);
    },
    [searchable, searchValue, currentValue, handleRemove, createKeyboardHandler, handleToggle, setOpen]
  );

  const handleTriggerKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Backspace" && currentValue.length > 0 && !open) {
        e.preventDefault();
        handleRemove(currentValue[currentValue.length - 1]);
      }
    },
    [currentValue, open, handleRemove]
  );

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild disabled={disabled}>
        <MultiSelectTrigger
          ref={mergedRef}
          error={error}
          fullWidth={fullWidth}
          isDisabled={disabled}
          hasValue={selectedOptions.length > 0}
          aria-label="Select"
          type="button"
          onKeyDown={handleTriggerKeyDown}
        >
          {selectedOptions.length > 0 ? (
            <TagsWrapper>
              {selectedOptions.map((option) => (
                <SelectTag key={option.value}>
                  <span>{option.label}</span>
                  <TagRemoveButton
                    type="button"
                    onClick={(e) => handleRemove(option.value, e)}
                    aria-label={`Remove ${option.label}`}
                  >
                    <UIcon icon="xClose" size={12} />
                  </TagRemoveButton>
                </SelectTag>
              ))}
            </TagsWrapper>
          ) : (
            <TriggerText>{placeholder}</TriggerText>
          )}
          <IconWrapper isOpen={open} isDisabled={disabled}>
            <UIcon icon="chevronDown" size={16} />
          </IconWrapper>
        </MultiSelectTrigger>
      </Popover.Trigger>

      <Popover.Portal>
        <PopoverContent
          ref={contentRef}
          tabIndex={-1}
          align={align}
          side={side}
          sideOffset={4}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onKeyDown={handleKeyDown}
        >
          {searchable && (
            <SearchInput
              ref={inputRef}
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              aria-label="Search options"
            />
          )}
          <ItemList ref={listRef} role="listbox" aria-multiselectable="true">
            {filteredOptions.length === 0 ? (
              <EmptyText>No results found</EmptyText>
            ) : (
              filteredOptions.map((option) => {
                const enabledIndex = enabledIndexMap.get(option.value) ?? -1;
                // Guard against focusedIndex === -1 causing all disabled items to appear focused
                const isFocused = focusedIndex >= 0 && enabledIndex === focusedIndex;
                const isSelected = currentValue.includes(option.value);
                const isDisabledByMax =
                  !isSelected && maxSelections !== undefined && currentValue.length >= maxSelections;

                return (
                  <MultiSelectItem
                    key={option.value}
                    data-select-item
                    data-focused={isFocused || undefined}
                    data-selected={isSelected || undefined}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || isDisabledByMax}
                    onClick={() => !option.disabled && !isDisabledByMax && handleToggle(option.value)}
                    onMouseEnter={() => {
                      if (!option.disabled && !isDisabledByMax) {
                        handleMouseEnter(option);
                      }
                    }}
                    selected={isSelected}
                    focused={isFocused}
                    isDisabled={option.disabled || isDisabledByMax}
                  >
                    <Checkbox
                      checked={isSelected}
                      disabled={option.disabled || isDisabledByMax}
                      tabIndex={-1}
                    />
                    <span>{option.label}</span>
                  </MultiSelectItem>
                );
              })
            )}
          </ItemList>
        </PopoverContent>
      </Popover.Portal>
    </Popover.Root>
  );
};

const MultiSelect = forwardRef(MultiSelectInternal);
MultiSelect.displayName = "MultiSelect";
export default MultiSelect;
