import { onLanguageChange, t } from "./i18n.js";

/**
 * Pure search helpers (unit-tested) + DOM wiring for the command filter.
 */

export function normalizeQuery(value) {
  return String(value ?? "").trim().toLowerCase();
}

/** True when every whitespace-separated term appears in the haystack. */
export function matchesQuery(haystack, query) {
  const q = normalizeQuery(query);
  if (!q) return true;
  const hay = String(haystack ?? "").toLowerCase();
  return q.split(/\s+/).every((term) => hay.includes(term));
}

export function initSearch({ input, clearBtn, noResults, status, cards, stages }) {
  function runSearch() {
    const q = normalizeQuery(input.value);
    if (!q) {
      document.body.classList.remove("searching");
      noResults.classList.remove("show");
      noResults.hidden = true;
      clearBtn.style.display = "none";
      status.textContent = "";
      return;
    }
    clearBtn.style.display = "block";
    document.body.classList.add("searching");
    stages.forEach((stage) => stage.classList.remove("has-match"));
    let matches = 0;
    cards.forEach((card) => {
      const haystack = `${card.dataset.searchAll ?? card.dataset.search ?? ""} ${card.innerText}`;
      const match = matchesQuery(haystack, q);
      card.classList.toggle("match", match);
      if (match) {
        matches += 1;
        card.closest(".stage")?.classList.add("has-match");
      }
    });
    noResults.hidden = matches > 0;
    noResults.classList.toggle("show", matches === 0);
    status.textContent =
      matches > 0 ? t("searchMatches", { n: matches }) : t("searchNoMatches");
  }

  onLanguageChange(() => runSearch());
  input.addEventListener("input", runSearch);
  clearBtn.addEventListener("click", () => {
    input.value = "";
    runSearch();
    input.focus();
  });
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target?.isContentEditable;
    if ((event.key === "/" && !typing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
      event.preventDefault();
      input.focus();
      input.select();
    } else if (event.key === "Escape" && document.activeElement === input && input.value) {
      input.value = "";
      runSearch();
    }
  });
  return runSearch;
}
