import { describe, expect, it } from "vitest";
import * as fs from "fs";
import * as path from "path";

const LANG_DIR = path.resolve(__dirname, "../src/localize/languages");

function loadLanguage(file: string): Record<string, unknown> {
  const content = fs.readFileSync(path.join(LANG_DIR, file), "utf-8");
  return JSON.parse(content);
}

function getEditorKeys(lang: Record<string, unknown>): Set<string> {
  const editor = lang.editor as Record<string, unknown> | undefined;
  if (!editor) return new Set();
  return new Set(Object.keys(editor));
}

describe("localization key parity", () => {
  const langFiles = fs.readdirSync(LANG_DIR).filter((f) => f.endsWith(".json"));

  it("all languages have the same editor keys", () => {
    const keySets = langFiles.map((f) => getEditorKeys(loadLanguage(f)));
    const reference = keySets[0];

    for (let i = 1; i < keySets.length; i++) {
      const current = keySets[i];
      const missing = [...reference].filter((k) => !current.has(k));
      const extra = [...current].filter((k) => !reference.has(k));

      expect(missing).toEqual([]);
      expect(extra).toEqual([]);
    }
  });

  it("en.json is the reference and has all expected keys", () => {
    const en = loadLanguage("en.json");
    const editorKeys = getEditorKeys(en);

    const expectedKeys = [
      "entity",
      "model",
      "model_helper",
      "theme",
      "volume_control",
      "volume_control_knob",
      "volume_control_slider",
      "show_settings",
      "hide_volume",
      "theme_auto",
      "theme_silver",
      "theme_black",
      "theme_champagne",
      "theme_minimal",
      "settings_entities",
      "bass_entity",
      "treble_entity",
      "balance_entity",
      "speakers_a_entity",
      "speakers_b_entity",
      "dimmer_entity",
      "tone_bypass_entity",
      "advanced_entities",
    ];

    expectedKeys.forEach((key) => {
      expect(editorKeys.has(key)).toBe(true);
    });
  });
});