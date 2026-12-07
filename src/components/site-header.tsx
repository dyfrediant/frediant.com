"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function SiteHeader({
  brand,
  hasWriting,
}: {
  brand: string;
  hasWriting: boolean;
}) {
  const pathname = usePathname();
  const links = [
    { href: "/projects", label: "Work", active: pathname.startsWith("/projects") },
    ...(hasWriting
      ? [{ href: "/blog", label: "Writing", active: pathname.startsWith("/blog") }]
      : []),
    { href: "/#about", label: "About", active: false },
    { href: "/contact", label: "Contact", active: pathname.startsWith("/contact") },
  ];

  return (
    <header className="border-b border-border">
      <div className="shell grid max-w-5xl grid-cols-[1fr_auto] items-center gap-x-4 py-2 sm:grid-cols-[1fr_auto_auto]">
        <Link href="/" className="inline-flex w-fit items-center gap-1.5 py-2 text-lg font-semibold">
          <span
            aria-hidden="true"
            className="size-7 shrink-0 bg-accent mask-[url(/icon.svg)] mask-contain mask-center mask-no-repeat"
          />
          {brand}
        </Link>

        <nav aria-label="Primary" className="col-span-2 row-start-2 flex flex-wrap gap-x-5 sm:col-span-1 sm:row-start-1 sm:col-start-2 sm:gap-x-6">
          {links.map(({ href, label, active }) => (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center text-sm font-medium transition-colors duration-150 hover:text-accent",
                active ? "text-accent" : "text-muted-foreground",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <ThemeToggle className="col-start-2 row-start-1 size-10 rounded-lg sm:col-start-3" />
      </div>
    </header>
  );
}
