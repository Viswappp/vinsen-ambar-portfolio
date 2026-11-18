/**
 * Initializes the persisted Bright / Dark preference before React hydrates.
 * The actual toggle uses a native checkbox so it works without hydration.
 * Keep this inline in the document head to avoid a flash of the wrong theme.
 */
export const themeBootstrap = String.raw`(function () {
  if (window.__vaThemeStabilityV41) return;
  window.__vaThemeStabilityV41 = true;

  var KEY = 'vinsen-ambar-theme';
  var INPUT_ID = 'va-theme-control';
  var root = document.documentElement;
  var current = 'light';
  try { current = localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; }
  catch (_) { current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function apply() {
    if (root.getAttribute('data-theme') !== current) root.setAttribute('data-theme', current);
    if (root.style.colorScheme !== current) root.style.colorScheme = current;
  }
  function syncToggle() {
    var box = document.getElementById(INPUT_ID);
    if (box && box.checked !== (current === 'dark')) box.checked = current === 'dark';
  }
  function setTheme(next) {
    current = next === 'dark' ? 'dark' : 'light';
    try { localStorage.setItem(KEY, current); } catch (_) {}
    apply();
    syncToggle();
  }

  // Cancel label's native focus jump. This click is a user-triggered theme change.
  // Capturing the event avoids dependence on React hydration.
  document.addEventListener('click', function (event) {
    var el = event.target;
    if (el && !el.closest && el.parentElement) el = el.parentElement;
    var label = el && el.closest ? el.closest('label[for="va-theme-control"]') : null;
    if (!label) return;
    event.preventDefault();
    setTheme(current === 'dark' ? 'light' : 'dark');
  }, true);

  // Keyboard interaction via the visually-hidden, focusable checkbox.
  document.addEventListener('change', function (event) {
    if (event.target && event.target.id === INPUT_ID) {
      setTheme(event.target.checked ? 'dark' : 'light');
    }
  }, true);

  // Guard against React remounts or other theme bootstraps resetting data-theme.
  new MutationObserver(function () { apply(); }).observe(root, {
    attributes: true, attributeFilter: ['data-theme', 'style']
  });
  apply();

  function afterDOM() {
    syncToggle();
    if (!document.body) return;
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        if (records[i].addedNodes.length || records[i].removedNodes.length) {
          syncToggle();
          return;
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', afterDOM, { once: true });
  } else {
    afterDOM();
  }
  window.addEventListener('pageshow', function () { apply(); syncToggle(); });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { apply(); syncToggle(); }
  });
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) {
      current = event.newValue === 'dark' ? 'dark' : 'light';
      apply(); syncToggle();
    }
  });
})();`;
