import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { fireEvent } from "custom-card-helpers";
import { localize } from "./localize/localize";

const INTEGRATION_DOMAIN = "rotel_control";

type ThemePreset = "silver" | "black" | "champagne" | "minimal";
type VolumeControl = "slider" | "knob";

interface RotelCardConfig {
  type: string;
  entity: string;
  model?: string;
  show_settings?: boolean;
  hide_volume?: boolean;
  theme?: ThemePreset;
  volume_control?: VolumeControl;
  /** Explicit entity IDs for tone/speaker controls (optional — auto-discovered if omitted). */
  bass_entity?: string;
  treble_entity?: string;
  tone_bypass_entity?: string;
  speaker_a_entity?: string;
  speaker_b_entity?: string;
  /** Legacy grouped settings entities (still supported for backwards compatibility). */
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

interface FormSchemaLeaf {
  name: string;
  selector:
    | { entity: { domain: string; integration?: string } }
    | { text: {} }
    | { boolean: {} }
    | { select: { options: { value: string; label: string }[]; mode: string } };
  type?: never;
  title?: never;
  schema?: never;
}

interface FormSchemaExpandable {
  name: string;
  type: "expandable";
  title: string;
  schema: FormSchema[];
  selector?: never;
}

type FormSchema = FormSchemaLeaf | FormSchemaExpandable;

interface EntityRegistryDisplayEntryLike {
  entity_id?: string;
  platform?: string;
}

type EditorHassEntities = Record<string, EntityRegistryDisplayEntryLike>;

@customElement("rotel-card-editor")
export class RotelCardEditor extends LitElement {
  @property({ attribute: false }) public hass: any;
  @state() private _config?: RotelCardConfig;

  private _entitiesRef?: EditorHassEntities;
  private _entitySelectorCache?: FormSchemaLeaf["selector"];

