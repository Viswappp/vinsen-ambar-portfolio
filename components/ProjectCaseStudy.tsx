import type { PortfolioProject } from "@/data/portfolio";
import type { ProjectCaseStudy as ProjectCaseStudyData, ProjectReleaseLink } from "@/data/projectCaseStudies";
import styles from "./ProjectCaseStudy.module.css";

type Props = {
  project: PortfolioProject;
  caseStudy?: ProjectCaseStudyData;
};

function ReleaseIcon({ platform }: { platform: ProjectReleaseLink["platform"] }) {
  // Lightweight monochrome platform pictograms (no extra icon library required).
  const shared = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (platform === "nintendo") {
    return (
      <svg {...shared}>
        <rect x="5" y="3" width="14" height="18" rx="6" />
        <path d="M12 3v18" />
        <circle cx="8.65" cy="8.2" r="1.5" />
        <circle cx="15.35" cy="15.8" r="1.5" />
      </svg>
    );
  }

  if (platform === "xbox") {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="9" />
        <path d="M6 5.4c2.1.5 4.2 2 6 4.6 1.8-2.6 3.9-4.1 6-4.6" />
        <path d="M5.5 17.4c1.1-2.3 3.5-4.8 6.5-7.4 3 2.6 5.4 5.1 6.5 7.4" />
      </svg>
    );
  }

  if (platform === "playstation") {
    return (
      <svg {...shared}>
        <path d="M6.6 8.1h10.8a3.2 3.2 0 0 1 3.1 2.6l.8 4.2a2.4 2.4 0 0 1-3.9 2.2l-2.2-1.8H8.8l-2.2 1.8a2.4 2.4 0 0 1-3.9-2.2l.8-4.2a3.2 3.2 0 0 1 3.1-2.6Z" />
        <path d="M7 10.6v4M5 12.6h4" />
        <circle cx="16.5" cy="11.1" r=".75" fill="currentColor" stroke="none" />
        <circle cx="18.4" cy="13" r=".75" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (platform === "steam") {
    return (
      <svg {...shared}>
        <circle cx="16" cy="8" r="4.1" />
        <circle cx="16" cy="8" r="1.6" />
        <path d="m3 13 5.4 2.2 4.4-4.2M3.5 17a3.2 3.2 0 1 0 3-2.4" />
      </svg>
    );
  }
  
  if (platform === "meta") {
  return (
    <svg {...shared}>
      <rect
        x="2.5"
        y="7"
        width="19"
        height="10"
        rx="4.5"
      />

      <path d="M7.5 12h2M14.5 12h2" />

      <path d="M8 17l-1 2M16 17l1 2" />
    </svg>
  );
}


  return (
    <svg {...shared}>
      <path d="M10 5H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-4" />
      <path d="M13 3h8v8M11 13 21 3" />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/**
 * Shared layout for games, websites, and mobile projects.
 * Optional fields do not create empty cards or dead links.
 */
export function ProjectCaseStudy({ project, caseStudy }: Props) {
  if (!caseStudy) {
    return (
      <section className="detail-story" aria-labelledby="detail-story-heading">
        <span className="detail-kicker">BEHIND THE PROJECT</span>
        <h2 id="detail-story-heading">
          A closer look at<br /><span>the work.</span>
        </h2>
        <p>
          Details about Vinsen Ambar&apos;s contributions to {project.title} will
          be shared here once they are ready for publication.
        </p>
      </section>
    );
  }

  // Only show store cards that have a real destination URL.
  const releaseLinks = caseStudy.releaseLinks?.filter(
    (link): link is ProjectReleaseLink & { url: string } =>
      Boolean(link.url?.trim())
  ) ?? [];

  return (
    <section className={styles.story} aria-labelledby="detail-story-heading">
      <span className={styles.kicker}>BEHIND THE PROJECT / PERSONAL CASE STUDY</span>
      <h2 id="detail-story-heading" className={styles.title}>
        A closer look at <span>the journey.</span>
      </h2>

      {caseStudy.headline?.trim() && (
        <p className={styles.headline}>{caseStudy.headline}</p>
      )}

      <div data-reveal className={styles.facts} aria-label="Project information">
        <div className={styles.fact}>
          <span>COMPANY</span>
          <strong>{caseStudy.company}</strong>
        </div>
        <div className={styles.fact}>
          <span>MY ROLE</span>
          <strong>{caseStudy.role.trim()}</strong>
        </div>
        {caseStudy.duration?.trim() && caseStudy.duration !== "-" && (
          <div className={styles.fact}>
            <span>TIME ON PROJECT</span>
            <strong>{caseStudy.duration}</strong>
          </div>
        )}
        {caseStudy.genre?.trim() && (
          <div className={styles.fact}>
            <span>GAME TYPE</span>
            <strong>{caseStudy.genre}</strong>
          </div>
        )}
      </div>

      {caseStudy.platforms.length > 0 && (
        <div className={styles.platforms} aria-label="Platforms">
          <span>PLATFORMS</span>
          <div className={styles.chips}>
            {caseStudy.platforms.map((platform) => (
              <span key={platform} className={styles.chip}>{platform}</span>
            ))}
          </div>
        </div>
      )}

      <div className={styles.sections}>
        {caseStudy.overview.length > 0 && (
          <article className={styles.panel}>
            <div className={styles.sectionTitle}>
              <span>01 / CONTEXT</span>
              <h3>Project overview</h3>
            </div>
            <div className={styles.prose}>
              {caseStudy.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        )}

        {caseStudy.involvement?.length ? (
          <article className={styles.panel}>
            <div className={styles.sectionTitle}>
              <span>02 / CONTRIBUTION</span>
              <h3>What I did</h3>
            </div>
            <div className={styles.prose}>
              {caseStudy.involvement.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        ) : null}

        {caseStudy.learnings?.length ? (
          <article className={`${styles.panel} ${styles.fullWidth}`}>
            <div className={styles.sectionTitle}>
              <span>03 / LEARNINGS</span>
              <h3>What I learned</h3>
            </div>
            <ul className={styles.learningList}>
              {caseStudy.learnings.map((item, index) => (
                <li key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item.replace(/^\\s*•\\s*/, "")}</p>
                </li>
              ))}
            </ul>
          </article>
        ) : null}

        {caseStudy.improvements?.length ? (
          <article className={`${styles.panel} ${styles.fullWidth}`}>
            <div className={styles.sectionTitle}>
              <span>04 / REFLECTION</span>
              <h3>Areas for improvement</h3>
            </div>
            <div className={styles.reflectionGrid}>
              {caseStudy.improvements.map((item, index) => (
                <div className={styles.reflection} key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.title && <h4>{item.title}</h4>}
                  {item.description && <p>{item.description}</p>}
                </div>
              ))}
            </div>
          </article>
        ) : null}

        {releaseLinks.length > 0 && (
          <article className={`${styles.panel} ${styles.fullWidth} ${styles.resultsPanel}`}>
            <div className={styles.sectionTitle}>
              <span>05 / RESULTS</span>
              <h3>Available on these platforms.</h3>
            </div>
            <p className={styles.resultIntro}>
              Explore the public release pages for {project.title}.
            </p>
            <div className={styles.releaseGrid}>
              {releaseLinks.map((link) => (
                <a
                  className={styles.releaseCard}
                  key={`${link.platform}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on ${link.label} (opens in a new tab)`}
                >
                  <span className={styles.releaseIcon}>
                    <ReleaseIcon platform={link.platform} />
                  </span>
                  <span className={styles.releaseLabel}>
                    <small>VIEW RELEASE</small>
                    <strong>{link.label}</strong>
                  </span>
                  <span className={styles.releaseArrow}><ExternalArrow /></span>
                </a>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
