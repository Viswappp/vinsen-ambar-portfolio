import { projectTypeLabels } from "@/data/projectTypeLabels";
import styles from "./ProjectTypeLabels.module.css";

/** Optional Website / Mobile Application chips in the Projects gallery. */
export function ProjectTypeLabels({ slug }: { slug: string }) {
  const labels = projectTypeLabels[slug] ?? [];
  if (labels.length === 0) return null;

  return (
    <div className={styles.labels} aria-label="Project type">
      {labels.map((label) => (
        <span
          key={label}
          className={`${styles.badge} ${label === "Website" ? styles.website : styles.mobile}`}
        >
          <span className={styles.symbol} aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}
