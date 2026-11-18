import styles from "./ProfileIntroV3.module.css";

/**
 * SSR-first intro: visual animation is CSS-only, so it starts before React hydration.
 * Inline bootstrap only prevents replay within a tab/session and supports Skip.
 * Preview anytime with ?previewIntro=1 (before #home).
 */
const bootstrap = String.raw`
(function () {
  try {
    var query = new URLSearchParams(window.location.search);
    var preview = query.get('previewIntro') === '1';
    var seen = window.sessionStorage.getItem('va-qa-profile-intro-v3') === 'yes';
    if (seen && !preview) {
      document.documentElement.style.setProperty('--va-intro-display', 'none');
    } else {
      document.documentElement.style.removeProperty('--va-intro-display');
      window.sessionStorage.setItem('va-qa-profile-intro-v3', 'yes');
    }
    if (preview) document.documentElement.style.setProperty('--va-intro-preview', 'block');
  } catch (error) {
    console.warn('[Vinsen Intro] Session check skipped:', error);
  }

  // Not dependent on React hydration or a successful image preload.
  document.addEventListener('click', function (event) {
    var el = event.target;
    var target = el && el.closest ? el.closest('[data-va-skip-intro]') : null;
    if (target) document.documentElement.style.setProperty('--va-intro-display', 'none');
  }, true);

  function findProfilePhoto() {
    var visual = document.querySelector('.about-visual');
    if (!visual) return;
    try {
      var bg = window.getComputedStyle(visual, '::after').backgroundImage;
      if (bg && bg.indexOf('url(') >= 0) {
        document.documentElement.style.setProperty('--va-intro-photo', bg);
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', findProfilePhoto, { once: true });
  } else {
    findProfilePhoto();
  }
})();`;

export function ProfileIntroV3() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      <div className={styles.overlay} aria-label="One-time cinematic introduction" role="presentation">
        <div className={styles.lightFlash} aria-hidden="true" />
        <div className={styles.figure} aria-hidden="true" />
        <div className={styles.glitch} aria-hidden="true" />
        <div className={styles.vignette} aria-hidden="true" />
        <span className={styles.previewMarker}>PREVIEW MODE — VINSEN INTRO V3</span>
        <button type="button" className={styles.skip} data-va-skip-intro>
          Skip intro <span aria-hidden="true">×</span>
        </button>
      </div>
    </>
  );
}
