"use client";

import { ArrowDown, Check } from "lucide-react";
import { Button } from "./button";
import { useRef, useEffect, useState } from "react";
import useClickOutside from "@/hooks/useClickOutside";
import { cn } from "cn";

export default function Dropdown({
  options,
  label = "Please select an option",
  defaultSelected = options[0],
  allowMultiSelect = false,
  handleChange,
  selected,
  triggerClassName,
  optionClassName,
}: {
  options: string[];
  label?: string;
  defaultSelected?: string | string[];
  allowMultiSelect?: boolean;
  handleChange: (option: string | string[]) => void;
  selected: string | string[];
  triggerClassName?: string;
  optionClassName?: string;
}) {
  if (allowMultiSelect && !Array.isArray(selected)) {
    throw new Error(
      "Selected cannot be an array without allowing multi select",
    );
  }

  const [showOptions, setShowOptions] = useState(false);
  const htmlRef = useRef<HTMLDivElement>(null);
  useClickOutside(htmlRef, () => setShowOptions(false));

  const handleOptionToggle = (option: string) => {
    if (allowMultiSelect && Array.isArray(selected)) {
      const previousSelected = selected;
      if (!previousSelected.includes(option)) {
        handleChange([...selected, option]);
      } else {
        const newOptions = selected.filter(
          (selectedOption) => option !== selectedOption,
        );
        handleChange(newOptions);
      }
    } else {
      handleChange(option);
    }
  };

  const isOptionSelected = (option: string) => {
    return selected === option || selected.includes(option);
  };

  useEffect(() => {
    if (allowMultiSelect) {
      if (Array.isArray(selected) && selected.length > 0) {
        return;
      }

      handleChange(
        Array.isArray(defaultSelected) ? defaultSelected : [defaultSelected],
      );
      return;
    }

    if (!selected) {
      handleChange(defaultSelected);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultSelected]);

  return (
    <div ref={htmlRef} className="max-w-64 my-4 flex flex-col gap-0">
      <Button
        variant="outline"
        className={cn(
          "w-full justify-between gap-2 text-foreground",
          triggerClassName,
        )}
        onClick={() => setShowOptions((prev) => !prev)}
      >
        <p className="text-foreground">{label}</p>
        <ArrowDown aria-hidden className="size-4 text-muted" />
      </Button>

      {showOptions && (
        <div className={"mt-2 flex w-full flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm"}>
          {options.map((option: string) => (
            <Button
              variant="ghost"
              className={cn(
                `h-9 w-full justify-start rounded-none px-3 text-sm ${
                  isOptionSelected(option)
                    ? "bg-surface text-primary"
                    : "text-foreground hover:bg-surface"
                }`,
                optionClassName,
              )}
              onClick={() => {
                handleOptionToggle(option);
              }}
              key={option}
            >
              {isOptionSelected(option) && <Check size={16} className="mr-4" />}

              {option}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
