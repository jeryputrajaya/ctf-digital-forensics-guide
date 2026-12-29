const CHECKLIST_STORAGE_KEY = "forensics-checklist-v1";

function loadChecks() {
  try {
    return JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

/** Methodology checklist persisted in localStorage, synced with real checkboxes. */
export function initChecklist() {
  const steps = [...document.querySelectorAll(".step-item")];
  const checks = loadChecks();
  steps.forEach((step, index) => {
    const badge = document.createElement("span");
    badge.className = "step-check";
    badge.setAttribute("aria-hidden", "true");
    step.insertBefore(badge, step.querySelector("div"));
    const checkbox = step.querySelector('input[type="checkbox"]');
    const key = `s${index}`;
    const sync = () => {
      const checked = Boolean(checks[key]);
      step.classList.toggle("checked", checked);
      badge.textContent = checked ? "✓" : String(index + 1);
      if (checkbox) checkbox.checked = checked;
    };
    sync();
    checkbox?.addEventListener("change", () => {
      checks[key] = checkbox.checked;
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checks));
      } catch {
        /* storage unavailable */
      }
      sync();
    });
  });
}
