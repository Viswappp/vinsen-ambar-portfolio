import styles from "./KeySkillsSection.module.css";
import { qaTools } from "@/data/qaTools";
import { QAToolIcon } from "./QAToolIcon";

type SkillIconName =
  | "lifecycle"
  | "manual"
  | "automation"
  | "test-cases"
  | "bug"
  | "coverage"
  | "platforms"
  | "evidence"
  | "team"
  | "language";

type KeySkill = {
  title: string;
  description: string;
  icon: SkillIconName;
  tags?: string[];
};

/**
 * Vinsen's confirmed skills, based on the CV he supplied.
 * Edit titles, descriptions, or tags here as experience evolves.
 */
const keySkills: KeySkill[] = [
  {
    title: "SDLC & STLC",
    description:
      "Understanding the software development and testing lifecycles, from requirements to validation and release.",
    icon: "lifecycle",
  },
  {
    title: "Manual Testing",
    description:
      "Exploring user journeys, validating features, and checking behavior across real-world scenarios.",
    icon: "manual",
  },
  {
    title: "Basic Test Automation",
    description:
      "Foundational automation knowledge to support repeatable tests and more efficient QA workflows.",
    icon: "automation",
  },
  {
    title: "Test Case Design & Execution",
    description:
      "Designing and executing positive and negative test cases with clear steps and expected results.",
    icon: "test-cases",
  },
  {
    title: "Bug Reporting, Triage & Reproduction",
    description:
      "Reproducing defects, organizing findings, and documenting actionable bug reports.",
    icon: "bug",
  },
  {
    title: "Functional & Non-Functional Testing",
    description:
      "Working with functional, regression, compliance, performance, and UI/UX testing approaches.",
    icon: "coverage",
  },
  {
    title: "Cross-Platform & Porting QA",
    description:
      "QA fundamentals across PlayStation, Xbox, Nintendo Switch, Meta, PC, and mobile platforms.",
    icon: "platforms",
    tags: ["CONSOLE", "VR", "PC", "MOBILE"],
  },
  {
    title: "Technical Communication",
    description:
      "Explaining issues with reproducible steps, logs, screenshots, and video evidence.",
    icon: "evidence",
  },
  {
    title: "Team Collaboration",
    description:
      "Working effectively with teammates and communicating clearly throughout the testing process.",
    icon: "team",
  },
  {
    title: "English for Global Teams",
    description:
      "Using English to communicate testing information and collaborate with international teams.",
    icon: "language",
  },

];

