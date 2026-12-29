import { onLanguageChange, t } from "./i18n.js";

const NAV_META = [
  ["stage1", "01", "navStage1"],
  ["stage2", "02", "navStage2"],
  ["stage3", "03", "navStage3"],
  ["stage4", "04", "navStage4"],
  ["stage5", "05", "navStage5"],
  ["stage6", "06", "navStage6"],
  ["filetypes", "FT", "navFiletypes"],
  ["methodology", "WF", "navMethodology"],
];

export function initNavigation({ sidebar, tabstrip, menuBtn, stages }) {
  for (const container of [sidebar, tabstrip]) {
    for (const [id, num, label] of NAV_META) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "nav-link";
      button.dataset.target = id;
      const numSpan = document.createElement("span");
      numSpan.className = "nav-num";
      numSpan.textContent = num;
      const txtSpan = document.createElement("span");
      txtSpan.className = "nav-txt";
      txtSpan.dataset.navLabel = label;
      txtSpan.textContent = t(label);
      button.append(numSpan, txtSpan);
      button.addEventListener("click", () => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        tabstrip.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
      container.appendChild(button);
    }
  }
  const foot = document.createElement("p");
  foot.className = "sidebar-foot";
foot.textContent = t("sidebarFoot");
  sidebar.appendChild(foot);

  menuBtn.addEventListener("click", () => {
    const open = tabstrip.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  onLanguageChange(() => {
    document.querySelectorAll("[data-nav-label]").forEach((el) => {
      el.textContent = t(el.dataset.navLabel);
    });
    foot.textContent = t("sidebarFoot");
  });
  const links = [...document.querySelectorAll(".nav-link")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          links.forEach((link) =>
            link.classList.toggle("active", link.dataset.target === entry.target.id),
          );
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    stages.forEach((stage) => observer.observe(stage));
  }
}

export function initFiletypePills() {
  const pills = [...document.querySelectorAll("#filetypePills .filetype-pill")];
  const panels = [...document.querySelectorAll("#filetypePanels .filetype-panel")];
  for (const pill of pills) {
    pill.addEventListener("click", () => {
      const id = pill.dataset.filetypePill;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("active", active);
        p.setAttribute("aria-pressed", String(active));
      });
      panels.forEach((panel) =>
        panel.classList.toggle("active", panel.dataset.filetypePanel === id),
      );
    });
  }
}
