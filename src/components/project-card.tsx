import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import type { Project } from "@/lib/db/schema";
import { parseList } from "@/lib/content";
import { CoverImage } from "@/components/cover-image";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  wide = false,
  priority = false,
}: {
  project: Project;
  wide?: boolean;
  priority?: boolean;
}) {
  const tech = parseList(project.tech);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block focus-visible:outline-offset-8"
      aria-label={`${project.title} — view project`}
    >
      {project.coverImage && (
        <div
          className={cn(
            "relative mb-4 overflow-hidden rounded-xl border border-border bg-muted",
            wide ? "aspect-[16/9]" : "aspect-[4/3]",
          )}
        >
          <CoverImage
            src={project.coverImage}
            alt={`${project.title} cover`}
            priority={priority}
            sizes={
              wide
                ? "(max-width: 768px) 100vw, 1200px"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-medium transition-colors duration-150 group-hover:text-accent md:text-xl">
              {project.title}
            </h3>
            {project.year && <span className="text-xs text-muted-foreground tabular-nums">{project.year}</span>}
          </div>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
        <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors duration-150 group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
      </div>

      {tech.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
          {tech.map((item) => (
            <li key={item} className="text-xs text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
