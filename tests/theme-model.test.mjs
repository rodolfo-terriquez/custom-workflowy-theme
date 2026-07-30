import test from "node:test";
import assert from "node:assert/strict";

import {
  ALL_CONTROLS,
  CONTROL_PREVIEWS,
  DEFAULT_THEME_NAME,
  DEFAULT_STARTING_THEME_ID,
  buildThemeOutline,
  createDefaultTheme,
  decodeSharedTheme,
  encodeSharedTheme,
  getSelectionState,
  normalizeHex,
  sanitizeThemeName,
  toggleSelectionGroup,
} from "../theme-model.js";

test("every theme control has a concrete preview target", () => {
  const controlIds = ALL_CONTROLS.map((control) => control.id).sort();
  const previewIds = Object.keys(CONTROL_PREVIEWS).sort();

  assert.deepEqual(previewIds, controlIds);
  for (const preview of Object.values(CONTROL_PREVIEWS)) {
    assert.equal(typeof preview.selector, "string");
    assert.ok(preview.selector.length > 0);
  }
});

test("normalizeHex accepts short and long hex values", () => {
  assert.equal(normalizeHex("#abc"), "#AABBCC");
  assert.equal(normalizeHex("49baf2"), "#49BAF2");
  assert.equal(normalizeHex("#49BAF2"), "#49BAF2");
});

test("normalizeHex rejects unsupported values", () => {
  assert.equal(normalizeHex("#12"), null);
  assert.equal(normalizeHex("#abcd"), null);
  assert.equal(normalizeHex("workflowy"), null);
});

test("light and dark starting themes use complete Workflowy palettes", () => {
  const lightTheme = createDefaultTheme("light");
  const darkTheme = createDefaultTheme("dark");

  assert.equal(lightTheme.main["background-primary"], "#FFFFFF");
  assert.equal(lightTheme.main["text-primary"], "#2A3135");
  assert.equal(darkTheme.main["background-primary"], "#2A3135");
  assert.equal(darkTheme.main["background-secondary"], "#353C3F");
  assert.equal(darkTheme.main["text-primary"], "#FFFFFF");
  assert.equal(darkTheme.header["border-primary"], "#42484B");
  assert.equal(darkTheme.main["background-selected"], "#336677");

  for (const control of ALL_CONTROLS) {
    assert.ok(
      normalizeHex(lightTheme[control.surface][control.variable]),
      `missing light value for ${control.id}`,
    );
    assert.ok(
      normalizeHex(darkTheme[control.surface][control.variable]),
      `missing dark value for ${control.id}`,
    );
  }
});

test("multi-selection reports none, partial, and complete group states", () => {
  const controlIds = ["page", "text", "accent"];

  assert.equal(getSelectionState(controlIds, new Set()), "none");
  assert.equal(getSelectionState(controlIds, new Set(["text"])), "some");
  assert.equal(getSelectionState(controlIds, new Set(controlIds)), "all");
});

test("group selection fills a partial group and clears a complete group", () => {
  const controlIds = ["page", "text", "accent"];
  const initialSelection = new Set(["text", "outside"]);
  const selectedGroup = toggleSelectionGroup(initialSelection, controlIds);

  assert.deepEqual([...selectedGroup], ["text", "outside", "page", "accent"]);
  assert.deepEqual(
    [...toggleSelectionGroup(selectedGroup, controlIds)],
    ["outside"],
  );
  assert.deepEqual([...initialSelection], ["text", "outside"]);
});

test("sanitizeThemeName matches Workflowy's custom theme grammar", () => {
  assert.equal(sanitizeThemeName("  Night / Sky!  "), "Night  Sky");
  assert.equal(sanitizeThemeName(""), DEFAULT_THEME_NAME);
  assert.equal(sanitizeThemeName("Blue-Green_2"), "Blue-Green_2");
});

test("buildThemeOutline emits a paste-ready Workflowy hierarchy", () => {
  const theme = createDefaultTheme();
  const outline = buildThemeOutline("Night Sky", theme);

  assert.match(outline, /^Night Sky\n\tmain\n/);
  assert.match(
    outline,
    /\t\tbackground-primary\n\t\t\t#FFFFFF/,
  );
  assert.match(outline, /\n\tleft-bar\n/);
  assert.match(outline, /\n\theader\n/);
  assert.match(outline, /\n\tmenu\n/);
  assert.match(outline, /\n\tdialog\n/);
});

test("shared theme URLs round-trip the name, starting theme, and every color", () => {
  const theme = createDefaultTheme("dark");
  theme.main["background-primary"] = "#112233";
  theme["left-bar"]["text-primary"] = "#AABBCC";

  const encoded = encodeSharedTheme("Night Sky", theme, "dark");
  const decoded = decodeSharedTheme(encoded);

  assert.equal(decoded.name, "Night Sky");
  assert.equal(decoded.startingThemeId, "dark");
  assert.equal(decoded.theme.main["background-primary"], "#112233");
  assert.equal(decoded.theme["left-bar"]["text-primary"], "#AABBCC");
  assert.ok(encoded.length < 1000);
});

test("legacy shared themes continue to use the light starting theme", () => {
  const lightTheme = createDefaultTheme();
  const legacyPayload = {
    v: 1,
    n: "Legacy Theme",
    c: ALL_CONTROLS.map((control) =>
      lightTheme[control.surface][control.variable].slice(1),
    ),
  };
  const decoded = decodeSharedTheme(btoa(JSON.stringify(legacyPayload)));

  assert.equal(decoded.startingThemeId, DEFAULT_STARTING_THEME_ID);
  assert.equal(decoded.theme.main["background-primary"], "#FFFFFF");
});

test("shared theme decoder rejects malformed payloads", () => {
  assert.equal(decodeSharedTheme("not-a-theme"), null);
  assert.equal(decodeSharedTheme("x".repeat(4097)), null);
});
