import { onLanguageChange, t } from "./i18n.js";

const THEME_STORAGE_KEY = "forensics-theme";

export function initTheme(button) {
  const root = document.documentElement;
  const icon = document.getElementById("themeIconMoon");

  function isLight() {
    const current = root.dataset.theme;
    if (current) return current === "light";
    return window.matchMedia?.("(prefers-color-scheme: light)").matches ?? false;
  }
  function sync() {
    const light = isLight();
    if (icon) icon.style.opacity = light ? "0.45" : "1";
    button.setAttribute("aria-pressed", String(light));
    button.setAttribute("aria-label", light ? t("themeToDark") : t("themeToLight"));
  }
  sync();
  onLanguageChange(sync);
  button.addEventListener("click", () => {
    const next = isLight() ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode) — theme still applies */
    }
    sync();
  });
}
