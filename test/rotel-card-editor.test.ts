import { describe, expect, it, vi } from "vitest";
import { fixture, html, oneEvent } from "@open-wc/testing/pure";
import { RotelCardEditor } from "../src/rotel-card-editor";
import { RotelAmplifierCard } from "../src/rotel-amplifier-card";
import { discoverRelatedEntities } from "../src/related-entities";

interface RotelCardConfig {
  type: string;
  entity: string;
  model?: string;
  show_settings?: boolean;
  hide_volume?: boolean;
  theme?: string;
  volume_control?: string;
  bass_entity?: string;
  treble_entity?: string;
  tone_bypass_entity?: string;
  speaker_a_entity?: string;
  speaker_b_entity?: string;
  settings_entities?: {
    bass?: string;
    treble?: string;
    balance?: string;
    speakers_a?: string;
    speakers_b?: string;
    dimmer?: string;
    tone_bypass?: string;
  };
}

const CONFIG = { type: "custom:rotel-card", entity: "media_player.rotel" };
const INTEGRATION_DOMAIN = "rotel_control";

function createHass(entities: Record<string, any> = {}) {
  return { entities } as unknown as any;
}

async function createEditor(config: Record<string, unknown> = CONFIG, hassEntities: Record<string, any> = {}) {
  const editor = new RotelCardEditor() as RotelCardEditor;
  editor.setConfig(config as never);
  editor.hass = createHass(hassEntities);
  await fixture(html`${editor}`);
  await editor.updateComplete;
  return editor;
}

function getFieldNames(schema: any[]): string[] {
  const names: string[] = [];
  function collect(s: any[]) {
    for (const item of s) {
      if (item.name) names.push(item.name);
      if (item.schema) collect(item.schema);
    }
  }
  collect(schema);
  return names;
}

