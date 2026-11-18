import type { PortfolioProject } from "@/data/portfolio";

/**
 * Each project uses its own approved thumbnail.
 * All project images live in public/images/projects.
 */
export function ProjectCover({
  project,
  eager = false,
}: {
  project: PortfolioProject;
  eager?: boolean;
}) {
  return (
    <div className="portfolio-thumbnail">
      <img
        src={`/images/projects/${project.slug}.webp`}
        alt={`${project.title} project thumbnail`}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
      />
    </div>
  );
}
