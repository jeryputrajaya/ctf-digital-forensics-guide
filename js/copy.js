import { t } from "./i18n.js";

/** One delegated listener handles every copy button (no inline handlers). */
export function initCopy() {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const pre = button.closest(".term")?.querySelector("pre");
    if (!pre) return;
    const text = pre.innerText.replace(/^\$\s?/gm, "").trim();
    const original = button.innerHTML;
    const finish = () => {
      button.classList.add("copied");
      button.innerHTML =
        `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg><span>${t("copied")}</span>`;
      setTimeout(() => {
        button.classList.remove("copied");
        button.innerHTML = original;
      }, 1600);
    };
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        /* clipboard unavailable; still show feedback */
      }
      textarea.remove();
    }
    finish();
  });
}
