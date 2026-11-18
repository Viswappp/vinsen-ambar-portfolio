import styles from "./ThemeToggle.module.css";

/**
 * Native checkbox + label: the click itself does NOT depend on React hydration.
 * The global theme stylesheet also supports html:has(#va-theme-control:checked).
 * An early document script synchronizes persistence and routes.
 */
export function ThemeToggle() {
  return (
    <div className={styles.wrap}>
      <input
        id="va-theme-control"
        className={styles.checkbox}
        type="checkbox"
        aria-label="Dark mode"
      />
      <label className={styles.pill} htmlFor="va-theme-control" title="Switch Bright / Dark theme">
        <svg className={styles.moon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
        </svg>
        <svg className={styles.sun} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
          <circle cx="12" cy="12" r="4" />
        </svg>
        <span className={styles.brightText}>Bright</span>
        <span className={styles.darkText}>Dark</span>
      </label>
    </div>
  );
}
