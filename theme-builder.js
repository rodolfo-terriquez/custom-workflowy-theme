import {
  CONTROL_PREVIEWS,
  CONTROL_GROUPS,
  DEFAULT_THEME_NAME,
  QUICK_COLORS,
  buildThemeOutline,
  cloneTheme,
  createDefaultTheme,
  decodeSharedTheme,
  encodeSharedTheme,
  findControl,
  normalizeHex,
  sanitizeThemeName,
} from "./theme-model.js";

const demoData = {
  id: "root",
  content: "Home",
  children: [
    {
      id: "today",
      content: "<b>Today</b>",
      children: [
        {
          id: "today-1",
          content: "Review the launch outline <span class=\"tag\">#next</span>",
          children: [],
        },
        {
          id: "today-2",
          content: "Share theme-builder prototype",
          children: [],
        },
      ],
    },
    {
      id: "projects",
      content: "<b>Projects</b>",
      children: [
        {
          id: "project-1",
          content: "Context Collapse",
          children: [
        {
          id: "project-1-1",
          content: "Custom Workflowy theme video <span class=\"tag\">#theme</span>",
          children: [
            {
              id: "project-1-1-1",
              content: "Check the color contrast",
              children: [],
            },
          ],
        },
        {
          id: "project-1-2",
          content: "Find <mark class=\"search-match\">thumbnail ideas</mark>",
          children: [],
        },
        {
          id: "project-1-3",
          content: "Publish the preview",
          completed: true,
          children: [],
        },
          ],
        },
        {
          id: "project-2",
          content: "Workflowy launch",
          children: [
            {
              id: "project-2-1",
              content: "Polish the announcement",
              children: [],
            },
          ],
        },
      ],
    },
    {
      id: "reference",
      content: "<b>Reference</b>",
      children: [
        {
          id: "reference-1",
          content: "Color inspiration",
          children: [],
        },
        {
          id: "reference-2",
          content: "Design notes",
          completed: true,
          children: [],
        },
      ],
    },
  ],
};

const elements = {
  root: document.getElementById("workflowy-demo"),
  groups: document.getElementById("control-groups"),
  colorPicker: document.getElementById("color-picker"),
  colorWell: document.querySelector(".color-well span"),
  hexValue: document.getElementById("hex-value"),
  activeLabel: document.getElementById("active-color-label"),
  quickColors: document.getElementById("quick-colors"),
  themeName: document.getElementById("theme-name"),
  resetColor: document.getElementById("reset-color"),
  resetTheme: document.getElementById("reset-theme"),
  copyTheme: document.getElementById("copy-theme"),
  shareTheme: document.getElementById("share-theme"),
  copyToast: document.getElementById("copy-toast"),
  previewMenu: document.getElementById("preview-menu"),
  dialogScrim: document.getElementById("dialog-scrim"),
  dialogClose: document.getElementById("dialog-close"),
  demoToast: document.getElementById("demo-toast"),
  installGuide: document.getElementById("install-guide"),
  installGuideTitle: document.getElementById("install-guide-title"),
  installThemeName: document.getElementById("install-theme-name"),
  installThemeNameSetting: document.getElementById("install-theme-name-setting"),
  previewCaption: document.querySelector(".preview-caption"),
  closeInstallGuide: document.getElementById("close-install-guide"),
  copyThemeAgain: document.getElementById("copy-theme-again"),
  resetConfirmScrim: document.getElementById("reset-confirm-scrim"),
  cancelResetTheme: document.getElementById("cancel-reset-theme"),
  confirmResetTheme: document.getElementById("confirm-reset-theme"),
};

const sharedThemeParam = new URLSearchParams(window.location.search).get("theme");
const sharedTheme = decodeSharedTheme(sharedThemeParam);
let theme = sharedTheme?.theme ?? createDefaultTheme();
let activeControlId = CONTROL_GROUPS[0].controls[0].id;
let toastTimeout;
let shareMode = Boolean(sharedTheme);
let demo;
let resetDialogReturnFocus;
const openGroupIds = new Set(["workspace", "sidebar"]);
const previewStateClasses = [
  "preview-soft-surface",
  "preview-hover-surface",
  "preview-divider",
  "preview-drop-line",
  "preview-menu-hover",
  "preview-selected-item",
];

if (sharedTheme) {
  elements.themeName.value = sharedTheme.name;
}

function renderControlGroups() {
  elements.groups.innerHTML = CONTROL_GROUPS.map(
    (group) => `
      <section class="control-group" data-group="${group.id}">
        <button
          class="group-toggle"
          type="button"
          aria-expanded="${openGroupIds.has(group.id) ? "true" : "false"}"
          aria-controls="group-${group.id}"
        >
          <span>
            <strong>${group.label}</strong>
            <small>${group.description}</small>
          </span>
          <span class="group-chevron" aria-hidden="true">⌄</span>
        </button>
        <div
          id="group-${group.id}"
          class="group-controls"
          ${openGroupIds.has(group.id) ? "" : "hidden"}
        >
          ${group.controls
            .map(
              (item) => `
                <button
                  class="color-control"
                  type="button"
                  data-control-id="${item.id}"
                  aria-pressed="${item.id === activeControlId ? "true" : "false"}"
                >
                  <span
                    class="control-swatch"
                    style="--swatch:${theme[item.surface][item.variable]}"
                    aria-hidden="true"
                  ></span>
                  <span class="control-copy">
                    <strong>${item.label}</strong>
                    <small>${item.surface} · ${item.variable}</small>
                  </span>
                  <code>${theme[item.surface][item.variable]}</code>
                </button>
              `,
            )
            .join("")}
        </div>
      </section>
    `,
  ).join("");
}

