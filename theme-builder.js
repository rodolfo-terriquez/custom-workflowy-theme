import {
  ALL_CONTROLS,
  CONTROL_PREVIEWS,
  CONTROL_GROUPS,
  DEFAULT_STARTING_THEME_ID,
  DEFAULT_THEME_NAME,
  QUICK_COLORS,
  buildThemeOutline,
  cloneTheme,
  createDefaultTheme,
  decodeSharedTheme,
  encodeSharedTheme,
  findControl,
  getControlDefaultValue,
  getSelectionState,
  isStartingThemeId,
  normalizeHex,
  sanitizeThemeName,
  toggleSelectionGroup,
} from "./theme-model.js?v=20260730-2";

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
  startingThemes: [
    ...document.querySelectorAll('input[name="starting-theme"]'),
  ],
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
  installThemeNameSetting: document.getElementById("install-theme-name-setting"),
  closeInstallGuide: document.getElementById("close-install-guide"),
  copyThemeAgain: document.getElementById("copy-theme-again"),
  resetConfirmScrim: document.getElementById("reset-confirm-scrim"),
  cancelResetTheme: document.getElementById("cancel-reset-theme"),
  confirmResetTheme: document.getElementById("confirm-reset-theme"),
};

const sharedThemeParam = new URLSearchParams(window.location.search).get("theme");
const sharedTheme = decodeSharedTheme(sharedThemeParam);
let startingThemeId =
  sharedTheme?.startingThemeId ?? DEFAULT_STARTING_THEME_ID;
const themeDrafts = {
  light: createDefaultTheme("light"),
  dark: createDefaultTheme("dark"),
};
if (sharedTheme) {
  themeDrafts[startingThemeId] = sharedTheme.theme;
}
let theme = themeDrafts[startingThemeId];
let activeControlId = CONTROL_GROUPS[0].controls[0].id;
let toastTimeout;
let shareMode = Boolean(sharedTheme);
let demo;
let resetDialogReturnFocus;
const selectedControlIds = new Set();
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

function syncStartingThemeControl() {
  elements.startingThemes.forEach((input) => {
    input.checked = input.value === startingThemeId;
  });
}

function setStartingTheme(nextStartingThemeId) {
  if (
    !isStartingThemeId(nextStartingThemeId) ||
    nextStartingThemeId === startingThemeId
  ) {
    syncStartingThemeControl();
    return;
  }

  setInstallGuideOpen(false);
  themeDrafts[startingThemeId] = theme;
  startingThemeId = nextStartingThemeId;
  theme = themeDrafts[startingThemeId];
  selectedControlIds.clear();
  applyThemeToPreview();
  syncEditingState();
  syncStartingThemeControl();
  syncShareUrlIfNeeded();
}

