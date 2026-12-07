import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

export function SectionHeading({
  id,
  title,
  action,
}: {
  id: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 id={id} className="text-2xl font-medium tracking-tight md:text-3xl">
        {title}
      </h2>
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 py-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          {action.label}
          <ArrowRightIcon className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