function renderQuickColors() {
  elements.quickColors.innerHTML = QUICK_COLORS.map(
    (color) => `
      <button
        type="button"
        class="quick-color"
        style="--quick-color:${color}"
        data-color="${color}"
        aria-label="Use ${color}"
        title="${color}"
      ></button>
    `,
  ).join("");
}

function applyThemeToPreview() {
  for (const [surface, variables] of Object.entries(theme)) {
    const target =
      surface === "main"
        ? elements.root
        : elements.root.querySelector(`[data-surface="${surface}"]`);

    if (!target) continue;

    for (const [variable, color] of Object.entries(variables)) {
      target.style.setProperty(`--wf-${variable}`, color);
    }
  }
}

function setActiveControl(controlId) {
  const control = findControl(controlId);
  if (!control) return;

  setInstallGuideOpen(false);
  activeControlId = control.id;
  const value = theme[control.surface][control.variable];

  elements.activeLabel.textContent = control.label;
  elements.colorPicker.value = value.slice(0, 7);
  elements.hexValue.value = value;
  elements.colorWell.style.setProperty("--active-color", value);

  document.querySelectorAll(".color-control").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.dataset.controlId === control.id ? "true" : "false",
    );
  });

  revealControlPreview(control);
}

function clearControlPreview() {
  elements.root.querySelectorAll("[data-theme-preview-target]").forEach((node) => {
    node.removeAttribute("data-theme-preview-target");
    node.classList.remove("theme-preview-target", "surface-focus", ...previewStateClasses);
  });

  elements.root.removeAttribute("data-active-preview-control");
  elements.demoToast.classList.remove(
    "show",
    "hide",
    "preview-toast-success",
    "preview-toast-warning",
    "preview-toast-danger",
  );
}

function revealControlPreview(control) {
  clearControlPreview();
  const preview = CONTROL_PREVIEWS[control.id];
  if (!preview) return;

  const openMenu = control.surface === "menu" || preview.open === "menu";
  const openDialog = control.surface === "dialog" || preview.open === "dialog";
  setMenuOpen(openMenu);
  setDialogOpen(openDialog);

  if (preview.toast) {
    const toastLabels = {
      success: "Theme saved",
      warning: "Review this color",
      danger: "Theme could not be applied",
    };
    elements.demoToast.textContent = toastLabels[preview.toast];
    elements.demoToast.classList.add(
      "show",
      `preview-toast-${preview.toast}`,
    );
  }

  const target = elements.root.querySelector(preview.selector);
  if (!target) return;

  target.dataset.themePreviewTarget = control.id;
  target.classList.add("theme-preview-target", "surface-focus");
  if (preview.stateClass) target.classList.add(preview.stateClass);
  elements.root.dataset.activePreviewControl = control.id;

  window.setTimeout(() => target.classList.remove("surface-focus"), 900);
}

function updateActiveColor(value) {
  const normalized = normalizeHex(value);
  const control = findControl(activeControlId);
  if (!normalized || !control) {
    elements.hexValue.setAttribute("aria-invalid", "true");
    return false;
  }

  elements.hexValue.removeAttribute("aria-invalid");
  theme[control.surface][control.variable] = normalized;
  applyThemeToPreview();
  renderControlGroups();
  setActiveControl(control.id);
  syncShareUrlIfNeeded();
  return true;
}

function resetActiveColor() {
  const control = findControl(activeControlId);
  if (!control) return;
  updateActiveColor(control.defaultValue);
}

function resetTheme() {
  theme = createDefaultTheme();
  elements.themeName.value = DEFAULT_THEME_NAME;
  renderControlGroups();
  applyThemeToPreview();
  setActiveControl(activeControlId);
  syncShareUrlIfNeeded();
}

function setMenuOpen(open) {
  elements.previewMenu.hidden = !open;
}

function setDialogOpen(open) {
  elements.dialogScrim.hidden = !open;
}

function setInstallGuideOpen(open, themeName = "") {
  elements.installGuide.hidden = !open;
  elements.previewCaption.hidden = open;
  if (!open) return;

  const safeName = sanitizeThemeName(themeName || elements.themeName.value);
  elements.installThemeName.textContent = safeName;
  elements.installThemeNameSetting.textContent = safeName;
  window.requestAnimationFrame(() => elements.installGuideTitle.focus());
}