function renderControlGroups() {
  elements.groups.innerHTML = CONTROL_GROUPS.map(
    (group) => {
      const groupControlIds = group.controls.map((control) => control.id);
      const groupSelectionState = getSelectionState(groupControlIds, selectedControlIds);
      const groupSelectionAction =
        groupSelectionState === "all" ? "Deselect" : "Select";

      return `
        <section class="control-group" data-group="${group.id}">
          <div class="group-heading">
            <button
              class="selection-toggle group-selection-toggle"
              type="button"
              data-group-id="${group.id}"
              data-selection-state="${groupSelectionState}"
              aria-pressed="${
                groupSelectionState === "some"
                  ? "mixed"
                  : groupSelectionState === "all"
              }"
              aria-label="${groupSelectionAction} all ${group.label} colors"
              title="${groupSelectionAction} all ${group.label} colors"
            ></button>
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
          </div>
          <div
            id="group-${group.id}"
            class="group-controls"
            ${openGroupIds.has(group.id) ? "" : "hidden"}
          >
            ${group.controls
              .map((item) => {
                const isMultiSelected = selectedControlIds.has(item.id);
                const selectionAction = isMultiSelected ? "Deselect" : "Select";

                return `
                  <div
                    class="color-control-row"
                    data-multi-selected="${isMultiSelected}"
                  >
                    <button
                      class="selection-toggle control-selection-toggle"
                      type="button"
                      data-control-id="${item.id}"
                      aria-pressed="${isMultiSelected}"
                      aria-label="${selectionAction} ${item.label} for multi-editing"
                      title="${selectionAction} ${item.label} for multi-editing"
                    ></button>
                    <button
                      class="color-control"
                      type="button"
                      data-control-id="${item.id}"
                      aria-pressed="${
                        selectedControlIds.size === 0 && item.id === activeControlId
                      }"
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
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    },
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

function getSelectedControls() {
  return ALL_CONTROLS.filter((control) => selectedControlIds.has(control.id));
}

function getEditingControls() {
  const selectedControls = getSelectedControls();
  if (selectedControls.length > 0) return selectedControls;

  const activeControl = findControl(activeControlId);
  return activeControl ? [activeControl] : [];
}

function getEditorAnchorControl(editingControls = getEditingControls()) {
  const activeControl = editingControls.find((control) => control.id === activeControlId);
  return activeControl ?? editingControls[0] ?? null;
}

function syncColorEditor() {
  const editingControls = getEditingControls();
  const anchorControl = getEditorAnchorControl(editingControls);
  if (!anchorControl) return;

  activeControlId = anchorControl.id;
  const values = editingControls.map(
    (control) => theme[control.surface][control.variable],
  );
  const anchorValue = theme[anchorControl.surface][anchorControl.variable];
  const hasMixedValues = new Set(values).size > 1;
  const selectionCount = selectedControlIds.size;

  elements.activeLabel.textContent =
    selectionCount > 0
      ? `${selectionCount} color${selectionCount === 1 ? "" : "s"} selected`
      : anchorControl.label;
  elements.colorPicker.value = anchorValue.slice(0, 7);
  elements.colorPicker.setAttribute(
    "aria-label",
    selectionCount > 0
      ? `Choose a color for ${selectionCount} selected color${
          selectionCount === 1 ? "" : "s"
        }`
      : `Choose a color for ${anchorControl.label}`,
  );
  elements.hexValue.value = hasMixedValues ? "" : anchorValue;
  elements.hexValue.placeholder = hasMixedValues ? "Mixed" : "";
  elements.hexValue.removeAttribute("aria-invalid");
  elements.colorWell.style.setProperty("--active-color", anchorValue);
  elements.colorWell.classList.toggle("is-mixed", hasMixedValues);
  elements.resetColor.textContent = selectionCount > 0 ? "Reset selected" : "Reset";
}

function syncPreviewForEditing() {
  if (selectedControlIds.size > 0) {
    clearControlPreview();
    setMenuOpen(false);
    setDialogOpen(false);
    return;
  }

  const activeControl = findControl(activeControlId);
  if (activeControl) revealControlPreview(activeControl);
}

function syncEditingState() {
  renderControlGroups();
  syncColorEditor();
  syncPreviewForEditing();
}

function focusRenderedControl(selector) {
  const control = elements.groups.querySelector(selector);
  if (control instanceof HTMLElement) control.focus({ preventScroll: true });
}

function setActiveControl(controlId, { restoreFocus = false } = {}) {
  const control = findControl(controlId);
  if (!control) return;

  setInstallGuideOpen(false);
  selectedControlIds.clear();
  activeControlId = control.id;
  syncEditingState();
  if (restoreFocus) {
    focusRenderedControl(`.color-control[data-control-id="${control.id}"]`);
  }
}

function toggleControlSelection(controlId) {
  const control = findControl(controlId);
  if (!control) return;

  setInstallGuideOpen(false);
  if (selectedControlIds.has(control.id)) {
    selectedControlIds.delete(control.id);
  } else {
    selectedControlIds.add(control.id);
    activeControlId = control.id;
  }

  if (selectedControlIds.size > 0 && !selectedControlIds.has(activeControlId)) {
    activeControlId = selectedControlIds.values().next().value;
  }

  syncEditingState();
  focusRenderedControl(
    `.control-selection-toggle[data-control-id="${control.id}"]`,
  );
}

function toggleGroupControls(groupId) {
  const group = CONTROL_GROUPS.find((candidate) => candidate.id === groupId);
  if (!group) return;

  setInstallGuideOpen(false);
  const groupControlIds = group.controls.map((control) => control.id);
  const nextSelection = toggleSelectionGroup(selectedControlIds, groupControlIds);
  selectedControlIds.clear();
  nextSelection.forEach((controlId) => selectedControlIds.add(controlId));

  if (selectedControlIds.size > 0 && !selectedControlIds.has(activeControlId)) {
    activeControlId = selectedControlIds.values().next().value;
  }

  syncEditingState();
  focusRenderedControl(`.group-selection-toggle[data-group-id="${group.id}"]`);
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
  const editingControls = getEditingControls();
  if (!normalized || editingControls.length === 0) {
    elements.hexValue.setAttribute("aria-invalid", "true");
    return false;
  }

  elements.hexValue.removeAttribute("aria-invalid");
  editingControls.forEach((control) => {
    theme[control.surface][control.variable] = normalized;
  });
  applyThemeToPreview();
  syncEditingState();
  syncShareUrlIfNeeded();
  return true;
}

function resetActiveColor() {
  const editingControls = getEditingControls();
  if (editingControls.length === 0) return;

  editingControls.forEach((control) => {
    theme[control.surface][control.variable] = getControlDefaultValue(
      control,
      startingThemeId,
    );
  });
  applyThemeToPreview();
  syncEditingState();
  syncShareUrlIfNeeded();
}

function resetTheme() {
  theme = createDefaultTheme(startingThemeId);
  themeDrafts[startingThemeId] = theme;
  elements.themeName.value = DEFAULT_THEME_NAME;
  selectedControlIds.clear();
  applyThemeToPreview();
  syncEditingState();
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
  if (!open) return;

  const safeName = sanitizeThemeName(themeName || elements.themeName.value);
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
  if (openGuide) {
    setInstallGuideOpen(true, safeName);
    return;
  }
  showToast("Theme copied again");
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
    encodeSharedTheme(
      elements.themeName.value,
      cloneTheme(theme),
      startingThemeId,
    ),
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
    const groupSelection = event.target.closest(".group-selection-toggle");
    if (groupSelection) {
      toggleGroupControls(groupSelection.dataset.groupId);
      return;
    }

    const controlSelection = event.target.closest(".control-selection-toggle");
    if (controlSelection) {
      toggleControlSelection(controlSelection.dataset.controlId);
      return;
    }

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
      setActiveControl(control.dataset.controlId, { restoreFocus: true });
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
    syncColorEditor();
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

  elements.startingThemes.forEach((input) => {
    input.addEventListener("change", (event) => {
      if (event.target.checked) setStartingTheme(event.target.value);
    });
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
syncStartingThemeControl();
setActiveControl(activeControlId);
