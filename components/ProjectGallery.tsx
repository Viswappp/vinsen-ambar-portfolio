import Link from "next/link";
import { ArrowUpRight } from "./Decorations";
import { ProjectCover } from "./ProjectCover";
import { ProjectTypeLabels } from "./ProjectTypeLabels";
import { projectCategories, projects } from "@/data/portfolio";

export function ProjectGallery() {
  const filters = ["All", ...projectCategories];

  return (
    <div className="portfolio-gallery">
      {filters.map((category) => (
        <input
          key={category}
          type="radio"
          className="portfolio-filter-radio"
          name="project-category"
          id={`portfolio-filter-${category.toLowerCase()}`}
          value={category}
          defaultChecked={category === "All"}
        />
      ))}

      <div className="portfolio-filter-bar" role="group" aria-label="Filter projects by category">
        <div className="portfolio-filters">
          {filters.map((category) => (
            <label
              key={category}
              className="portfolio-filter"
              htmlFor={`portfolio-filter-${category.toLowerCase()}`}
              title={category === "All" ? "Show every project" : `Show ${category} projects only`}
            >
              {category === "All" ? "All Projects" : category}
              <span>{category === "All" ? projects.length : projects.filter((project) => project.category === category).length}</span>
            </label>
          ))}
        </div>
        <span className="portfolio-filter-hint" aria-label="Project results">
          {filters.map((category) => (
            <span key={category} className={`portfolio-visible-status status-${category.toLowerCase()}`}>
              SHOWING {String(category === "All" ? projects.length : projects.filter((project) => project.category === category).length).padStart(2, "0")} {category === "All" ? "PROJECTS" : `${category.toUpperCase()} PROJECTS`}
            </span>
          ))}
        </span>
      </div>

      {projectCategories.map((category) => {
        const entries = projects.filter((project) => project.category === category);

        return (
          <section className={`portfolio-group portfolio-group-${category.toLowerCase()}`} key={category} aria-label={`${category} projects`}>
            <div className="portfolio-group-heading">
              <span className="portfolio-group-star" aria-hidden="true">✳</span>
              <h3>{category}</h3>
              <span className="portfolio-group-line" />
              <span className="portfolio-group-count">{String(entries.length).padStart(2, "0")} PROJECTS</span>
            </div>

            <div className="portfolio-card-grid">
              {entries.map((project, index) => (
                <Link key={project.slug} href={`/projects/${project.slug}/`} className="portfolio-entry">
                  <div className="portfolio-entry-media">
                    <ProjectCover project={project} />
                    <span className="portfolio-entry-view">VIEW PROJECT <ArrowUpRight /></span>
                  </div>
                  <div className="portfolio-entry-meta">
                    <span>{category.toUpperCase()}</span>
                    <span>{String(index + 1).padStart(2, "0")} / {String(entries.length).padStart(2, "0")}</span>
                  </div>
                  <div className="portfolio-entry-bottom">
                    <h4>{project.title}</h4>
                    <span className="portfolio-entry-arrow" aria-hidden="true"><ArrowUpRight /></span>
                  </div>
                  <ProjectTypeLabels slug={project.slug} />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
