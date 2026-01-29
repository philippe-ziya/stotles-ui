// Shared popover select logic for Combobox and MultiSelect

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import type { SelectOption } from "components/select/shared";

interface UsePopoverSelectOptions {
  options: SelectOption[];
  searchable?: boolean;
}

export function usePopoverSelect({ options, searchable = false }: UsePopoverSelectOptions) {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // --- Filtering ---
  const filteredOptions = useMemo(() => {
    if (!searchValue) return options;
    const search = searchValue.toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(search));
  }, [options, searchValue]);

  const enabledOptions = useMemo(
    () => filteredOptions.filter((opt) => !opt.disabled),
    [filteredOptions]
  );

  // --- Pre-computed index map for O(1) lookups ---
  const enabledIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    enabledOptions.forEach((opt, index) => {
      map.set(opt.value, index);
    });
    return map;
  }, [enabledOptions]);

  // --- Focus Management ---
  useEffect(() => {
    if (open) {
      setSearchValue("");
      setFocusedIndex(0);
      if (searchable) {
        setTimeout(() => inputRef.current?.focus(), 0);
      } else {
        setTimeout(() => contentRef.current?.focus(), 0);
      }
    }
  }, [open, searchable]);

  // --- Reset focus when filtered options change ---
  useEffect(() => {
    setFocusedIndex(0);
  }, [filteredOptions.length]);

  // --- Scroll focused item into view ---
  useEffect(() => {
    if (focusedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll("[data-select-item]");
      const focusedItem = items[focusedIndex] as HTMLElement;
      focusedItem?.scrollIntoView({ block: "nearest" });
    }
  }, [focusedIndex]);

  // --- Keyboard Navigation ---
  const createKeyboardHandler = useCallback(
    (onSelect: (value: string) => void, onClose: () => void) => {
      return (e: React.KeyboardEvent) => {
        switch (e.key) {
          case "Escape":
            e.preventDefault();
            onClose();
            break;
          case "ArrowDown":
            e.preventDefault();
            setFocusedIndex((prev) =>
              prev + 1 >= enabledOptions.length ? 0 : prev + 1
            );
            break;
          case "ArrowUp":
            e.preventDefault();
            setFocusedIndex((prev) =>
              prev - 1 < 0 ? enabledOptions.length - 1 : prev - 1
            );
            break;
          case "Tab":
            onClose();
            break;
          case "Enter":
          case " ":
            e.preventDefault();
            if (focusedIndex >= 0 && focusedIndex < enabledOptions.length) {
              onSelect(enabledOptions[focusedIndex].value);
            }
            break;
        }
      };
    },
    [enabledOptions, focusedIndex]
  );

  // --- Mouse hover handler ---
  const handleMouseEnter = useCallback(
    (option: SelectOption) => {
      if (!option.disabled) {
        const enabledIndex = enabledIndexMap.get(option.value);
        if (enabledIndex !== undefined) {
          setFocusedIndex(enabledIndex);
        }
      }
    },
    [enabledIndexMap]
  );

  return {
    open,
    setOpen,
    focusedIndex,
    searchValue,
    setSearchValue,
    filteredOptions,
    enabledOptions,
    enabledIndexMap,
    contentRef,
    inputRef,
    listRef,
    createKeyboardHandler,
    handleMouseEnter,
  };
}
