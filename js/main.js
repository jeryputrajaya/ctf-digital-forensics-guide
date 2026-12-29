import { initI18n } from "./i18n.js";
import { initChecklist } from "./checklist.js";
import { initCopy } from "./copy.js";
import { initFiletypePills, initNavigation } from "./navigation.js";
import { initSearch } from "./search.js";
import { initTheme } from "./theme.js";

const stages = [...document.querySelectorAll(".stage")];

initTheme(document.getElementById("themeToggle"));
initNavigation({
  sidebar: document.getElementById("sidebarNav"),
  tabstrip: document.getElementById("tabstrip"),
  menuBtn: document.getElementById("menuBtn"),
  stages,
});
initCopy();
initSearch({
  input: document.getElementById("searchInput"),
  clearBtn: document.getElementById("clearSearch"),
  noResults: document.getElementById("noResults"),
  status: document.getElementById("searchStatus"),
  cards: [...document.querySelectorAll(".card")],
  stages,
});
initChecklist();
initI18n();
initFiletypePills();
