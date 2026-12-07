import Link from "next/link";
import { LocalTime } from "@/components/local-time";
import type { Profile } from "@/lib/db/schema";

export function SiteFooter({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();
  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "GitLab", href: profile.gitlab },
    { label: "X / Twitter", href: profile.twitter },
    { label: "LinkedIn", href: profile.linkedin },
  ].filter((social): social is { label: string; href: string } =>
    Boolean(social.href),
  );

  return (
    <footer className="border-t border-border">
      <div className="shell max-w-5xl py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="break-all font-medium underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {label}
              </a>
            ))}
            <Link href="/admin" className="underline-offset-4 hover:underline">
              Admin
            </Link>
          </nav>
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground tabular-nums">
          <p>© {year} {profile.brand}</p>
          <p>{profile.location} <span aria-hidden="true">·</span> <LocalTime /></p>
        </div>
      </div>
    </footer>
  );
}
