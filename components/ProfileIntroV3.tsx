import styles from "./ProfileIntroV3.module.css";

// Run before the overlay is painted. Add ?previewIntro=1 to replay it.
const bootstrap = String.raw`
(function () {
  var root = document.documentElement;
  var key = 'va-portfolio-intro-v5';
  var preview = new URLSearchParams(location.search).get('previewIntro') === '1';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!preview && location.hash && location.hash !== '#home') return;
  try {
    if (!preview && sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, 'seen');
  } catch (_) {
    // Storage is optional. CSS still dismisses the intro.
  }

  root.setAttribute('data-va-intro', '');
  function dismiss() {
    root.removeAttribute('data-va-intro');
    document.removeEventListener('click', dismiss, true);
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('pagehide', dismiss);
  }
  function onKey(event) {
    if (event.key === 'Escape' || event.key === 'Tab') dismiss();
  }
  document.addEventListener('click', dismiss, true);
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('pagehide', dismiss);
  // CSS finishes at 4430ms. Keep a fallback for interrupted animations.
  setTimeout(dismiss, 5000);
})();`;

export function ProfileIntroV3() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      <div className={styles.overlay}>
        <div className={styles.figure} aria-hidden="true" />
        <div className={styles.glitch} aria-hidden="true" />
        <div className={styles.lightFlash} aria-hidden="true" />
        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.loading}>
          <div className={styles.signature} aria-hidden="true">
            <div className={styles.name}>
              Vinsen Ambar
              <svg viewBox="0 0 40 40" className={styles.badge}>
                <circle cx="20" cy="20" r="20" fill="var(--lime)" />
                <path d="M11 20l6 6 12-13" pathLength="1" fill="none"
                  stroke="#141414" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className={styles.track} />
            <div className={styles.caption}>Portofolio</div>
          </div>
        </div>
        <button className={styles.skip} type="button" tabIndex={-1}>Skip intro ×</button>
      </div>
    </>
  );
}
