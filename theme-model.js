export const DEFAULT_THEME_NAME = "My Workflowy Theme";

export const SURFACE_ORDER = ["main", "left-bar", "header", "menu", "dialog"];

export const CONTROL_GROUPS = [
  {
    id: "workspace",
    label: "Workspace",
    description: "The page, outline, and everyday editing colors.",
    controls: [
      control("main", "background-primary", "Page background", "#FFFFFF"),
      control("main", "background-secondary", "Soft background", "#F3F4F4"),
      control("main", "background-tertiary", "Hover surface", "#DCE0E2"),
      control("main", "text-primary", "Primary text", "#2A3135"),
      control("main", "text-secondary", "Secondary text & bullets", "#4B5155"),
      control("main", "text-tertiary", "Muted text", "#868C90"),
      control("main", "text-tint", "Accent text", "#49BAF2"),
      control("main", "background-tint", "Accent fill", "#49BAF2"),
      control("main", "border-primary", "Dividers", "#DCE0E2"),
      control("main", "border-tint", "Accent border", "#49BAF2"),
    ],
  },
  {
    id: "sidebar",
    label: "Left sidebar",
    description: "Navigation, spaces, and the current location.",
    controls: [
      control("left-bar", "background-primary", "Sidebar background", "#F3F4F4"),
      control("left-bar", "background-secondary", "Selected location", "#DCE0E2"),
      control("left-bar", "text-primary", "Navigation text", "#2A3135"),
      control("left-bar", "text-secondary", "Secondary navigation", "#4B5155"),
      control("left-bar", "text-tertiary", "Muted navigation", "#868C90"),
      control("left-bar", "border-primary", "Sidebar divider", "#DCE0E2"),
    ],
  },
  {
    id: "header",
    label: "Header",
    description: "Navigation controls and the top edge of the page.",
    controls: [
      control("header", "background-primary", "Header background", "#FFFFFF"),
      control("header", "text-primary", "Header icons", "#868C90"),
      control("header", "text-secondary", "Header text", "#4B5155"),
      control("header", "border-primary", "Header divider", "#ECEEF0"),
    ],
  },
  {
    id: "overlays",
    label: "Menus & dialogs",
    description: "Quick menus, search fields, and modal windows.",
    controls: [
      control("menu", "background-primary", "Menu background", "#FFFFFF"),
      control("menu", "background-secondary", "Menu hover", "#F3F4F4"),
      control("menu", "text-primary", "Menu text", "#4B5155"),
      control("menu", "text-secondary", "Menu secondary text", "#868C90"),
      control("menu", "border-primary", "Menu border", "#DCE0E2"),
      control("dialog", "background-primary", "Dialog background", "#FFFFFF"),
      control("dialog", "background-secondary", "Dialog field", "#F3F4F4"),
      control("dialog", "text-primary", "Dialog text", "#2A3135"),
      control("dialog", "text-secondary", "Dialog secondary text", "#4B5155"),
      control("dialog", "border-primary", "Dialog border", "#DCE0E2"),
    ],
  },
  {
    id: "states",
    label: "States",
    description: "Selection, search, completion, and feedback.",
    controls: [
      control("main", "background-selected", "Selected item", "#C1E1F2"),
      control("main", "background-found", "Search match", "#FFFF99"),
      control("main", "background-success", "Success", "#6ACE9F"),
      control("main", "background-warning", "Warning", "#F8C476"),
      control("main", "background-danger", "Danger", "#F74E5D"),
      control("main", "text-danger", "Danger text", "#F74E5D"),
      control("main", "text-completed", "Completed text", "#97A6BA"),
    ],
  },
];

export const QUICK_COLORS = [
  "#FFFFFF",
  "#F3F4F4",
  "#2A3135",
  "#49BAF2",
  "#6ACE9F",
  "#F8C476",
  "#F74E5D",
  "#7E3AF2",
];

export const ALL_CONTROLS = CONTROL_GROUPS.flatMap((group) => group.controls);

export const DEFAULT_STARTING_THEME_ID = "light";

export const STARTING_THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

