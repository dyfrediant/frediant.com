import { and, eq, isNull, or } from "drizzle-orm";
import { db } from "../src/lib/db";
import { projects } from "../src/lib/db/schema";
import { projectCovers } from "./project-covers";

const updated = db.transaction((tx) => {
  let count = 0;

  for (const [slug, coverImage] of Object.entries(projectCovers)) {
    const result = tx
      .update(projects)
      .set({ coverImage })
      .where(
        and(
          eq(projects.slug, slug),
          or(isNull(projects.coverImage), eq(projects.coverImage, "")),
        ),
      )
      .run();
    count += result.changes;
  }

  return count;
});

console.log(`Restored project covers for ${updated} projects.`);