describe("rotel-card-editor", () => {
  it("is registered as rotel-card-editor", () => {
    expect(customElements.get("rotel-card-editor")).toBe(RotelCardEditor);
  });

  describe("entity selector integration filter", () => {
    it("uses integration filter when rotel_control entities exist", async () => {
      const editor = await createEditor(CONFIG, {
        "media_player.rotel_amp": { entity_id: "media_player.rotel_amp", platform: INTEGRATION_DOMAIN },
      });
      const form = editor.shadowRoot?.querySelector("ha-form");
      const schema = (form as any).schema;
      expect(schema[0]).toMatchObject({
        name: "entity",
        selector: { entity: { domain: "media_player", integration: INTEGRATION_DOMAIN } },
      });
    });

  it("falls back to searching entities when main entity has no platform", async () => {
    const editor = await createEditor(CONFIG, {
      "media_player.rotel": { entity_id: "media_player.rotel" },
      "media_player.rotel2": { entity_id: "media_player.rotel2", platform: INTEGRATION_DOMAIN },
    });
    const form = editor.shadowRoot?.querySelector("ha-form");
    const schema = (form as any).schema;
    expect(schema).toBeTruthy();
  });

  it("returns false when platform undefined in _hasDomainForPlatform", async () => {
    const editor = await createEditor(CONFIG, {});
    const res = (editor as any)._hasDomainForPlatform("number", undefined);
    expect(res).toBe(false);
  });

  it("returns true for known domain in _hasDomainForPlatform", async () => {
    const editor = await createEditor(CONFIG, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN },
      "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN },
    });
    const res = (editor as any)._hasDomainForPlatform("number", INTEGRATION_DOMAIN);
    expect(res).toBe(true);
  });

  it("returns false for unknown domain in _hasDomainForPlatform", async () => {
    const editor = await createEditor(CONFIG, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN },
    });
    const res = (editor as any)._hasDomainForPlatform("foo", INTEGRATION_DOMAIN);
    expect(res).toBe(false);
  });

  it("_hasDomainForPlatform handles entities without entity_id (line 276)", async () => {
    const editor = await createEditor(CONFIG, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN },
      "number.rotel_bass": { platform: INTEGRATION_DOMAIN }, // no entity_id
    });
    const res = (editor as any)._hasDomainForPlatform("number", INTEGRATION_DOMAIN);
    expect(res).toBe(false);
  });

  it("uses switch/select selectors when platform has those domains", async () => {
    const editor = await createEditor(CONFIG, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN },
      "switch.rotel_a": { entity_id: "switch.rotel_a", platform: INTEGRATION_DOMAIN },
      "select.rotel_d": { entity_id: "select.rotel_d", platform: INTEGRATION_DOMAIN },
    });
    // force show_settings
    editor.setConfig({ ...CONFIG, show_settings: true } as any);
    await editor.updateComplete;
    const form = editor.shadowRoot?.querySelector("ha-form");
    const schema = (form as any).schema;
    expect(schema).toBeTruthy();
  });

    it("falls back to domain-only filter when no rotel_control entities exist", async () => {
      const editor = await createEditor(CONFIG, {
        "media_player.other": { entity_id: "media_player.other", platform: "other_integration" },
      });
      const form = editor.shadowRoot?.querySelector("ha-form");
      const schema = (form as any).schema;
      expect(schema[0]).toMatchObject({
        name: "entity",
        selector: { entity: { domain: "media_player" } },
      });
    });

    it("falls back to domain-only filter when rotel_control has no media_player entities", async () => {
      const editor = await createEditor(CONFIG, {
        "switch.rotel_power": { entity_id: "switch.rotel_power", platform: INTEGRATION_DOMAIN },
      });
      const form = editor.shadowRoot?.querySelector("ha-form");
      const schema = (form as any).schema;
      expect(schema[0]).toMatchObject({
        name: "entity",
        selector: { entity: { domain: "media_player" } },
      });
    });

    it("falls back to domain-only filter when hass.entities is empty", async () => {
      const editor = await createEditor(CONFIG, {});
      const form = editor.shadowRoot?.querySelector("ha-form");
      const schema = (form as any).schema;
      expect(schema[0]).toMatchObject({
        name: "entity",
        selector: { entity: { domain: "media_player" } },
      });
    });

    it("falls back to domain-only filter when hass.entities is undefined", async () => {
      const editor = new RotelCardEditor() as RotelCardEditor;
      editor.setConfig(CONFIG as never);
      editor.hass = { entities: undefined } as unknown as any;
      await fixture(html`${editor}`);
      await editor.updateComplete;
      const form = editor.shadowRoot?.querySelector("ha-form");
      const schema = (form as any).schema;
      expect(schema[0]).toMatchObject({
        name: "entity",
        selector: { entity: { domain: "media_player" } },
      });
    });
  });

  it("renders ha-form with media_player entity selector and theme dropdown", async () => {
    const editor = await createEditor();
    const form = editor.shadowRoot?.querySelector("ha-form");
    expect(form).toBeDefined();
    const schema = (form as any).schema;
    // Schema should have: entity, theme, volume_control, show_settings, hide_volume = 5 items when show_settings is false
    expect(schema).toHaveLength(5);
    expect(schema[0]).toMatchObject({ name: "entity", selector: { entity: { domain: "media_player" } } });
    expect(schema[1]).toMatchObject({
      name: "theme",
      selector: {
        select: {
          options: [
            { value: "auto", label: "Auto (HA theme)" },
            { value: "silver", label: "Silver" },
            { value: "black", label: "Black" },
            { value: "champagne", label: "Champagne" },
            { value: "minimal", label: "Minimal" },
          ],
          mode: "dropdown",
        },
      },
    });
    expect(schema[2]).toMatchObject({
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
    expect(schema[3]).toMatchObject({ name: "show_settings", selector: { boolean: {} } });
    expect(schema[4]).toMatchObject({ name: "hide_volume", selector: { boolean: {} } });
  });

  it("shows expandable advanced entities section when show_settings is true", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    const form = editor.shadowRoot?.querySelector("ha-form");
    expect(form).toBeDefined();
    const schema = (form as any).schema;
    // Should have 5 base + 1 expandable section = 6 items
    expect(schema).toHaveLength(6);
    const expandable = schema[5];
    expect(expandable).toMatchObject({
      type: "expandable",
      name: "advanced_entities",
    });
    expect(expandable.title).toBe("Advanced entities");
    expect(expandable.schema).toHaveLength(7);
    expect(expandable.schema[0]).toMatchObject({ name: "settings_entities.bass", selector: { entity: { domain: "number" } } });
    expect(expandable.schema[1]).toMatchObject({ name: "settings_entities.treble", selector: { entity: { domain: "number" } } });
    expect(expandable.schema[2]).toMatchObject({ name: "settings_entities.balance", selector: { entity: { domain: "number" } } });
    expect(expandable.schema[3]).toMatchObject({ name: "settings_entities.speakers_a", selector: { entity: { domain: "switch" } } });
    expect(expandable.schema[4]).toMatchObject({ name: "settings_entities.speakers_b", selector: { entity: { domain: "switch" } } });
    expect(expandable.schema[5]).toMatchObject({ name: "settings_entities.dimmer", selector: { entity: { domain: "select" } } });
    expect(expandable.schema[6]).toMatchObject({ name: "settings_entities.tone_bypass", selector: { entity: { domain: "switch" } } });
  });

  it("has no duplicate field names in schema", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    const form = editor.shadowRoot?.querySelector("ha-form");
    const schema = (form as any).schema;
    const names = getFieldNames(schema);
    const uniqueNames = new Set(names);
    expect(names.length).toBe(uniqueNames.size);
  });

  it("schema structure is valid: leaves have selector, expandables have schema", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    const form = editor.shadowRoot?.querySelector("ha-form");
    const schema = (form as any).schema;

    function validate(node: any, path: string = "") {
      if (node.type === "expandable") {
        expect(node.schema).toBeDefined();
        expect(Array.isArray(node.schema)).toBe(true);
        expect(node.selector).toBeUndefined();
        expect(node.title).toBeDefined();
        node.schema.forEach((child: any, i: number) => validate(child, `${path}.${node.name}[${i}]`));
      } else {
        // Leaf node
        expect(node.selector).toBeDefined();
        expect(node.schema).toBeUndefined();
        expect(node.type).toBeUndefined();
        expect(node.title).toBeUndefined();
      }
    }

    schema.forEach((node: any, i: number) => validate(node, `[${i}]`));
  });

  it("preserves nested settings_entities values when toggling show_settings", async () => {
    // Start with show_settings: true and nested values set
    const editor = await createEditor({
      ...CONFIG,
      show_settings: true,
      settings_entities: { bass: "number.test_bass", treble: "number.test_treble" },
    });
    const form = editor.shadowRoot?.querySelector("ha-form");
    expect(form).toBeDefined();

    // Simulate toggling show_settings to false
    editor.setConfig({ ...CONFIG, show_settings: false, settings_entities: { bass: "number.test_bass", treble: "number.test_treble" } });
    await editor.updateComplete;

    // Toggle back to true
    editor.setConfig({ ...CONFIG, show_settings: true, settings_entities: { bass: "number.test_bass", treble: "number.test_treble" } });
    await editor.updateComplete;

    // Schema should have the expandable section with the same nested paths
    const form2 = editor.shadowRoot?.querySelector("ha-form");
    const schema = (form2 as any).schema;
    const expandable = schema.find((s: any) => s.type === "expandable");
    expect(expandable).toBeDefined();
    expect(expandable.schema).toHaveLength(7);
    // Verify nested paths are preserved
    expect(expandable.schema[0]).toMatchObject({ name: "settings_entities.bass" });
    expect(expandable.schema[1]).toMatchObject({ name: "settings_entities.treble" });
  });

  it("valueChanged deep merges settings_entities and syncs to top-level fields in event", async () => {
    const editor = await createEditor({
      ...CONFIG,
      show_settings: true,
      settings_entities: { bass: "number.old_bass", treble: "number.old_treble" },
    });

    // Capture the config-changed event using oneEvent (must be set up BEFORE valueChanged)
    const promise = oneEvent(editor, "config-changed");

    // Simulate form sending partial settings_entities update (only bass)
    editor.valueChanged({
      detail: { value: { settings_entities: { bass: "number.new_bass" } } },
    } as CustomEvent);

    const { detail } = await promise;
    const newConfig = detail.config as RotelCardConfig;

    // treble should be preserved (deep merge)
    expect(newConfig.settings_entities?.treble).toBe("number.old_treble");
    expect(newConfig.settings_entities?.bass).toBe("number.new_bass");

    // Top-level fields should be synced
    expect(newConfig.bass_entity).toBe("number.new_bass");
    expect(newConfig.treble_entity).toBe("number.old_treble");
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
    editor.hass = createHass();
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
    expect(editor.computeLabel({ name: "advanced_entities" })).toBe("advanced_entities");
  });

  it("computeLabel resolves settings entity labels via the settings_entities branch", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    expect(editor.computeLabel({ name: "settings_entities.bass" })).toBe("Bass entity");
    expect(editor.computeLabel({ name: "settings_entities.tone_bypass" })).toBe("Tone Bypass entity");
    expect(editor.computeLabel({ name: "settings_entities.speakers_a" })).toBe("Speakers A entity");
    expect(editor.computeLabel({ name: "settings_entities.speakers_b" })).toBe("Speakers B entity");
  });

  it("computeLabel resolves expandable section title", async () => {
    const editor = await createEditor({ ...CONFIG, show_settings: true });
    expect(editor.computeLabel({ name: "advanced_entities" })).toBe("Advanced entities");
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
    editor.hass = createHass();
    const result = (editor as any).render();
    expect(result).toBeDefined();
  });

  it("render returns empty template when hass is not set", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    editor.setConfig(CONFIG as never);
    const result = (editor as any).render();
    expect(result).toBeDefined();
  });

  it("setConfig syncs top-level entity fields into settings_entities when not already set", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    editor.setConfig({
      ...CONFIG,
      bass_entity: "number.bass",
      treble_entity: "number.treble",
      tone_bypass_entity: "switch.tone_bypass",
      speaker_a_entity: "switch.spk_a",
      speaker_b_entity: "switch.spk_b",
    } as never);
    const cfg = (editor as any)._config as RotelCardConfig;
    expect(cfg.settings_entities).toMatchObject({
      bass: "number.bass",
      treble: "number.treble",
      tone_bypass: "switch.tone_bypass",
      speakers_a: "switch.spk_a",
      speakers_b: "switch.spk_b",
    });
  });

  it("setConfig does not overwrite an existing settings_entities entry", () => {
    const editor = new RotelCardEditor() as RotelCardEditor;
    editor.setConfig({
      ...CONFIG,
      bass_entity: "number.bass",
      settings_entities: { bass: "number.existing" },
    } as never);
    const cfg = (editor as any)._config as RotelCardConfig;
    expect(cfg.settings_entities?.bass).toBe("number.existing");
  });

  it("valueChanged syncs settings_entities tone_bypass and speakers back to top-level fields", async () => {
    const editor = await createEditor({
      ...CONFIG,
      settings_entities: {
        tone_bypass: "switch.tone_bypass",
        speakers_a: "switch.spk_a",
        speakers_b: "switch.spk_b",
      },
    });
    const promise = oneEvent(editor, "config-changed");
    editor.valueChanged({
      detail: {
        value: {
          settings_entities: {
            tone_bypass: "switch.tone_bypass",
            speakers_a: "switch.spk_a",
            speakers_b: "switch.spk_b",
          },
        },
      },
    } as CustomEvent);
    const { detail } = await promise;
    const newConfig = detail.config as RotelCardConfig;
    expect(newConfig.tone_bypass_entity).toBe("switch.tone_bypass");
    expect(newConfig.speaker_a_entity).toBe("switch.spk_a");
    expect(newConfig.speaker_b_entity).toBe("switch.spk_b");
  });

  it("auto-fills when entity changes to new value", async () => {
    const editor = await createEditor({ ...CONFIG, entity: "media_player.old" }, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
      "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "bass" },
      "number.rotel_treble": { entity_id: "number.rotel_treble", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "treble" },
      "number.rotel_balance": { entity_id: "number.rotel_balance", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "balance" },
      "select.rotel_dimmer": { entity_id: "select.rotel_dimmer", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "dimmer" },
      "switch.rotel_tone_bypass": { entity_id: "switch.rotel_tone_bypass", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "bypass" },
      "switch.rotel_speaker_a": { entity_id: "switch.rotel_speaker_a", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "speaker_a" },
      "switch.rotel_speaker_b": { entity_id: "switch.rotel_speaker_b", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "speaker_b" },
    });
    const promise = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { entity: "media_player.rotel" } } } as CustomEvent);
    const { detail } = await promise;
    const newConfig = detail.config as RotelCardConfig;
    expect(newConfig.bass_entity).toBe("number.rotel_bass");
  });

  it("clearing settings_entities.bass sets top-level bass_entity to undefined", async () => {
    const editor = await createEditor({
      ...CONFIG,
      entity: "media_player.old",
      bass_entity: "number.rotel_bass",
      settings_entities: { bass: "number.rotel_bass" },
    }, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
      "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "bass" },
    });
    editor.valueChanged({ detail: { value: { entity: "media_player.rotel" } } } as CustomEvent);
    await editor.updateComplete;

    const promise = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { settings_entities: { bass: "" } } } } as CustomEvent);
    const { detail } = await promise;
    const newConfig = detail.config as RotelCardConfig;
    expect(newConfig.bass_entity).toBeUndefined();
    expect(newConfig.settings_entities?.bass).toBe("");
  });

  it("does not re-autofill cleared settings_entities.bass on unrelated edit", async () => {
    const editor = await createEditor({
      ...CONFIG,
      entity: "media_player.old",
    }, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
      "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "bass" },
    });
    editor.valueChanged({ detail: { value: { entity: "media_player.rotel" } } } as CustomEvent);
    await editor.updateComplete;

    const clearPromise = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { settings_entities: { bass: "" } } } } as CustomEvent);
    const { detail: clearDetail } = await clearPromise;
    editor.setConfig(clearDetail.config as never);
    await editor.updateComplete;

    const themePromise = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { theme: "silver" } } } as CustomEvent);
    const { detail: themeDetail } = await themePromise;
    editor.setConfig(themeDetail.config as never);
    await editor.updateComplete;

    const form = editor.shadowRoot?.querySelector("ha-form");
    const data = (form as any).data;
    expect(data.settings_entities.bass).toBe("");
  });

  it("preserves settings_entities when top-level field changes (shallow merge fix)", async () => {
    const editor = await createEditor({
      ...CONFIG,
      entity: "media_player.rotel",
      settings_entities: { bass: "number.custom_bass", treble: "number.custom_treble" },
    }, {
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
    });
    await editor.updateComplete;

    const promise = oneEvent(editor, "config-changed");
    // Change theme (top-level) and settings_entities.bass (nested) simultaneously
    // This simulates what ha-form sends when user changes both
    editor.valueChanged({ detail: { value: { theme: "silver", settings_entities: { bass: "number.new_bass" } } } } as CustomEvent);
    const { detail } = await promise;
    const newConfig = detail.config as RotelCardConfig;

    // settings_entities.treble should be preserved
    expect(newConfig.settings_entities?.treble).toBe("number.custom_treble");
    // settings_entities.bass should be updated
    expect(newConfig.settings_entities?.bass).toBe("number.new_bass");
    // top-level bass_entity should be synced from settings_entities
    expect(newConfig.bass_entity).toBe("number.new_bass");
  });

  it("replaces auto-filled settings when entity changes (full ha-form payload)", async () => {
    const editor = await createEditor({ ...CONFIG, entity: "media_player.a", show_settings: true }, {
      "media_player.a": { entity_id: "media_player.a", platform: INTEGRATION_DOMAIN, device_id: "devA" },
      "number.a_bass": { entity_id: "number.a_bass", platform: INTEGRATION_DOMAIN, device_id: "devA", translation_key: "bass" },
      "media_player.b": { entity_id: "media_player.b", platform: INTEGRATION_DOMAIN, device_id: "devB" },
      "number.b_bass": { entity_id: "number.b_bass", platform: INTEGRATION_DOMAIN, device_id: "devB", translation_key: "bass" },
    });
    await editor.updateComplete;

    const form = editor.shadowRoot?.querySelector("ha-form");
    const data = (form as any).data;
    expect(data.settings_entities.bass).toBe("number.a_bass");

    // Real ha-form emits the FULL form data (including stale auto-filled settings)
    const promise = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { ...data, entity: "media_player.b" } } } as CustomEvent);
    const { detail } = await promise;
    const newConfig = detail.config as RotelCardConfig;
    expect(newConfig.settings_entities?.bass).toBe("number.b_bass");
    expect(newConfig.bass_entity).toBe("number.b_bass");
  });

  it("recomputes discovered entities when hass.entities changes", async () => {
    const editor = await createEditor({ ...CONFIG, entity: "media_player.rotel", show_settings: true }, {});
    await editor.updateComplete;
    let form = editor.shadowRoot?.querySelector("ha-form");
    expect((form as any).data.settings_entities.bass).toBeUndefined();

    editor.hass = createHass({
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
      "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "bass" },
    });
    await editor.updateComplete;
    form = editor.shadowRoot?.querySelector("ha-form");
    expect((form as any).data.settings_entities.bass).toBe("number.rotel_bass");
  });

  it("refreshes discovered entities when both config and hass change in the same cycle", async () => {
    const editor = await createEditor({
      ...CONFIG,
      entity: "media_player.rotel",
      theme: "silver",
    }, {});
    await editor.updateComplete;
    let form = editor.shadowRoot?.querySelector("ha-form");
    expect((form as any).data.settings_entities.bass).toBeUndefined();

    // Change both hass (adds related entities) and config (theme) in the same Lit cycle.
    // With the old if/else-if in willUpdate, the hass branch was skipped when _config also changed.
    editor.hass = createHass({
      "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
      "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "bass" },
    });
    editor.setConfig({ ...CONFIG, entity: "media_player.rotel", theme: "black" } as never);
    await editor.updateComplete;
    form = editor.shadowRoot?.querySelector("ha-form");
    expect((form as any).data.settings_entities.bass).toBe("number.rotel_bass");
  });

  it("clears stale auto-discovered values on sequential entity changes", async () => {
    const editor = await createEditor({ ...CONFIG, entity: "media_player.a" }, {
      "media_player.a": { entity_id: "media_player.a", platform: INTEGRATION_DOMAIN, device_id: "devA" },
      "number.a_bass": { entity_id: "number.a_bass", platform: INTEGRATION_DOMAIN, device_id: "devA", translation_key: "bass" },
      "media_player.b": { entity_id: "media_player.b", platform: INTEGRATION_DOMAIN, device_id: "devB" },
      "number.b_bass": { entity_id: "number.b_bass", platform: INTEGRATION_DOMAIN, device_id: "devB", translation_key: "bass" },
      "media_player.c": { entity_id: "media_player.c", platform: INTEGRATION_DOMAIN, device_id: "devC" },
      "number.c_bass": { entity_id: "number.c_bass", platform: INTEGRATION_DOMAIN, device_id: "devC", translation_key: "bass" },
    });
    await editor.updateComplete;

    // A -> B
    const promiseB = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { entity: "media_player.b" } } } as CustomEvent);
    const { detail: detailB } = await promiseB;
    expect(detailB.config.bass_entity).toBe("number.b_bass");
    expect(detailB.config.settings_entities?.bass).toBe("number.b_bass");

    // B -> C without setConfig between. _discoveredEntities must already reflect B,
    // otherwise B's stale auto-filled value survives into C's config.
    const promiseC = oneEvent(editor, "config-changed");
    editor.valueChanged({ detail: { value: { entity: "media_player.c" } } } as CustomEvent);
    const { detail: detailC } = await promiseC;
    expect(detailC.config.bass_entity).toBe("number.c_bass");
    expect(detailC.config.settings_entities?.bass).toBe("number.c_bass");
    expect(detailC.config.settings_entities?.bass).not.toBe("number.b_bass");
  });
});

