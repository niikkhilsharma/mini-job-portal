"use client";
import { Check } from "lucide-react";
import { formatJobType } from "@/lib/utils";

export default function CheckBoxGroup({
  options,
  selected = [],
  className = "",
  handleClick,
}: {
  options: string[];
  selected?: string[];
  allowMultiSelect?: boolean;
  className?: string;
  handleClick: (option: string) => void;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {options.map((option) => {
        const id = `checkbox-${option}`;
        const isChecked = selected.includes(option);

        return (
          <label
            key={option}
            htmlFor={id}
            className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-surface ${
              isChecked ? "text-foreground" : "text-muted"
            }`}
          >
            <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
              <input
                onChange={() => handleClick(option)}
                id={id}
                type="checkbox"
                value={option}
                checked={isChecked}
                className="peer size-4 appearance-none rounded border border-border bg-background transition-colors checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              />
              <Check
                aria-hidden
                className="pointer-events-none absolute size-3 text-white opacity-0 peer-checked:opacity-100"
              />
            </span>
            {formatJobType(option)}
          </label>
        );
      })}
    </div>
  );
}