  public setConfig(config: RotelCardConfig): void {
    // Sync top-level entity fields into settings_entities for UI display
    // (card reads top-level first, but editor only shows settings_entities)
    const syncedConfig = { ...config };
    if (config.bass_entity && !syncedConfig.settings_entities?.bass) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, bass: config.bass_entity };
    }
    if (config.treble_entity && !syncedConfig.settings_entities?.treble) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, treble: config.treble_entity };
    }
    if (config.tone_bypass_entity && !syncedConfig.settings_entities?.tone_bypass) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, tone_bypass: config.tone_bypass_entity };
    }
    if (config.speaker_a_entity && !syncedConfig.settings_entities?.speakers_a) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, speakers_a: config.speaker_a_entity };
    }
    if (config.speaker_b_entity && !syncedConfig.settings_entities?.speakers_b) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, speakers_b: config.speaker_b_entity };
    }
    this._config = syncedConfig;
  }

  public valueChanged(ev: CustomEvent): void {
    if (!this._config) return;
    const value = (ev.detail as { value?: Record<string, unknown> } | undefined)?.value;
    if (!value) return;

    // Deep merge for settings_entities to preserve other nested fields
    const newConfig = { ...this._config, ...value } as RotelCardConfig;
    if (value.settings_entities && this._config.settings_entities) {
      newConfig.settings_entities = { ...this._config.settings_entities, ...(value.settings_entities as Record<string, string>) };
    }

    // Sync nested settings_entities back to top-level fields for backward compatibility
    if (newConfig.settings_entities) {
      if (newConfig.settings_entities.bass) newConfig.bass_entity = newConfig.settings_entities.bass;
      if (newConfig.settings_entities.treble) newConfig.treble_entity = newConfig.settings_entities.treble;
      if (newConfig.settings_entities.tone_bypass) newConfig.tone_bypass_entity = newConfig.settings_entities.tone_bypass;
      if (newConfig.settings_entities.speakers_a) newConfig.speaker_a_entity = newConfig.settings_entities.speakers_a;
      if (newConfig.settings_entities.speakers_b) newConfig.speaker_b_entity = newConfig.settings_entities.speakers_b;
    }

    fireEvent(this, "config-changed", { config: newConfig });
  }

  public computeLabel = (schema: { name: string }): string => {
    if (!this.hass) return schema.name;
    const t = (key: string) => localize(this.hass, "editor", key);
    const name = schema.name;
    if (name.startsWith("settings_entities.")) {
      const entityKey = name.split(".")[1];
      return t(`${entityKey}_entity`);
    }
    return t(name);
  };

  public computeHelper = (schema: { name: string }): string | undefined => {
    if (!this.hass) return undefined;
    const t = (key: string) => localize(this.hass, "editor", key);
    const helperKey = `${schema.name}_helper`;
    const translation = t(helperKey);
    return translation !== helperKey ? translation : undefined;
  };

  private _getEntitySelector(): FormSchemaLeaf["selector"] {
    const entities = (this.hass as { entities?: EditorHassEntities } | undefined)?.entities;
    if (entities === this._entitiesRef && this._entitySelectorCache) {
      return this._entitySelectorCache;
    }
    this._entitiesRef = entities;
    const hasRotelEntities = entities
      ? Object.values(entities).some(
          (e) => e?.entity_id?.startsWith("media_player.") && e?.platform === INTEGRATION_DOMAIN
        )
      : false;
    this._entitySelectorCache = hasRotelEntities
      ? { entity: { domain: "media_player", integration: INTEGRATION_DOMAIN } }
      : { entity: { domain: "media_player" } };
    return this._entitySelectorCache;
  }

  protected render() {
    if (!this._config || !this.hass) return html``;

    const showSettings = this._config.show_settings === true;
    const t = (key: string) => localize(this.hass, "editor", key);

    const themeOptions = [
      { value: "silver", label: t("theme_silver") },
      { value: "black", label: t("theme_black") },
      { value: "champagne", label: t("theme_champagne") },
      { value: "minimal", label: t("theme_minimal") },
    ];

    const volumeControlOptions = [
      { value: "knob", label: t("volume_control_knob") },
      { value: "slider", label: t("volume_control_slider") },
    ];

    const entitySelector = this._getEntitySelector();

    const schema: FormSchema[] = [
      { name: "entity", selector: entitySelector },
      { name: "model", selector: { text: {} } },
      {
        name: "theme",
        selector: {
          select: {
            options: themeOptions,
            mode: "dropdown",
          },
        },
      },
      {
        name: "volume_control",
        selector: {
          select: {
            options: volumeControlOptions,
            mode: "dropdown",
          },
        },
      },
      { name: "show_settings", selector: { boolean: {} } },
      { name: "hide_volume", selector: { boolean: {} } },
    ];

    if (showSettings) {
      schema.push(
        {
          type: "expandable",
          name: "advanced_entities",
          title: t("advanced_entities"),
          schema: [
            { name: "settings_entities.bass", selector: { entity: { domain: "number" } } },
            { name: "settings_entities.treble", selector: { entity: { domain: "number" } } },
            { name: "settings_entities.balance", selector: { entity: { domain: "number" } } },
            { name: "settings_entities.speakers_a", selector: { entity: { domain: "switch" } } },
            { name: "settings_entities.speakers_b", selector: { entity: { domain: "switch" } } },
            { name: "settings_entities.dimmer", selector: { entity: { domain: "select" } } },
            { name: "settings_entities.tone_bypass", selector: { entity: { domain: "switch" } } },
          ],
        },
      );
    }

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${this.computeLabel}
        .computeHelper=${this.computeHelper}
        @value-changed=${this.valueChanged}
      ></ha-form>
    `;
  }

  static get styles() {
    return css`
      ha-form {
        display: block;
        padding: 16px;
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rotel-card-editor": RotelCardEditor;
  }
}

(window as any).customCardEditors = (window as any).customCardEditors || {};
(window as any).customCardEditors["rotel-amplifier-card"] = "rotel-card-editor";