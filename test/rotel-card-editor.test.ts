import { describe, expect, it, vi } from "vitest";
import { fixture, html, oneEvent } from "@open-wc/testing/pure";
import { RotelCardEditor } from "../src/rotel-card-editor";
import { RotelAmplifierCard } from "../src/rotel-amplifier-card";

const CONFIG = { type: "custom:rotel-card", entity: "media_player.rotel" };

const hass = {} as unknown as any;

async function createEditor(config: Record<string, unknown> = CONFIG) {
  const editor = new RotelCardEditor() as RotelCardEditor;
  editor.setConfig(config as never);
  editor.hass = hass;
  await fixture(html`${editor}`);
  await editor.updateComplete;
  return editor;
}

describe("rotel-card-editor", () => {
  it("is registered as rotel-card-editor", () => {
    expect(customElements.get("rotel-card-editor")).toBe(RotelCardEditor);
  });

  it("renders ha-form with media_player entity selector and theme dropdown", async () => {
    const editor = await createEditor();
    const form = editor.shadowRoot?.querySelector("ha-form");
    expect(form).toBeDefined();
    const schema = (form as any).schema;
    // Schema should have: entity, model, theme, volume_control, show_settings, hide_volume,
    // bass_entity, treble_entity, tone_bypass_entity, speaker_a_entity, speaker_b_entity = 11 items when show_settings is false
    expect(schema).toHaveLength(11);
    expect(schema[0]).toMatchObject({ name: "entity", selector: { entity: { domain: "media_player" } } });
    expect(schema[1]).toMatchObject({ name: "model", selector: { text: {} } });
    expect(schema[2]).toMatchObject({
      name: "theme",
      selector: {
        select: {
          options: [
            { value: "silver", label: "Silver" },
            { value: "black", label: "Black" },
            { value: "champagne", label: "Champagne" },
            { value: "minimal", label: "Minimal" },
          ],
          mode: "dropdown",
        },
      },
    });
    expect(schema[3]).toMatchObject({
      name: "volume_control",
      selector: {
        select: {
          options: [
            { value: "knob", label: "Rotary knob" },
            { value: "slider", label: "Slider" },
          ],
          mode: "dropdown",
        },
      },
    });
    expect(schema[4]).toMatchObject({ name: "show_settings", selector: { boolean: {} } });
    expect(schema[5]).toMatchObject({ name: "hide_volume", selector: { boolean: {} } });
    expect(schema[6]).toMatchObject({ name: "bass_entity", selector: { entity: { domain: "number" } } });
    expect(schema[7]).toMatchObject({ name: "treble_entity", selector: { entity: { domain: "number" } } });
    expect(schema[8]).toMatchObject({ name: "tone_bypass_entity", selector: { entity: { domain: "switch" } } });
    expect(schema[9]).toMatchObject({ name: "speaker_a_entity", selector: { entity: { domain: "switch" } } });
    expect(schema[10]).toMatchObject({ name: "speaker_b_entity", selector: { entity: { domain: "switch" } } });
  });

  it("shows settings entities when show_settings is true", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    const form = editor.shadowRoot?.querySelector("ha-form");
    expect(form).toBeDefined();
    const schema = (form as any).schema;
    // Should have 11 base + 7 settings entities = 18 items
    expect(schema).toHaveLength(18);
    expect(schema[11]).toMatchObject({ name: "settings_entities.bass", selector: { entity: { domain: "number" } } });
    expect(schema[12]).toMatchObject({ name: "settings_entities.treble", selector: { entity: { domain: "number" } } });
    expect(schema[13]).toMatchObject({ name: "settings_entities.balance", selector: { entity: { domain: "number" } } });
    expect(schema[14]).toMatchObject({ name: "settings_entities.speakers_a", selector: { entity: { domain: "switch" } } });
    expect(schema[15]).toMatchObject({ name: "settings_entities.speakers_b", selector: { entity: { domain: "switch" } } });
    expect(schema[16]).toMatchObject({ name: "settings_entities.dimmer", selector: { entity: { domain: "select" } } });
    expect(schema[17]).toMatchObject({ name: "settings_entities.tone_bypass", selector: { entity: { domain: "switch" } } });
  });

  it("dispatches config-changed with merged values on value-changed", async () => {
    const editor = await createEditor();
    const promise = oneEvent(editor, "config-changed");
    editor.valueChanged({
      detail: { value: { model: "RA-1572", hide_volume: true } },
    } as CustomEvent);
    const { detail } = await promise;
    expect(detail.config).toMatchObject({
      entity: "media_player.rotel",
      model: "RA-1572",
      hide_volume: true,
    });
  });

  it("does not dispatch config-changed when config is not set", async () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    editor.hass = hass;
    const spy = vi.fn();
    editor.addEventListener("config-changed", spy);
    editor.valueChanged({ detail: { value: { model: "X" } } } as CustomEvent);
    expect(spy).not.toHaveBeenCalled();
  });

  it("does not dispatch config-changed when the changed value is falsy", async () => {
    const editor = await createEditor();
    const spy = vi.fn();
    editor.addEventListener("config-changed", spy);
    editor.valueChanged({ detail: { value: undefined } } as CustomEvent);
    editor.valueChanged({ detail: {} } as CustomEvent);
    editor.valueChanged({ detail: { value: null } } as CustomEvent);
    expect(spy).not.toHaveBeenCalled();
  });

  it("computeLabel falls back to the schema name when hass is not set", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    expect(editor.computeLabel({ name: "entity" })).toBe("entity");
    expect(editor.computeLabel({ name: "model" })).toBe("model");
  });

  it("computeLabel resolves settings entity labels via the settings_entities branch", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    expect(editor.computeLabel({ name: "settings_entities.bass" })).toBe("Bass entity");
    expect(editor.computeLabel({ name: "settings_entities.tone_bypass" })).toBe("Tone Bypass entity");
  });

  it("computeHelper returns undefined when hass is not set", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    expect(editor.computeHelper({ name: "entity" })).toBeUndefined();
  });

  it("computeHelper returns undefined when the helper key is missing in every language", async () => {
    const editor = await createEditor(CONFIG);
    expect(editor.computeHelper({ name: "theme" })).toBeUndefined();
  });

  it("computeHelper returns the translation when a helper key exists", async () => {
    const editor = await createEditor(CONFIG);
    expect(editor.computeHelper({ name: "model" })).toBe("Model of the amplifier");
  });

  it("render returns empty template when config is not set", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    editor.hass = hass;
    const result = (editor as any).render();
    expect(result).toBeDefined();
  });

  it("render returns empty template when hass is not set", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    editor.setConfig(CONFIG as never);
    const result = (editor as any).render();
    expect(result).toBeDefined();
  });
});

describe("rotel-amplifier-card getConfigElement", () => {
  it("returns a rotel-card-editor element", () => {
    const el = RotelAmplifierCard.getConfigElement();
    expect(el.tagName.toLowerCase()).toBe("rotel-card-editor");
    expect(el).toBeInstanceOf(RotelCardEditor);
  });
});
