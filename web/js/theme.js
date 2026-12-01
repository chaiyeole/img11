// Light / dark switch (top right of the home and album pages) and the
// home page Play icon's accent colour.
(() => {
  const THEME_KEY = "img11.theme";
  const ACCENT_KEY = "img11.lastAccent";
  // Bright colours that stand out against both the dark and the light page
  // (each has at least 3:1 contrast on both), plus "ink": white in dark mode
  // and black in light mode. Ink uses the page's text colour, so it swaps by
  // itself when the mode is switched and never vanishes into the background.
  const ACCENTS = [
    "#ff3b30", // red
    "#e8590c", // orange
    "#e11d48", // crimson
    "#ff2d95", // pink
    "#e0218a", // magenta
    "#d946ef", // fuchsia
    "#a855f7", // purple
    "#8b5cf6", // violet
    "#6366f1", // indigo
    "#2f7bff", // blue
    "#0284c7", // sky
    "#0891b2", // cyan
    "#0d9488", // teal
    "#16a34a", // green
    "var(--fg)", // ink: white on dark, black on light
  ];

  const root = document.documentElement;

  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* private mode: the choice just isn't remembered */
    }
  }

  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  // A new accent on every load, never the same as the last one.
  function pickAccent() {
    const last = read(ACCENT_KEY);
    const choices = ACCENTS.filter((c) => c !== last);
    const accent = choices[Math.floor(Math.random() * choices.length)];
    root.style.setProperty("--accent", accent);
    store(ACCENT_KEY, accent);
  }

  // Every switch: the one on the page header, and the one in the photo viewer
  // / slideshow (under the info icon).
  function bindToggle() {
    const buttons = document.querySelectorAll("[data-theme-toggle]");
    const sync = () => {
      const light = root.dataset.theme === "light";
      for (const btn of buttons) {
        btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
        btn.title = light ? "Dark mode" : "Light mode";
      }
    };
    sync();
    for (const btn of buttons) {
      btn.addEventListener("click", () => {
        const next = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = next;
        store(THEME_KEY, next);
        sync();
        // The viewer re-checks its text / icon colours against the new background.
        document.dispatchEvent(new CustomEvent("img11:themechange", { detail: next }));
        (window.dataLayer = window.dataLayer || []).push({ event: "theme_toggle", theme: next });
      });
    }
  }

  pickAccent();
  bindToggle();
})();
