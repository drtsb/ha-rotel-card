import { afterEach, describe, expect, it, vi } from "vitest";
import { elementUpdated, fixture, fixtureCleanup, html } from "@open-wc/testing/pure";
import type { HomeAssistant } from "custom-card-helpers";
import * as fs from "fs";
import * as path from "path";
import { RotelAmplifierCard } from "../src/rotel-amplifier-card";
import { RotelCardEditor } from "../src/rotel-card-editor";

const ENTITY = "media_player.rotel";
const LANG_DIR = path.resolve(__dirname, "../src/localize/languages");

interface StateOptions {
  state?: string;
  volume_level?: number;
  source?: string;
  source_list?: string[];
  is_volume_muted?: boolean;
}

function createHass(options: StateOptions = {}) {
  const attributes: Record<string, unknown> = {
    volume_level: options.volume_level ?? 0.35,
    source: options.source ?? "CD",
    source_list: options.source_list ?? ["CD", "AUX", "TUNER", "PHONO"],
    is_volume_muted: options.is_volume_muted ?? false,
    model: "RA-1572",
    friendly_name: "Rotel Amplifier",
  };

  const callService = vi.fn().mockResolvedValue(undefined);

  const states: Record<string, unknown> = {
    [ENTITY]: {
      entity_id: ENTITY,
      state: options.state ?? "on",
      attributes,
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    },
  };

  const hass = { states, callService } as unknown as HomeAssistant;
  return { hass, callService };
}

function shadow(card: RotelAmplifierCard): ParentNode {
  return card.shadowRoot as unknown as ParentNode;
}

function queryOptional<T extends Element = Element>(card: RotelAmplifierCard, selector: string): T | null {
  return shadow(card).querySelector<T>(selector);
}

async function createCard(
  config: Record<string, unknown> = {},
  options: StateOptions = {},
): Promise<{ card: RotelAmplifierCard; hass: HomeAssistant; callService: ReturnType<typeof vi.fn> }> {
  const { hass, callService } = createHass(options);
  const card = new RotelAmplifierCard() as RotelAmplifierCard;

  card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY, ...config });
  card.hass = hass;

  await fixture(html`${card}`);
  await elementUpdated(card);

  return { card, hass, callService };
}

async function createCardWithDarkMode(
  config: Record<string, unknown> = {},
  darkMode: boolean | undefined,
): Promise<RotelAmplifierCard> {
  const { hass } = createHass({});
  if (darkMode !== undefined) {
    (hass as unknown as { themes: { darkMode: boolean } }).themes = { darkMode };
  }
  const card = new RotelAmplifierCard() as RotelAmplifierCard;
  card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY, ...config });
  card.hass = hass;
  await fixture(html`${card}`);
  await elementUpdated(card);
  return card;
}

async function createEditor(config: Record<string, unknown>) {
  const editor = new RotelCardEditor() as RotelCardEditor;
  editor.setConfig(config as never);
  editor.hass = { entities: {} } as unknown as any;
  await fixture(html`${editor}`);
  await editor.updateComplete;
  return editor;
}

afterEach(() => {
  fixtureCleanup();
  vi.restoreAllMocks();
});

describe("editor default values", () => {
  it("fills default values into the form data for a minimal config", async () => {
    const editor = await createEditor({ type: "custom:rotel-card", entity: ENTITY });
    const form = editor.shadowRoot?.querySelector("ha-form");
    const data = (form as any).data as Record<string, unknown>;

    expect(data.theme).toBe("auto");
    expect(data.volume_control).toBe("knob");
    expect(data.show_settings).toBe(false);
    expect(data.hide_volume).toBe(false);
    // Original entity is preserved.
    expect(data.entity).toBe(ENTITY);
  });

  it("keeps explicitly configured values instead of overriding them with defaults", async () => {
    const editor = await createEditor({
      type: "custom:rotel-card",
      entity: ENTITY,
      theme: "black",
      volume_control: "slider",
      show_settings: true,
      hide_volume: true,
    });
    const form = editor.shadowRoot?.querySelector("ha-form");
    const data = (form as any).data as Record<string, unknown>;

    expect(data.theme).toBe("black");
    expect(data.volume_control).toBe("slider");
    expect(data.show_settings).toBe(true);
    expect(data.hide_volume).toBe(true);
  });

  it("offers 'auto' as the first theme option", async () => {
    const editor = await createEditor({ type: "custom:rotel-card", entity: ENTITY });
    const form = editor.shadowRoot?.querySelector("ha-form");
    const schema = (form as any).schema;
    const themeField = schema.find((s: any) => s.name === "theme");
    const options = themeField.selector.select.options;

    expect(options[0]).toEqual({ value: "auto", label: "Auto (HA theme)" });
  });
});

