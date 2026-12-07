"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ThemeToggle({ className }: { className?: string } = {}) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn("rounded-full text-foreground", className)}
    >
      <MoonIcon className="size-4 dark:hidden" strokeWidth={1.5} aria-hidden="true" />
      <SunIcon className="hidden size-4 dark:block" strokeWidth={1.5} aria-hidden="true" />
    </Button>
  );
}