// Workflowy's built-in dark.css tokens, resolved through its design.css palette
// and mapped to the same semantic surfaces used by this builder.
const DARK_THEME_DEFAULTS = {
  "main:background-primary": "#2A3135",
  "main:background-secondary": "#353C3F",
  "main:background-tertiary": "#5C6062",
  "main:text-primary": "#FFFFFF",
  "main:text-secondary": "#D9DBDB",
  "main:text-tertiary": "#9EA1A2",
  "main:text-tint": "#3C88AF",
  "main:background-tint": "#3C88AF",
  "main:border-primary": "#5C6062",
  "main:border-tint": "#3C88AF",
  "left-bar:background-primary": "#353C3F",
  "left-bar:background-secondary": "#5C6062",
  "left-bar:text-primary": "#FFFFFF",
  "left-bar:text-secondary": "#D9DBDB",
  "left-bar:text-tertiary": "#9EA1A2",
  "left-bar:border-primary": "#5C6062",
  "header:background-primary": "#2A3135",
  "header:text-primary": "#9EA1A2",
  "header:text-secondary": "#D9DBDB",
  "header:border-primary": "#42484B",
  "menu:background-primary": "#2A3135",
  "menu:background-secondary": "#353C3F",
  "menu:text-primary": "#D9DBDB",
  "menu:text-secondary": "#9EA1A2",
  "menu:border-primary": "#42484B",
  "dialog:background-primary": "#2A3135",
  "dialog:background-secondary": "#353C3F",
  "dialog:text-primary": "#FFFFFF",
  "dialog:text-secondary": "#D9DBDB",
  "dialog:border-primary": "#5C6062",
  "main:background-selected": "#336677",
  "main:background-found": "#006699",
  "main:background-success": "#6ACE9F",
  "main:background-warning": "#F8C476",
  "main:background-danger": "#F74E5D",
  "main:text-danger": "#F74E5D",
  "main:text-completed": "#64748B",
};

export const CONTROL_PREVIEWS = {
  "main:background-primary": { selector: ".wf-main" },
  "main:background-secondary": {
    selector: ".add-item-btn",
    stateClass: "preview-soft-surface",
  },
  "main:background-tertiary": {
    selector: '.outline-item[data-id="project-1-1"] > .item-row',
    stateClass: "preview-hover-surface",
  },
  "main:text-primary": { selector: ".page-title" },
  "main:text-secondary": {
    selector: '.outline-item[data-id="project-1-1"] > .item-row .bullet',
  },
  "main:text-tertiary": { selector: ".add-item-btn" },
  "main:text-tint": { selector: ".tag" },
  "main:background-tint": {
    selector: ".dialog-input-row button",
    open: "dialog",
  },
  "main:border-primary": {
    selector: '.outline-item[data-id="project-1-1"] > .children',
    stateClass: "preview-divider",
  },
  "main:border-tint": {
    selector: '.outline-item[data-id="project-1-2"] > .item-row',
    stateClass: "preview-drop-line",
  },
  "left-bar:background-primary": { selector: ".wf-left-bar" },
  "left-bar:background-secondary": { selector: ".demo-nav-item.is-active" },
  "left-bar:text-primary": {
    selector: ".demo-spaces .demo-nav-item:not(.is-active)",
  },
  "left-bar:text-secondary": {
    selector: '.demo-nav[aria-label="Demo navigation"] .demo-nav-item',
  },
  "left-bar:text-tertiary": { selector: ".demo-nav-heading" },
  "left-bar:border-primary": { selector: ".wf-left-bar" },
  "header:background-primary": { selector: ".wf-header" },
  "header:text-primary": { selector: ".header-btn:not([hidden])" },
  "header:text-secondary": { selector: ".breadcrumb-item:not(.active)" },
  "header:border-primary": { selector: ".wf-header" },
  "menu:background-primary": { selector: ".wf-menu" },
  "menu:background-secondary": {
    selector: ".preview-menu button:not(.danger-menu-item)",
    stateClass: "preview-menu-hover",
  },
  "menu:text-primary": {
    selector: ".preview-menu button:not(.danger-menu-item)",
  },
  "menu:text-secondary": { selector: ".demo-search-field" },
  "menu:border-primary": { selector: ".wf-menu" },
  "dialog:background-primary": { selector: ".wf-dialog" },
  "dialog:background-secondary": { selector: ".dialog-input-row input" },
  "dialog:text-primary": { selector: ".preview-dialog h2" },
  "dialog:text-secondary": { selector: ".preview-dialog p" },
  "dialog:border-primary": { selector: ".wf-dialog" },
  "main:background-selected": {
    selector: '.outline-item[data-id="project-1-1"] > .item-row',
    stateClass: "preview-selected-item",
  },
  "main:background-found": { selector: ".search-match" },
  "main:background-success": { selector: "#demo-toast", toast: "success" },
  "main:background-warning": { selector: "#demo-toast", toast: "warning" },
  "main:background-danger": { selector: "#demo-toast", toast: "danger" },
  "main:text-danger": {
    selector: ".danger-menu-item",
    open: "menu",
  },
  "main:text-completed": {
    selector: ".outline-item.completed .item-content",
  },
};

export function control(surface, variable, label, defaultValue) {
  return {
    id: `${surface}:${variable}`,
    surface,
    variable,
    label,
    defaultValue,
  };
}

export function isStartingThemeId(value) {
  return STARTING_THEMES.some((startingTheme) => startingTheme.id === value);
}

export function normalizeStartingThemeId(value) {
  return isStartingThemeId(value) ? value : DEFAULT_STARTING_THEME_ID;
}

