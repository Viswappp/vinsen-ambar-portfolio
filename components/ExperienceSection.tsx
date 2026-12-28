import { experiences } from "@/data/experience";
import { ExperienceLabel } from "./ExperienceLabel";
import styles from "./ExperienceSection.module.css";

/**
 * Experience slider with native radio controls as a no-script fallback.
 * Native radios drive the visible card, timeline dots, and navigation controls.
 * ExperienceLabel keeps pointer activation from scrolling to a hidden input.
 *
 * To add more than five roles, extend the radio selectors in the CSS module.
 */
function Arrow({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "up" ? (
        <path d="m6 14 6-6 6 6" />
      ) : (
        <path d="m6 10 6 6 6-6" />
      )}
    </svg>
  );
}

export function ExperienceSection() {
  return (
    <section
      className={styles.section}
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className={`shell ${styles.shell}`}>
        {/*
          Keep the five radio inputs immediately BEFORE .layout.
          CSS uses :checked ~ .layout to select the card and timeline dot.
          Native radio clicks work even when browser JavaScript is disabled.
        */}
        {experiences.map((item, index) => (
          <input
            key={item.id}
            id={`experience-select-${index}`}
            className={styles.radio}
            type="radio"
            name="vinsen-experience"
            defaultChecked={index === 0}
          />
        ))}

        <div className={styles.layout}>
          <div data-reveal className={styles.intro}>
            <span className={styles.eyebrow}>EXPERIENCE</span>
            <h2 id="experience-heading">
              Experience That I Gained
            </h2>
            <p>
              Journey From Internship Until Professional 
            </p>
            <div className={styles.introFooter}>
              <strong>2022 — PRESENT</strong>
            </div>
            <svg className={styles.orbit} viewBox="0 0 400 300" fill="none" aria-hidden="true">
              {[-32, 0, 32].map((angle) => (
                <ellipse key={angle} cx="200" cy="150" rx="177" ry="66"
                  transform={`rotate(${angle} 200 150)`} stroke="currentColor" strokeOpacity=".28" />
              ))}
              <g>
                {[-32, 0, 32].map((angle, index) => (
                  <ellipse key={angle} className={styles.orbitTrail} cx="200" cy="150"
                    rx="177" ry="66" pathLength="1000" strokeDasharray="6 74 30 890"
                    transform={`rotate(${angle} 200 150)`} style={{ animationDelay: `-${index * 4}s` }} />
                ))}
              </g>
              <path className={styles.orbitCore} d="M200 116Q202 148 234 150Q202 152 200 184Q198 152 166 150Q198 148 200 116Z" />
            </svg>
          </div>

          <div data-reveal className={styles.history}>
            <div className={styles.timeline} aria-label="Choose a professional experience">
              <span className={styles.rail} aria-hidden="true" />
              {experiences.map((item, index) => (
                <ExperienceLabel
                  key={item.id}
                  htmlFor={`experience-select-${index}`}
                  className={styles.timelineDot}
                  title={`${item.company} — ${item.period}`}
                >
                  <span className={styles.dotCenter} aria-hidden="true" />
                  <span className={styles.srOnly}>
                    {`Experience ${index + 1}: ${item.role} at ${item.company}`}
                  </span>
                </ExperienceLabel>
              ))}
            </div>

            <div className={styles.sliderMain}>
              <div className={styles.sliderViewport} aria-label="Professional history">
                {experiences.map((item, index) => (
                  <article
                    key={item.id}
                    className={styles.card}
                    aria-labelledby={`experience-role-${index}`}
                  >
                    <div className={styles.cardMeta}>
                      <span>
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(experiences.length).padStart(2, "0")} · CAREER JOURNEY
                      </span>
                      <span className={styles.typePill}>
                        {item.current ? "CURRENT POSITION" : item.type.toUpperCase()}
                      </span>
                    </div>

                    <div className={styles.cardHeading}>
                      <span className={styles.company}>{item.company}</span>
                      <h3 id={`experience-role-${index}`}>{item.role}</h3>
                      {item.division && (
                        <p className={styles.division}>{item.division}</p>
                      )}
                      <p className={styles.period}>{item.period}</p>
                    </div>

                    <div className={styles.responsibilities}>
                      <span className={styles.smallHeading}>WHAT I DID</span>
                      <ul>
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.tags} aria-label="Relevant focus areas">
                      {item.keywords.map((keyword) => (
                        <span key={keyword}>{keyword}</span>
                      ))}
                    </div>

                    <div className={styles.controls}>
                      <div className={styles.controlText}>
                        <span>FROM NEWEST TO OLDEST</span>
                        <strong>
                          {String(index + 1).padStart(2, "0")}{" "}
                          <em>/ {String(experiences.length).padStart(2, "0")}</em>
                        </strong>
                      </div>

                      <div className={styles.controlButtons}>
                        {index > 0 ? (
                          <ExperienceLabel
                            className={styles.navButton}
                            htmlFor={`experience-select-${index - 1}`}
                            title="View newer experience"
                          >
                            <Arrow direction="up" />
                            <span className={styles.srOnly}>Newer experience</span>
                          </ExperienceLabel>
                        ) : (
                          <span className={`${styles.navButton} ${styles.navDisabled}`} aria-hidden="true">
                            <Arrow direction="up" />
                          </span>
                        )}
                        {index < experiences.length - 1 ? (
                          <ExperienceLabel
                            className={styles.navButton}
                            htmlFor={`experience-select-${index + 1}`}
                            title="View older experience"
                          >
                            <Arrow direction="down" />
                            <span className={styles.srOnly}>Older experience</span>
                          </ExperienceLabel>
                        ) : (
                          <span className={`${styles.navButton} ${styles.navDisabled}`} aria-hidden="true">
                            <Arrow direction="down" />
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className={styles.note}>
                <span className={styles.noteSymbol} aria-hidden="true">✳</span>
                <div>
                  <strong>A Glimpse into My Career Journey</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