describe("discoverRelatedEntities", () => {
  it("matches speaker_a_entity via speakers_a keyword in translation_key", () => {
    const hass = {
      entities: {
        "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
        "switch.rotel_speakers_a": { entity_id: "switch.rotel_speakers_a", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "speakers_a" },
        "switch.rotel_speakers_b": { entity_id: "switch.rotel_speakers_b", platform: INTEGRATION_DOMAIN, device_id: "dev1", translation_key: "speakers_b" },
      },
    };
    const result = discoverRelatedEntities(hass, "media_player.rotel");
    expect(result.speaker_a_entity).toBe("switch.rotel_speakers_a");
    expect(result.speaker_b_entity).toBe("switch.rotel_speakers_b");
  });

  it("matches bass_entity via original_name when translation_key is absent", () => {
    const hass = {
      entities: {
        "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
        "number.rotel_bass": { entity_id: "number.rotel_bass", platform: INTEGRATION_DOMAIN, device_id: "dev1", original_name: "Rotel Bass" },
      },
    };
    const result = discoverRelatedEntities(hass, "media_player.rotel");
    expect(result.bass_entity).toBe("number.rotel_bass");
  });

  it("matches speaker_a_entity via original_name containing speakers_a", () => {
    const hass = {
      entities: {
        "media_player.rotel": { entity_id: "media_player.rotel", platform: INTEGRATION_DOMAIN, device_id: "dev1" },
        "switch.rotel_spk": { entity_id: "switch.rotel_spk", platform: INTEGRATION_DOMAIN, device_id: "dev1", original_name: "Rotel speakers_a" },
      },
    };
    const result = discoverRelatedEntities(hass, "media_player.rotel");
    expect(result.speaker_a_entity).toBe("switch.rotel_spk");
  });
});

describe("rotel-amplifier-card getConfigElement", () => {
  it("returns a rotel-card-editor element", () => {
    const el = RotelAmplifierCard.getConfigElement();
    expect(el.tagName.toLowerCase()).toBe("rotel-card-editor");
    expect(el).toBeInstanceOf(RotelCardEditor);
  });
});