export function getControlDefaultValue(
  themeControl,
  startingThemeId = DEFAULT_STARTING_THEME_ID,
) {
  const normalizedStartingThemeId = normalizeStartingThemeId(startingThemeId);
  if (normalizedStartingThemeId === "dark") {
    return DARK_THEME_DEFAULTS[themeControl.id] ?? themeControl.defaultValue;
  }
  return themeControl.defaultValue;
}

export function createDefaultTheme(
  startingThemeId = DEFAULT_STARTING_THEME_ID,
) {
  const theme = {};

  for (const group of CONTROL_GROUPS) {
    for (const item of group.controls) {
      theme[item.surface] ??= {};
      theme[item.surface][item.variable] = getControlDefaultValue(
        item,
        startingThemeId,
      );
    }
  }

  return theme;
}

export function findControl(controlId) {
  for (const group of CONTROL_GROUPS) {
    const match = group.controls.find((item) => item.id === controlId);
    if (match) return match;
  }
  return null;
}

export function getSelectionState(controlIds, selectedControlIds) {
  const selectedIds = new Set(selectedControlIds);
  const selectedCount = controlIds.filter((controlId) => selectedIds.has(controlId)).length;

  if (selectedCount === 0) return "none";
  if (selectedCount === controlIds.length) return "all";
  return "some";
}

export function toggleSelectionGroup(selectedControlIds, controlIds) {
  const nextSelection = new Set(selectedControlIds);
  const shouldDeselect = getSelectionState(controlIds, nextSelection) === "all";

  for (const controlId of controlIds) {
    if (shouldDeselect) {
      nextSelection.delete(controlId);
    } else {
      nextSelection.add(controlId);
    }
  }

  return nextSelection;
}

export function normalizeHex(value) {
  const trimmed = String(value ?? "").trim();
  const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;

  if (/^#[0-9a-fA-F]{3}$/.test(withHash)) {
    return (
      "#" +
      withHash
        .slice(1)
        .split("")
        .map((character) => character + character)
        .join("")
    ).toUpperCase();
  }

  if (/^#[0-9a-fA-F]{6}$/.test(withHash)) {
    return withHash.toUpperCase();
  }

  return null;
}

export function sanitizeThemeName(value) {
  const sanitized = String(value ?? "")
    .replace(/[^A-Za-z0-9 _-]/g, "")
    .slice(0, 100)
    .trim();

  return sanitized || DEFAULT_THEME_NAME;
}

export function buildThemeOutline(themeName, theme) {
  const lines = [sanitizeThemeName(themeName)];

  for (const surface of SURFACE_ORDER) {
    const variables = theme[surface];
    if (!variables || Object.keys(variables).length === 0) continue;

    lines.push(`\t${surface}`);
    for (const [variable, value] of Object.entries(variables)) {
      const normalized = normalizeHex(value);
      if (!normalized) continue;
      lines.push(`\t\t${variable}`);
      lines.push(`\t\t\t${normalized}`);
    }
  }

  return lines.join("\n");
}

export function encodeSharedTheme(
  themeName,
  theme,
  startingThemeId = DEFAULT_STARTING_THEME_ID,
) {
  const normalizedStartingThemeId = normalizeStartingThemeId(startingThemeId);
  const payload = {
    v: 2,
    n: sanitizeThemeName(themeName),
    t: normalizedStartingThemeId,
    c: ALL_CONTROLS.map((item) => {
      const value = normalizeHex(theme[item.surface]?.[item.variable]);
      return (
        value ?? getControlDefaultValue(item, normalizedStartingThemeId)
      ).slice(1);
    }),
  };

  return btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function decodeSharedTheme(value) {
  if (typeof value !== "string" || value.length === 0 || value.length > 4096) {
    return null;
  }

  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(
      Math.ceil(value.length / 4) * 4,
      "=",
    );
    const payload = JSON.parse(atob(padded));

    if (
      (payload?.v !== 1 && payload?.v !== 2) ||
      typeof payload.n !== "string" ||
      !Array.isArray(payload.c) ||
      payload.c.length !== ALL_CONTROLS.length
    ) {
      return null;
    }

    const startingThemeId =
      payload.v === 1
        ? DEFAULT_STARTING_THEME_ID
        : isStartingThemeId(payload.t)
          ? payload.t
          : null;
    if (!startingThemeId) return null;

    const theme = createDefaultTheme(startingThemeId);
    for (let index = 0; index < ALL_CONTROLS.length; index += 1) {
      const item = ALL_CONTROLS[index];
      const color = normalizeHex(`#${payload.c[index]}`);
      if (!color) return null;
      theme[item.surface][item.variable] = color;
    }

    return {
      name: sanitizeThemeName(payload.n),
      startingThemeId,
      theme,
    };
  } catch {
    return null;
  }
}

export function cloneTheme(theme) {
  return JSON.parse(JSON.stringify(theme));
}