describe("hide volume control", () => {
  it("renders neither knob nor slider in knob mode when hide_volume is true", async () => {
    const { card } = await createCard({ hide_volume: true });

    expect(queryOptional(card, ".knob")).toBeNull();
    expect(queryOptional(card, 'input[type="range"]')).toBeNull();
  });

  it("renders neither knob nor slider in slider mode when hide_volume is true", async () => {
    const { card } = await createCard({ hide_volume: true, volume_control: "slider" });

    expect(queryOptional(card, ".knob")).toBeNull();
    expect(queryOptional(card, 'input[type="range"]')).toBeNull();
  });

  it("keeps the VFD display visible when hide_volume is true", async () => {
    const { card } = await createCard({ hide_volume: true });

    expect(queryOptional(card, ".vfd-display")).not.toBeNull();
  });

  it("renders the knob when hide_volume is false", async () => {
    const { card } = await createCard({ hide_volume: false });

    expect(queryOptional(card, ".knob")).not.toBeNull();
  });
});

describe("auto theme resolution", () => {
  it("uses 'black' when theme is 'auto' and HA dark mode is on", async () => {
    const card = await createCardWithDarkMode({ theme: "auto" }, true);
    expect(card.getAttribute("data-theme")).toBe("black");
  });

  it("uses 'silver' when theme is 'auto' and HA dark mode is off", async () => {
    const card = await createCardWithDarkMode({ theme: "auto" }, false);
    expect(card.getAttribute("data-theme")).toBe("silver");
  });

  it("uses 'black' when theme is missing and HA dark mode is on", async () => {
    const card = await createCardWithDarkMode({}, true);
    expect(card.getAttribute("data-theme")).toBe("black");
  });

  it("uses 'silver' when theme is missing and HA has no themes info", async () => {
    const card = await createCardWithDarkMode({}, undefined);
    expect(card.getAttribute("data-theme")).toBe("silver");
  });

  it("honours an explicit theme even when dark mode is on", async () => {
    const card = await createCardWithDarkMode({ theme: "champagne" }, true);
    expect(card.getAttribute("data-theme")).toBe("champagne");
  });

  it("_resolveTheme returns the concrete preset directly", async () => {
    const card = await createCardWithDarkMode({ theme: "auto" }, true);
    // @ts-ignore - accessing private method for test
    expect(card._resolveTheme()).toBe("black");
  });
});

describe("theme_auto localization", () => {
  const langFiles = fs.readdirSync(LANG_DIR).filter((f) => f.endsWith(".json"));

  it("every language file defines a non-empty editor.theme_auto", () => {
    for (const file of langFiles) {
      const content = fs.readFileSync(path.join(LANG_DIR, file), "utf-8");
      const json = JSON.parse(content);
      const value = json.editor?.theme_auto;
      expect(typeof value).toBe("string");
      expect(String(value).trim().length).toBeGreaterThan(0);
    }
  });

  it("English and Russian use the expected wording", () => {
    const en = JSON.parse(fs.readFileSync(path.join(LANG_DIR, "en.json"), "utf-8"));
    const ru = JSON.parse(fs.readFileSync(path.join(LANG_DIR, "ru.json"), "utf-8"));
    expect(en.editor.theme_auto).toBe("Auto (HA theme)");
    expect(ru.editor.theme_auto).toBe("Авто (тема HA)");
  });
});