function setResetConfirmOpen(open) {
  elements.resetConfirmScrim.hidden = !open;

  if (open) {
    resetDialogReturnFocus = document.activeElement;
    window.requestAnimationFrame(() => elements.cancelResetTheme.focus());
    return;
  }

  if (resetDialogReturnFocus instanceof HTMLElement) {
    resetDialogReturnFocus.focus();
  }
  resetDialogReturnFocus = null;
}

async function copyTheme({ openGuide = true } = {}) {
  const safeName = sanitizeThemeName(elements.themeName.value);
  elements.themeName.value = safeName;
  const outline = buildThemeOutline(safeName, cloneTheme(theme));

  await copyText(outline);
  if (openGuide) setInstallGuideOpen(true, safeName);
  showToast(openGuide ? "Theme copied — follow the installation steps" : "Theme copied again");
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const fallback = document.createElement("textarea");
    fallback.value = value;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.appendChild(fallback);
    fallback.select();
    document.execCommand("copy");
    fallback.remove();
  }
}

function showToast(message) {
  elements.copyToast.textContent = message;
  elements.copyToast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    elements.copyToast.classList.remove("is-visible");
  }, 2600);
}

function buildShareUrl() {
  const url = new URL(window.location.href);
  url.hash = "";
  url.search = "";
  url.searchParams.set(
    "theme",
    encodeSharedTheme(elements.themeName.value, cloneTheme(theme)),
  );
  return url;
}

function syncShareUrlIfNeeded() {
  if (!shareMode) return;
  const url = buildShareUrl();
  window.history.replaceState(null, "", url);
}

async function shareTheme() {
  shareMode = true;
  const url = buildShareUrl();
  window.history.replaceState(null, "", url);
  await copyText(url.toString());
  showToast("Share link copied — anyone can open this theme");
}

function bindEvents() {
  elements.groups.addEventListener("click", (event) => {
    const toggle = event.target.closest(".group-toggle");
    if (toggle) {
      const controls = document.getElementById(toggle.getAttribute("aria-controls"));
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      controls.hidden = expanded;
      const groupId = toggle.closest(".control-group").dataset.group;
      if (expanded) {
        openGroupIds.delete(groupId);
      } else {
        openGroupIds.add(groupId);
      }
      return;
    }

    const control = event.target.closest(".color-control");
    if (control) {
      setActiveControl(control.dataset.controlId);
    }
  });

  elements.colorPicker.addEventListener("input", (event) => {
    updateActiveColor(event.target.value);
  });

  elements.hexValue.addEventListener("input", (event) => {
    if (normalizeHex(event.target.value)) {
      updateActiveColor(event.target.value);
    }
  });

  elements.hexValue.addEventListener("blur", () => {
    const control = findControl(activeControlId);
    if (control) setActiveControl(control.id);
  });

  elements.quickColors.addEventListener("click", (event) => {
    const quickColor = event.target.closest(".quick-color");
    if (quickColor) updateActiveColor(quickColor.dataset.color);
  });

  elements.themeName.addEventListener("input", (event) => {
    const clean = event.target.value.replace(/[^A-Za-z0-9 _-]/g, "").slice(0, 100);
    if (clean !== event.target.value) event.target.value = clean;
    syncShareUrlIfNeeded();
  });

  elements.resetColor.addEventListener("click", resetActiveColor);
  elements.resetTheme.addEventListener("click", () => setResetConfirmOpen(true));
  elements.copyTheme.addEventListener("click", copyTheme);
  elements.copyThemeAgain.addEventListener("click", () => copyTheme({ openGuide: false }));
  elements.closeInstallGuide.addEventListener("click", () => setInstallGuideOpen(false));
  elements.shareTheme.addEventListener("click", shareTheme);

  elements.cancelResetTheme.addEventListener("click", () => setResetConfirmOpen(false));
  elements.confirmResetTheme.addEventListener("click", () => {
    resetTheme();
    setResetConfirmOpen(false);
    showToast("Theme reset to its defaults");
  });
  elements.resetConfirmScrim.addEventListener("click", (event) => {
    if (event.target === elements.resetConfirmScrim) setResetConfirmOpen(false);
  });

  elements.dialogClose.addEventListener("click", () => setDialogOpen(false));
  elements.dialogScrim.addEventListener("click", (event) => {
    if (event.target === elements.dialogScrim) setDialogOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!elements.resetConfirmScrim.hidden) {
        setResetConfirmOpen(false);
        return;
      }
      if (!elements.installGuide.hidden) {
        setInstallGuideOpen(false);
        return;
      }
      setMenuOpen(false);
      setDialogOpen(false);
    }
  });
}

function initDemo() {
  demo = new WorkflowyDemo({
    data: cloneTheme(demoData),
    collapsed: ["project-2"],
  });
  demo.init();
  const initialZoom = demo.findItem("project-1");
  if (initialZoom) demo.zoomTo(initialZoom);
}

renderControlGroups();
renderQuickColors();
applyThemeToPreview();
bindEvents();
initDemo();
setActiveControl(activeControlId);
