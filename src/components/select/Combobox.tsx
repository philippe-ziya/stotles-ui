// Searchable single-select dropdown
//
// Uses Radix Popover for the dropdown container with custom keyboard navigation.
// Portal ensures dropdown isn't clipped by overflow:hidden containers or modals.

import { Ref, forwardRef, useState, useCallback, useMemo } from "react";
import * as Popover from "@radix-ui/react-popover";

import UIcon from "lib/icons/untitled_ui/UIcon";
import { usePopoverSelect } from "lib/usePopoverSelect";
import {
  PopoverTrigger,
  PopoverContent,
  PopoverItem,
  SearchInput,
  ItemList,
  TriggerText,
  IconWrapper,
  CheckIcon,
  EmptyText,
  type BaseSelectProps,
} from "./shared";

// --- Types ---

export interface ComboboxProps extends BaseSelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  defaultValue?: string;
}

// --- Component ---

const ComboboxInternal = (
  {
    placeholder = "Select an option",
    options,
    disabled,
    error,
    fullWidth,
    align = "start",
    side = "bottom",
    value,
    onValueChange,
    defaultValue,
  }: ComboboxProps,
  ref: Ref<HTMLButtonElement>
) => {
  const [internalValue, setInternalValue] = useState(defaultValue || "");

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
  } = usePopoverSelect({ options, searchable: true });

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === currentValue),
    [options, currentValue]
  );

  const handleSelect = useCallback(
    (optionValue: string) => {
      if (value === undefined) {
        setInternalValue(optionValue);
      }
      onValueChange?.(optionValue);
      setOpen(false);
    },
    [value, onValueChange, setOpen]
  );

  const handleKeyDown = useMemo(
    () => createKeyboardHandler(handleSelect, () => setOpen(false)),
    [createKeyboardHandler, handleSelect, setOpen]
  );

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild disabled={disabled}>
        <PopoverTrigger
          ref={ref}
          error={error}
          fullWidth={fullWidth}
          isDisabled={disabled}
          hasValue={!!selectedOption}
          aria-label="Select"
          type="button"
        >
          <TriggerText>{selectedOption?.label || placeholder}</TriggerText>
          <IconWrapper isOpen={open} isDisabled={disabled}>
            <UIcon icon="chevronDown" size={16} />
          </IconWrapper>
        </PopoverTrigger>
      </Popover.Trigger>

      <Popover.Portal>
        <PopoverContent
          ref={contentRef}
          align={align}
          side={side}
          sideOffset={4}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onKeyDown={handleKeyDown}
        >
          <SearchInput
            ref={inputRef}
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="Search options"
          />
          <ItemList ref={listRef} role="listbox">
            {filteredOptions.length === 0 ? (
              <EmptyText>No results found</EmptyText>
            ) : (
              filteredOptions.map((option) => {
                const enabledIndex = enabledIndexMap.get(option.value) ?? -1;
                // Guard against focusedIndex === -1 causing all disabled items to appear focused
                const isFocused = focusedIndex >= 0 && enabledIndex === focusedIndex;

                return (
                  <PopoverItem
                    key={option.value}
                    data-select-item
                    data-focused={isFocused || undefined}
                    data-selected={option.value === currentValue || undefined}
                    role="option"
                    aria-selected={option.value === currentValue}
                    aria-disabled={option.disabled}
                    onClick={() => !option.disabled && handleSelect(option.value)}
                    onMouseEnter={() => handleMouseEnter(option)}
                    selected={option.value === currentValue}
                    focused={isFocused}
                    isDisabled={option.disabled}
                  >
                    {option.label}
                    {option.value === currentValue && (
                      <CheckIcon>
                        <UIcon icon="checkOutlined" size={16} />
                      </CheckIcon>
                    )}
                  </PopoverItem>
                );
              })
            )}
          </ItemList>
        </PopoverContent>
      </Popover.Portal>
    </Popover.Root>
  );
};

const Combobox = forwardRef(ComboboxInternal);
Combobox.displayName = "Combobox";
export default Combobox;
