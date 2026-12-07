import Link from "next/link";
import { ArrowDownIcon } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { PostRow } from "@/components/post-row";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getFeaturedProjects,
  getProfile,
  getPublishedPosts,
  getPublishedProjects,
} from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const profile = getProfile();
  const posts = getPublishedPosts(3);
  const featuredProjects = getFeaturedProjects(3);
  const projects =
    featuredProjects.length > 0 ? featuredProjects : getPublishedProjects(3);

  return (
    <div className="shell max-w-5xl">
      <section aria-labelledby="intro" className="py-12 md:pt-20 md:pb-16">
        <p className="text-base text-muted-foreground">
          {profile.name} <span aria-hidden="true">·</span> {profile.location}
        </p>
        <h1 id="intro" className="display-xl mt-4 max-w-4xl text-balance [overflow-wrap:anywhere]">
          {profile.headline.trim().replace(/[.!]$/, "")}
        </h1>
        <p className="mt-5 text-base text-muted-foreground md:text-lg">
          {profile.role}
          {profile.availability && (
            <>
              <span aria-hidden="true"> · </span>
              {profile.availability}
            </>
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="#work"
            className={cn(
              buttonVariants(),
              "h-11 gap-2 px-4 transition-colors duration-150 hover:bg-primary-hover",
            )}
          >
            Selected work
            <ArrowDownIcon className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="break-all py-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="scroll-mt-8 border-t border-border py-8 md:py-12">
        <SectionHeading
          id="work-title"
          title="Selected work"
          action={{ href: "/projects", label: "All projects" }}
        />
        {projects.length > 0 ? (
          <ul className="mt-4 divide-y divide-border md:mt-6">
            {projects.map((project, index) => (
              <li key={project.id} className="py-5">
                <ProjectCard project={project} wide priority={index === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">No projects published yet</p>
        )}
      </section>

      {posts.length > 0 && (
        <section aria-labelledby="writing-title" className="border-t border-border py-8 md:py-12">
          <SectionHeading
            id="writing-title"
            title="Writing"
            action={{ href: "/blog", label: "All writing" }}
          />
          <div className="mt-6">
            {posts.map((post) => <PostRow key={post.id} post={post} />)}
          </div>
        </section>
      )}

      <section id="about" aria-labelledby="about-title" className="scroll-mt-8 border-t border-border py-8 md:py-12">
        <SectionHeading id="about-title" title="About me" />
        <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground">
          {profile.bio}
        </p>
        <dl className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium">Focus</dt>
            <dd className="mt-1 text-muted-foreground">Fullstack development and conversion optimization</dd>
          </div>
          <div>
            <dt className="font-medium">Tools and technologies</dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground">
              Laravel · React · Next.js · TypeScript · jQuery · WordPress · Google Optimize · CleverTap · Mailchimp · Figma · Adobe XD
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
