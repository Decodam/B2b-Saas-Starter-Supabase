"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button"

export function DropdownModeToggle() {
  const { setTheme } = useTheme();

  return (
    <>
      {/* ☀️ Show ONLY in dark mode → user can switch to Light */}
      <DropdownMenuItem
        onClick={() => setTheme("light")}
        className="hidden dark:flex items-center gap-2"
      >
        <Sun className="h-4 w-4" />
        Light Mode
      </DropdownMenuItem>

      {/* 🌙 Show ONLY in light mode → user can switch to Dark */}
      <DropdownMenuItem
        onClick={() => setTheme("dark")}
        className="flex dark:hidden items-center gap-2"
      >
        <Moon className="h-4 w-4" />
        Dark Mode
      </DropdownMenuItem>
    </>
  );
}

export function ButtonModeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="relative"
    >
      {/* ☀️ Sun icon (shown in light mode) */}
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />

      {/* 🌙 Moon icon (shown in dark mode) */}
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
