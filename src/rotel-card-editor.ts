import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { fireEvent } from "custom-card-helpers";
import { localize } from "./localize/localize";
import { discoverRelatedEntities, AutoDiscoveredEntities } from "./related-entities";

const INTEGRATION_DOMAIN = "rotel_control";

type ThemePreset = "silver" | "black" | "champagne" | "minimal";
/** Config theme value: a concrete preset or "auto" (follow HA dark/light mode). */
type ThemeConfig = ThemePreset | "auto";
type VolumeControl = "slider" | "knob";

interface RotelCardConfig {
  type: string;
  entity: string;
  model?: string;
  show_settings?: boolean;
  hide_volume?: boolean;
  theme?: ThemeConfig;
  volume_control?: VolumeControl;
  /** Explicit entity IDs for tone/speaker controls (optional — auto-discovered if omitted). */
  bass_entity?: string;
  treble_entity?: string;
  tone_bypass_entity?: string;
  speaker_a_entity?: string;
  speaker_b_entity?: string;
  balance_entity?: string;
  dimmer_entity?: string;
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
  @state() private _discoveredEntities: AutoDiscoveredEntities = {};

  private _entitiesRef?: EditorHassEntities;
  private _entitySelectorCache?: FormSchemaLeaf["selector"];

  public setConfig(config: RotelCardConfig): void {
    // Sync top-level entity fields into settings_entities for UI display
    // (card reads top-level first, but editor only shows settings_entities)
    const syncedConfig = { ...config };
    if (config.bass_entity !== undefined && !syncedConfig.settings_entities?.bass) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, bass: config.bass_entity };
    }
    if (config.treble_entity !== undefined && !syncedConfig.settings_entities?.treble) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, treble: config.treble_entity };
    }
    if (config.tone_bypass_entity !== undefined && !syncedConfig.settings_entities?.tone_bypass) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, tone_bypass: config.tone_bypass_entity };
    }
    if (config.speaker_a_entity !== undefined && !syncedConfig.settings_entities?.speakers_a) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, speakers_a: config.speaker_a_entity };
    }
    if (config.speaker_b_entity !== undefined && !syncedConfig.settings_entities?.speakers_b) {
      syncedConfig.settings_entities = { ...syncedConfig.settings_entities, speakers_b: config.speaker_b_entity };
    }
    this._config = syncedConfig;
    this._updateDiscoveredEntities();
  }

  private _updateDiscoveredEntities(): void {
    const entity = this._config?.entity;
    if (entity && this.hass) {
      this._discoveredEntities = discoverRelatedEntities(this.hass, entity);
    } else {
      this._discoveredEntities = {};
    }
  }

  protected willUpdate(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has("_config")) {
      const oldConfig = changedProperties.get("_config") as RotelCardConfig | undefined;
      if (oldConfig?.entity !== this._config?.entity) {
        this._updateDiscoveredEntities();
      }
    }
    if (changedProperties.has("hass")) {
      // The entity registry can populate after the editor is first opened, so
      // refresh auto-discovered entities whenever hass.entities identity changes.
      const oldHass = changedProperties.get("hass") as { entities?: unknown } | undefined;
      const newHass = this.hass as { entities?: unknown } | undefined;
      if (oldHass?.entities !== newHass?.entities) {
        this._updateDiscoveredEntities();
      }
    }
  }

  /**
   * Apply auto-discovered entities to a config object.
   * Only fills in top-level fields and settings_entities that are currently undefined.
   */
  private _applyDiscoveredToConfig(
    config: RotelCardConfig,
    discovered: AutoDiscoveredEntities
  ): RotelCardConfig {
    const result = { ...config };
    const childKeys = [
      "bass_entity", "treble_entity", "balance_entity",
      "dimmer_entity", "tone_bypass_entity",
      "speaker_a_entity", "speaker_b_entity",
    ] as const;

    // Auto-fill top-level fields that are undefined
    for (const key of childKeys) {
      if (result[key] === undefined && discovered[key]) {
        (result as any)[key] = discovered[key];
      }
    }

    // Sync to settings_entities (only for fields that were auto-filled or already set)
    const synced: Record<string, string> = { ...(result.settings_entities ?? {}) };
    const mapping: Record<string, string> = {
      bass_entity: "bass", treble_entity: "treble", balance_entity: "balance",
      dimmer_entity: "dimmer", tone_bypass_entity: "tone_bypass",
      speaker_a_entity: "speakers_a", speaker_b_entity: "speakers_b",
    };
    for (const [topKey, nestedKey] of Object.entries(mapping)) {
      if (synced[nestedKey] === undefined && discovered[topKey as keyof typeof discovered]) {
        synced[nestedKey] = discovered[topKey as keyof typeof discovered] as string;
      }
    }
    result.settings_entities = synced;

    return result;
  }

  /**
   * Remove values that were auto-discovered for the PREVIOUS main entity so a
   * fresh discovery can replace them. User-customized values (which differ from
   * the old auto-discovered ones) are preserved.
   */
  private _clearAutoDiscovered(config: RotelCardConfig, old: AutoDiscoveredEntities): void {
    const nestedToTop: Record<string, keyof AutoDiscoveredEntities> = {
      bass: "bass_entity",
      treble: "treble_entity",
      balance: "balance_entity",
      dimmer: "dimmer_entity",
      tone_bypass: "tone_bypass_entity",
      speakers_a: "speaker_a_entity",
      speakers_b: "speaker_b_entity",
    };
    if (config.settings_entities) {
      const cloned = { ...config.settings_entities } as Record<string, string | undefined>;
      for (const [nestedKey, topKey] of Object.entries(nestedToTop)) {
        const oldVal = old[topKey];
        if (oldVal && cloned[nestedKey] === oldVal) {
          delete cloned[nestedKey];
        }
      }
      config.settings_entities = cloned as RotelCardConfig["settings_entities"];
    }
    for (const topKey of Object.values(nestedToTop)) {
      const oldVal = old[topKey];
      if (oldVal && (config as any)[topKey] === oldVal) {
        (config as any)[topKey] = undefined;
      }
    }
  }

  public valueChanged(ev: CustomEvent): void {
    if (!this._config) return;
    const value = (ev.detail as { value?: Record<string, unknown> } | undefined)?.value;
    if (!value) return;

    // Deep merge: preserve settings_entities and other nested objects
    const newConfig = { ...this._config, ...value } as RotelCardConfig;
    if (this._config.settings_entities || value.settings_entities) {
      newConfig.settings_entities = { ...(this._config.settings_entities ?? {}), ...(value.settings_entities as Record<string, string> ?? {}) };
    }

    // Auto-fill related entities when main entity changes
    const entityChanged = !!newConfig.entity && newConfig.entity !== this._config?.entity;
    if (entityChanged) {
      const discovered = discoverRelatedEntities(this.hass, newConfig.entity);
      // Drop values auto-filled for the previous entity so the new discovery wins,
      // while keeping user-customized overrides intact.
      this._clearAutoDiscovered(newConfig, this._discoveredEntities);
      Object.assign(newConfig, this._applyDiscoveredToConfig(newConfig, discovered));
      // Keep _discoveredEntities in sync so the next entity change clears the right values
      // even if setConfig is not called immediately.
      this._discoveredEntities = discovered;
    }

    // Sync nested settings_entities back to top-level fields for backward compatibility
    // Normalize empty/whitespace strings to undefined so card's nullish coalescing works correctly
    if (newConfig.settings_entities) {
      const normalize = (val: string | undefined): string | undefined =>
        val == null || String(val).trim() === "" ? undefined : val;
      if (newConfig.settings_entities.bass !== undefined) newConfig.bass_entity = normalize(newConfig.settings_entities.bass);
      if (newConfig.settings_entities.treble !== undefined) newConfig.treble_entity = normalize(newConfig.settings_entities.treble);
      if (newConfig.settings_entities.tone_bypass !== undefined) newConfig.tone_bypass_entity = normalize(newConfig.settings_entities.tone_bypass);
      if (newConfig.settings_entities.speakers_a !== undefined) newConfig.speaker_a_entity = normalize(newConfig.settings_entities.speakers_a);
      if (newConfig.settings_entities.speakers_b !== undefined) newConfig.speaker_b_entity = normalize(newConfig.settings_entities.speakers_b);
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

  private _detectPlatform(): string | undefined {
    const entities = (this.hass as { entities?: EditorHassEntities } | undefined)?.entities;
    const main = this._config?.entity;
    if (entities && main && entities[main]?.platform) return entities[main].platform;
    if (entities) {
      const found = Object.values(entities).find((e) => e?.entity_id?.startsWith("media_player.") && e?.platform === INTEGRATION_DOMAIN);
      if (found?.platform) return found.platform;
    }
    return undefined;
  }

  private _hasDomainForPlatform(domain: string, platform: string | undefined): boolean {
    const entities = (this.hass as { entities?: EditorHassEntities } | undefined)?.entities;
    if (!entities || !platform) return false;
    const prefix = domain === "number" ? "number." : domain === "switch" ? "switch." : domain === "select" ? "select." : null;
    if (!prefix) return false;
    return Object.values(entities).some((e) => e?.platform === platform && (e?.entity_id ?? "").startsWith(prefix));
  }

  private _childEntitySelector(domain: string, platform: string | undefined): FormSchemaLeaf["selector"] {
    if (platform && this._hasDomainForPlatform(domain, platform)) {
      return { entity: { domain, integration: platform } };
    }
    return { entity: { domain } };
  }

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
      { value: "auto", label: t("theme_auto") },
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

    const detectedPlatform = this._detectPlatform();
    const numberSelector = this._childEntitySelector("number", detectedPlatform);
    const switchSelector = this._childEntitySelector("switch", detectedPlatform);
    const selectSelector = this._childEntitySelector("select", detectedPlatform);

    if (showSettings) {
      schema.push(
        {
          type: "expandable",
          name: "advanced_entities",
          title: t("advanced_entities"),
          schema: [
            { name: "settings_entities.bass", selector: numberSelector },
            { name: "settings_entities.treble", selector: numberSelector },
            { name: "settings_entities.balance", selector: numberSelector },
            { name: "settings_entities.speakers_a", selector: switchSelector },
            { name: "settings_entities.speakers_b", selector: switchSelector },
            { name: "settings_entities.dimmer", selector: selectSelector },
            { name: "settings_entities.tone_bypass", selector: switchSelector },
          ],
        },
      );
    }

    // Normalize the config before handing it to <ha-form> so that fields which
    // are undefined in a freshly-added card still show their real default value
    // in selects/toggles instead of appearing empty.
    const data = this._applyDiscoveredToConfig(
      {
        ...this._config,
        theme: this._config.theme ?? "auto",
        volume_control: this._config.volume_control ?? "knob",
        show_settings: this._config.show_settings ?? false,
        hide_volume: this._config.hide_volume ?? false,
      },
      this._discoveredEntities
    );

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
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