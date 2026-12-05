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

  private _entitiesRef?: EditorHassEntities;
  private _entitySelectorCache?: FormSchemaLeaf["selector"];
  private _clearedFields = new Set<string>();
  private _discoveredCache?: { entity: string; hass: any; result: AutoDiscoveredEntities } | null;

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

    // Auto-fill related entities when main entity changes
    const entityChanged = !!newConfig.entity && newConfig.entity !== this._config?.entity;
    if (entityChanged) this._clearedFields.clear();
    // track manually cleared child fields (only keys present in this update)
    const childKeys = ["bass_entity","treble_entity","balance_entity","dimmer_entity","tone_bypass_entity","speaker_a_entity","speaker_b_entity"];
    for (const k of childKeys) {
      if (!(k in value)) continue;
      if (value[k] === undefined || value[k] === null || value[k] === "") this._clearedFields.add(k);
      else this._clearedFields.delete(k);
    }
    if (entityChanged) {
      const discovered = discoverRelatedEntities(this.hass, newConfig.entity);
      Object.assign(newConfig, discovered);
      // sync to settings_entities
      const synced: Record<string, string> = { ...(newConfig.settings_entities ?? {}) };
      if (discovered.bass_entity) synced.bass = discovered.bass_entity;
      if (discovered.treble_entity) synced.treble = discovered.treble_entity;
      if (discovered.balance_entity) synced.balance = discovered.balance_entity;
      if (discovered.dimmer_entity) synced.dimmer = discovered.dimmer_entity;
      if (discovered.tone_bypass_entity) synced.tone_bypass = discovered.tone_bypass_entity;
      if (discovered.speaker_a_entity) synced.speakers_a = discovered.speaker_a_entity;
      if (discovered.speaker_b_entity) synced.speakers_b = discovered.speaker_b_entity;
      newConfig.settings_entities = synced;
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
    const entity = this._config?.entity;
    let discovered: AutoDiscoveredEntities = {};
    if (entity) {
      if (!this._discoveredCache || this._discoveredCache.entity !== entity || this._discoveredCache.hass !== this.hass) {
        this._discoveredCache = { entity, hass: this.hass, result: discoverRelatedEntities(this.hass, entity) };
      }
      discovered = this._discoveredCache.result;
    }
    const childKeys = ["bass_entity","treble_entity","balance_entity","dimmer_entity","tone_bypass_entity","speaker_a_entity","speaker_b_entity"] as const;
    const data: RotelCardConfig = {
      ...this._config,
      theme: this._config.theme ?? "auto",
      volume_control: this._config.volume_control ?? "knob",
      show_settings: this._config.show_settings ?? false,
      hide_volume: this._config.hide_volume ?? false,
    };
    for (const key of childKeys) {
      if (this._config[key] === undefined && !this._clearedFields.has(key) && discovered[key]) {
        (data as any)[key] = discovered[key];
      }
    }
    const mapping: Record<string,string> = {
      bass_entity: "bass", treble_entity: "treble", balance_entity: "balance",
      dimmer_entity: "dimmer", tone_bypass_entity: "tone_bypass",
      speaker_a_entity: "speakers_a", speaker_b_entity: "speakers_b",
    };
    const se = { ...(this._config.settings_entities ?? {}) } as Record<string, string | undefined>;
    for (const [topKey, nestedKey] of Object.entries(mapping)) {
      if (se[nestedKey] === undefined && !this._clearedFields.has(`settings_entities.${nestedKey}`) && discovered[topKey as keyof typeof discovered]) {
        se[nestedKey] = discovered[topKey as keyof typeof discovered] as string;
      }
    }
    data.settings_entities = se;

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