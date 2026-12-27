"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import Dropdown from "./dropdown";
import { cn } from "cn";

const themeOptions = ["System", "Light", "Dark"];

function themeLabel(theme?: string) {
  if (theme === "light") return "Light";
  if (theme === "dark") return "Dark";
  return "System";
}

export default function ThemeToggle({
  type = "default",
  className = "",
}: {
  type?: "default" | "dropdown";
  className?: string;
}) {
  const { theme, resolvedTheme, setTheme } = useTheme();

  if (type === "dropdown") {
    return (
      <Dropdown
        label="Select a theme"
        options={themeOptions}
        selected={themeLabel(theme)}
        handleChange={(option) => {
          if (typeof option === "string") {
            setTheme(option.toLowerCase());
          }
        }}
        defaultSelected="System"
        allowMultiSelect={false}
      />
    );
  }

  return (
    <Button
      variant="ghost"
      aria-label="Toggle theme"
      className={cn(className)}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon aria-hidden className="theme-toggle-moon size-4 shrink-0" />
      <Sun aria-hidden className="theme-toggle-sun size-4 shrink-0" />
    </Button>
  );
}