function SkillIcon({ name }: { name: SkillIconName }) {
  const props = {
    width: 34,
    height: 34,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  switch (name) {
    case "lifecycle":
      return <svg {...props}><path d="M24.8 10A10 10 0 0 0 7 9"/><path d="m7.4 4-.6 5.6 5.5-.4"/><path d="M7.2 22A10 10 0 0 0 25 23"/><path d="m24.6 28 .6-5.6-5.5.4"/><circle cx="16" cy="16" r="3.6"/></svg>;
    case "manual":
      return <svg {...props}><rect x="7" y="5.5" width="18" height="23" rx="3"/><path d="M12 5.5v-2h8v2"/><path d="m11 15 2.4 2.4 4.2-4.4"/><path d="M11.5 22H21"/></svg>;
    case "automation":
      return <svg {...props}><rect x="3.5" y="6" width="25" height="20" rx="3"/><path d="M3.5 12h25"/><path d="m12.5 16-4 3.5 4 3.5"/><path d="m19.5 16 4 3.5-4 3.5"/><path d="M8 9h.1M11.5 9h.1"/></svg>;
    case "test-cases":
      return <svg {...props}><path d="M15 7h13M15 16h13M15 25h13"/><path d="m4 7 2.5 2.5L11 5m-7 11 2.5 2.5L11 14m-7 11 2.5 2.5L11 23"/></svg>;
    case "bug":
      return <svg {...props}><path d="M10 12a6 6 0 0 1 12 0v8a6 6 0 0 1-12 0v-8Z"/><path d="M16 10v15M12 8l-2.3-3M20 8l2.3-3M10 14H5m5 6H5m17-6h5m-5 6h5"/><path d="m7 25 4-3m14 3-4-3"/></svg>;
    case "coverage":
      return <svg {...props}><path d="m16 3 11 6v14l-11 6-11-6V9L16 3Z"/><path d="m5 9 11 6 11-6M16 15v14"/><path d="m12 20 2.5 2.5 5.5-6"/></svg>;
    case "platforms":
      return <svg {...props}><rect x="2.5" y="5" width="20" height="15" rx="2"/><path d="M12.5 20v4m-5 0h10"/><rect x="24" y="8" width="5.5" height="16" rx="1.5"/><path d="M4 27h18"/></svg>;
    case "evidence":
      return <svg {...props}><path d="M9 3.5h11l5 5V28H9a3 3 0 0 1-3-3V6.5a3 3 0 0 1 3-3Z"/><path d="M20 3.5V9h5M11 14h9m-9 4h11m-11 4h6"/><circle cx="23.5" cy="23.5" r="4.5" fill="#101010"/><path d="m26.7 26.7 3 3"/></svg>;
    case "team":
      return <svg {...props}><circle cx="11" cy="11" r="4"/><circle cx="22.5" cy="12.5" r="3.2"/><path d="M3.5 27v-2a7.5 7.5 0 0 1 15 0v2H3.5ZM19 21a6 6 0 0 1 9.5 5v1H21"/></svg>;
    case "language":
      return <svg {...props}><circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4c-7 6.5-7 17.5 0 24m0-24c7 6.5 7 17.5 0 24M6.5 10h19M6.5 22h19"/></svg>;

  }
}

export function KeySkillsSection() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="key-skills-heading">
      <div className={`shell ${styles.container}`}>
        <svg className={styles.wave} viewBox="0 0 600 300" fill="none" aria-hidden="true">
          {[1, -1].map((direction) => (
            <g key={direction}>
              {Array.from({ length: 13 }, (_, i) => {
                const amplitude = direction * (125 - i * 7);
                const y = 114 + i * 6;
                return (
                  <path key={i} d={`M0 ${y} c80 ${amplitude} 160 ${-amplitude} 240 0
                    s160 ${-amplitude} 240 0 s160 ${-amplitude} 240 0
                    s160 ${-amplitude} 240 0 s160 ${-amplitude} 240 0`} />
                );
              })}
            </g>
          ))}
        </svg>
        <div data-reveal className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>SKILLS &amp; TOOLS</span>
            <h2 id="key-skills-heading" className={styles.title}>
              Quality Assurance
            </h2>
          </div>
        </div>
        {/* Native radio controls keep the two views functional without hydration. */}
        <div className={styles.tabRoot}>
          <input
            type="radio"
            name="qa-expertise-view"
            id="vinsen-skills-view"
            className={`${styles.tabRadio} ${styles.skillsRadio}`}
            defaultChecked
            aria-label="Show key skills"
          />
          <input
            type="radio"
            name="qa-expertise-view"
            id="vinsen-tools-view"
            className={`${styles.tabRadio} ${styles.toolsRadio}`}
            aria-label="Show tools"
          />
          <div className={styles.tabs} role="group" aria-label="Skills and tools selector">
            <label className={`${styles.tab} ${styles.skillsTab}`} htmlFor="vinsen-skills-view">
              <span>Key Skills</span><span className={styles.tabCount}>10</span>
            </label>
            <label className={`${styles.tab} ${styles.toolsTab}`} htmlFor="vinsen-tools-view">
              <span>Tools</span><span className={styles.tabCount}>16</span>
            </label>
          </div>
          <div className={styles.panels}>
            <div className={styles.skillsPanel}>
              <div className={styles.grid}>
                {keySkills.map((skill, index) => (
                  <article data-reveal className={styles.card} key={skill.title}>
                    <div className={styles.cardTop}>
                      <span className={styles.icon}><SkillIcon name={skill.icon} /></span>
                      <span className={styles.number}>{String(index + 1).padStart(2, "0")} / {String(keySkills.length).padStart(2, "0")}</span>
                    </div>
                    <div className={styles.cardContent}>
                      <h3>{skill.title}</h3>
                      <p>{skill.description}</p>
                      {skill.tags && (
                        <div className={styles.tags} aria-label={`${skill.title} platforms`}>
                          {skill.tags.map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                      )}
                    </div>
                    <span className={styles.decorativeArrow} aria-hidden="true">✳</span>
                  </article>
                ))}
              </div>
              </div>
            <div className={styles.toolsPanel}>
              <div className={styles.toolsHeading}>
                <div>
                  <span className={styles.toolsKicker}>MY QA TOOLKIT</span>
                  <h3>Tools behind <span>the process.</span></h3>
                </div>
                <p>Testing, defect tracking, documentation, platform validation, and collaboration — all in one workflow.</p>
              </div>
              <div className={styles.toolsGrid}>
                {qaTools.map((tool, index) => (
                  <article data-reveal className={styles.toolCard} key={tool.name}>
                    <div className={styles.toolCardTop}>
                      <span className={styles.toolIcon}><QAToolIcon name={tool.icon} /></span>
                      <span className={styles.number}>{String(index + 1).padStart(2, "0")} / {qaTools.length}</span>
                    </div>
                    <div className={styles.toolBody}>
                      <span className={styles.toolGroup}>{tool.group}</span>
                      <h4>{tool.name}</h4>
                      <p>{tool.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
