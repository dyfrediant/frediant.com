import type { Metadata } from "next";
import { ArrowUpRightIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { getProfile } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Fred about a project or opportunity.",
};

export default function ContactPage() {
  const profile = getProfile();
  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "GitLab", href: profile.gitlab },
    { label: "X / Twitter", href: profile.twitter },
    { label: "LinkedIn", href: profile.linkedin },
  ].filter((social): social is { label: string; href: string } => Boolean(social.href));

  return (
    <div className="pb-8">
      <PageHeader
        title={
          <>
            Let&apos;s talk about your <span className="italic text-accent">next project.</span>
          </>
        }
        description="For project inquiries, roles, or other conversations, send me an email."
      />

      <section className="shell mt-14 grid gap-12 border-t border-border pt-7 md:mt-20 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <p className="label-mono">Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-4 inline-flex max-w-full items-center gap-2 break-all text-xl font-medium tracking-tight link-quiet sm:text-2xl md:text-3xl"
          >
            {profile.email}
            <ArrowUpRightIcon className="size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:col-span-5 md:grid-cols-1">
          <div>
            <p className="label-mono">Based in</p>
            <p className="mt-3 text-sm">{profile.location}</p>
          </div>
          <div>
            <p className="label-mono">Elsewhere</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 link-quiet"
                >
                  {social.label}
                  <ArrowUpRightIcon className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
