import { LitElement, html, css, PropertyValues, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  HomeAssistant,
} from "custom-card-helpers";

import "./rotel-card-editor";
import { localize, getLanguage, type SupportedLanguage } from "./localize/localize";
import { discoverRelatedEntities } from "./related-entities";

type ThemePreset = "silver" | "black" | "champagne" | "minimal";
/** Config theme value: a concrete preset or "auto" (follow HA dark/light mode). */
type ThemeConfig = ThemePreset | "auto";
type VolumeControl = "slider" | "knob";

/** Maximum volume in Rotel units (0–96 scale). */
const VOLUME_MAX = 96;
/** Debounce before sending volume changes to HA (protects the single Rotel TCP connection). */
const VOLUME_DEBOUNCE_MS = 175;
/** Debounce for tone controls (bass/treble) before sending to HA. */
const TONE_DEBOUNCE_MS = 175;
/** Tone control range: -10 .. +10 */
const TONE_MIN = -10;
const TONE_MAX = 10;
/** Knob rotation range: -135° .. +135° (0 at 12 o'clock) */
const KNOB_MIN_ANGLE = -135;
const KNOB_MAX_ANGLE = 135;

interface RotelCardConfig {
  type: string;
  entity: string;
  name?: string;
  model?: string;
  show_name?: boolean;
  show_volume?: boolean;
  show_inputs?: boolean;
  show_settings?: boolean;
  hide_volume?: boolean;
  theme?: ThemeConfig;
  volume_control?: VolumeControl;
  custom_theme_vars?: Record<string, string>;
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
  fixed_volume_sources?: string[];
}

/** Result of auto-discovering the tone/speaker entities of an amplifier. */
interface AutoDiscoveredEntities {
  bass_entity?: string;
  treble_entity?: string;
  balance_entity?: string;
  dimmer_entity?: string;
  tone_bypass_entity?: string;
  speaker_a_entity?: string;
  speaker_b_entity?: string;
}

const FIXED_VOLUME_ATTRIBUTES = [
  "fixed_volume",
  "fixedVolume",
  "pass_through",
  "passThrough",
  "is_fixed_volume",
];

function isFixedVolumeActive(attrs: Record<string, unknown>): boolean {
  for (const key of FIXED_VOLUME_ATTRIBUTES) {
    const value = attrs[key];
    if (typeof value === "string") return value !== "off" && value !== "false" && value !== "0";
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
  }
  return false;
}

@customElement("rotel-amplifier-card")
export class RotelAmplifierCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config?: RotelCardConfig;

  /** Local volume preview (0–96) shown while the knob is being dragged. */
  @state() private _volumePreview: number | null = null;

  /** Debounce timer for source selection to avoid spamming HA */
  private _sourceSelectTimer: ReturnType<typeof setTimeout> | null = null;

  /** Debounce timer for volume changes coming from the rotary knob. */
  private _volumeDebounceTimer: ReturnType<typeof setTimeout> | null = null;

  /** Debounce timers for tone controls (bass/treble). */
  private _toneDebounceTimers: Map<string, ReturnType<typeof setTimeout>> = new Map();

  /** Pointer drag tracking for the rotary knob. */
  private _knobPointerId: number | null = null;
  private _knobStartY = 0;
  private _knobStartVolume = 0;
  
  /** Debounce timers for settings sliders */
  private _settingsDebounceTimers: Map<string, ReturnType<typeof setTimeout>> = new Map();

  /** Debounce timers for switch toggles (speaker A/B, tone bypass) to prevent rapid duplicate commands. */
  private _toggleDebounceTimers: Map<string, ReturnType<typeof setTimeout>> = new Map();

  /** Cached auto-discovered entities (updated each render) to avoid repeated discovery calls. */
  private _cachedAutoEntities: AutoDiscoveredEntities = {};

  /** Cached tone bypass state (updated each render). */
  private _cachedToneBypassOn = false;

  /** Cached balance entity ID for tone bypass exclusion. */
  private _cachedBalanceEntity?: string;

  /**
   * Resolve the effective theme preset.
   *
   * When `theme` is omitted or set to "auto", follow the Home Assistant
   * dark/light mode: dark mode → "black", light mode → "silver".
   * An explicit preset (silver/black/champagne/minimal) is used as-is.
   */
  private _resolveTheme(): ThemePreset {
    const theme = this._config?.theme;
    if (!theme || theme === "auto") {
      const themes = this.hass?.themes as { darkMode?: boolean } | undefined;
      return themes?.darkMode === true ? "black" : "silver";
    }
    return theme;
  }

  /** Apply the resolved theme preset as data-theme attribute on host */
  private _applyThemePreset(): void {
    this.setAttribute("data-theme", this._resolveTheme());
  }

  public setConfig(config: RotelCardConfig): void {
    if (!config.entity) throw new Error("entity is required");
    this._config = config;
    // Invalidate cached auto-discovery on config change
    this._cachedAutoEntitiesForSize = undefined;
    // Apply theme immediately on config change (before first render)
    this._applyThemePreset();
  }

  /** Cached auto-discovered entities for getCardSize (invalidated on config change). */
  private _cachedAutoEntitiesForSize: AutoDiscoveredEntities | undefined;

  public getCardSize(): number {
    // Base size + settings panel if enabled and entities configured
    const baseSize = 4;
    if (this._config?.show_settings) {
      const settings = this._config.settings_entities ?? {};
      const auto = this._cachedAutoEntitiesForSize ??= this._autoDiscoverEntities();
      // Resolve entities the same way render() does: top-level ?? settings_entities ?? auto-discovery
      const bassEntity = this._config.bass_entity ?? settings.bass ?? auto.bass_entity;
      const trebleEntity = this._config.treble_entity ?? settings.treble ?? auto.treble_entity;
      const balanceEntity = settings.balance ?? auto.balance_entity;
      const toneBypassEntity = this._config.tone_bypass_entity ?? settings.tone_bypass ?? auto.tone_bypass_entity;
      const dimmerEntity = settings.dimmer ?? auto.dimmer_entity;
      const speakerAEntity = this._config.speaker_a_entity ?? settings.speakers_a ?? auto.speaker_a_entity;
      const speakerBEntity = this._config.speaker_b_entity ?? settings.speakers_b ?? auto.speaker_b_entity;
      let rows = 0;
      // Tone knobs row (bass, treble, balance)
      const hasToneKnobs = bassEntity || trebleEntity || balanceEntity;
      if (hasToneKnobs) rows += 1;
      // Second row (tone bypass, dimmer)
      const hasRow2 = toneBypassEntity || dimmerEntity;
      if (hasRow2) rows += 1;
      // Speaker block row
      const hasSpeakers = speakerAEntity || speakerBEntity;
      if (hasSpeakers) rows += 1;
      if (rows > 0) return baseSize + rows + 1; // +1 for settings header
    }
    return baseSize;
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("rotel-card-editor");
  }

  /**
   * Maps config.custom_theme_vars to inline CSS custom properties on the
   * root <ha-card> element so users can theme the card via YAML without
   * touching the source code.
   */
  public applyThemeVariables(): void {
    const card = this.shadowRoot?.querySelector("ha-card") as HTMLElement | null;
    if (!card) return;
    const variables = this._config?.custom_theme_vars;
    if (!variables || typeof variables !== "object") return;
    for (const [name, value] of Object.entries(variables)) {
      card.style.setProperty(name, String(value));
    }
  }

  static getStubConfig(hass?: HomeAssistant): Partial<RotelCardConfig> {
    const INTEGRATION_DOMAIN = "rotel_control";

    let entity = "";

    if (hass) {
      const entities = (hass as unknown as { entities?: Record<string, { entity_id?: string; platform?: string }> }).entities;
      if (entities) {
        const rotelEntities = Object.values(entities).filter(
          (e) => e?.entity_id?.startsWith("media_player.") && e?.platform === INTEGRATION_DOMAIN
        );
        if (rotelEntities.length > 0) {
          entity = rotelEntities[0].entity_id as string;
        }
      }

      if (!entity && hass.states) {
        const states = Object.keys(hass.states);
        const rotelMediaPlayers = states.filter((id) => id.startsWith("media_player.") && id.includes("rotel"));
        if (rotelMediaPlayers.length > 0) {
          entity = rotelMediaPlayers[0];
        }
      }

      if (!entity && hass.states) {
        const states = Object.keys(hass.states);
        const mediaPlayers = states.filter((id) => id.startsWith("media_player."));
        if (mediaPlayers.length > 0) {
          entity = mediaPlayers[0];
        }
      }
    }

    const result: any = {
      entity,
      show_name: true,
      show_volume: true,
      show_inputs: true,
      theme: "auto",
      volume_control: "knob",
      show_settings: false,
      hide_volume: false,
    };
    if (entity && hass) {
      const discovered = discoverRelatedEntities(hass, entity);
      Object.assign(result, discovered);
    }
    return result;
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    // Re-render on hass/config changes and on the local knob preview so the
    // VFD display and knob indicator update instantly while dragging.
    return changed.has("hass") || changed.has("_config") || changed.has("_volumePreview");
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (changed.has("_config")) {
      this._applyThemePreset();
      this.applyThemeVariables();
      // Clear pending debounced settings so they do not fire on stale entities after a config change
      for (const timer of this._settingsDebounceTimers.values()) clearTimeout(timer);
      this._settingsDebounceTimers.clear();
      for (const timer of this._toneDebounceTimers.values()) clearTimeout(timer);
      this._toneDebounceTimers.clear();
    } else if (changed.has("hass")) {
      // Re-resolve the theme when hass changes so "auto" follows HA dark mode.
      this._applyThemePreset();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._sourceSelectTimer) {
      clearTimeout(this._sourceSelectTimer);
      this._sourceSelectTimer = null;
    }
    if (this._volumeDebounceTimer) {
      clearTimeout(this._volumeDebounceTimer);
      this._volumeDebounceTimer = null;
    }
    for (const timer of this._toneDebounceTimers.values()) {
      clearTimeout(timer);
    }
    this._toneDebounceTimers.clear();
    for (const timer of this._settingsDebounceTimers.values()) {
      clearTimeout(timer);
    }
    this._settingsDebounceTimers.clear();
    for (const timer of this._toggleDebounceTimers.values()) {
      clearTimeout(timer);
    }
    this._toggleDebounceTimers.clear();
    this._toneKnobPointerState.clear();
  }

  private get _entity() {
    return this.hass?.states?.[this._config!.entity];
  }

  private get _fixedVolume(): boolean {
    return this._isVolumeFixed(this._entity);
  }

  /** Determine whether the active source has a fixed (pass-through) volume level. */
  private _isVolumeFixed(stateObj: any): boolean {
    const attrs = (stateObj?.attributes ?? {}) as Record<string, unknown>;
    // Primary: explicit boolean attribute from ha-rotel-integration >= 0.6.0
    if (attrs.is_volume_fixed === true) return true;

    // Secondary: list/map of fixed-volume sources
    const fixedSources = attrs.fixed_volume_sources ?? attrs.fixedVolumeSources ?? attrs.fixed_volume_inputs;
    const currentSource = attrs.source;
    if (Array.isArray(fixedSources) && currentSource != null && fixedSources.includes(currentSource)) return true;
    if (fixedSources && typeof fixedSources === "object" && !Array.isArray(fixedSources) && currentSource != null && (fixedSources as Record<string, unknown>)[String(currentSource)] === true) return true;

    // Backward compat: manual config list of fixed sources
    const configFixed = this._config?.fixed_volume_sources;
    if (Array.isArray(configFixed) && currentSource != null && configFixed.includes(String(currentSource))) return true;

    // Legacy attribute-based detection
    return isFixedVolumeActive(attrs);
  }

  /**
   * Auto-discover tone/speaker entities linked to the main media_player.
   *
   * Resolution priority per entity:
   *  1. Explicit config override (this._config.* / settings_entities.*) —
   *     resolved by the caller via `??`, so auto-discovery never overrides it.
   *  2. device_id of the main entity via this.hass.entities (entity registry).
   *     All entities sharing the device_id are matched by domain (number/switch)
   *     and keywords in translation_key or entity_id.
   *  3. Fallback: prefix-based entity_id search in this.hass.states when
   *     this.hass.entities is unavailable (old HA versions / simplified mocks).
   */
  private _autoDiscoverEntities(): AutoDiscoveredEntities {
    return discoverRelatedEntities(this.hass, this._config?.entity ?? "");
  }

  private _call(service: string, data: Record<string, unknown> = {}) {
    try {
      this.hass.callService("media_player", service, { entity_id: this._config!.entity, ...data });
    } catch (err) {
      console.error(`[rotel-card] Failed to call media_player.${service}:`, err);
    }
  }

  private _togglePower() { this._call("toggle"); }
  private _mute() {
    const muted = this._entity?.attributes?.is_volume_muted;
    this._call("volume_mute", { is_volume_muted: !muted });
  }
  private _selectSource(source: string) {
    // Debounce: ignore rapid clicks within 300ms
    if (this._sourceSelectTimer) {
      clearTimeout(this._sourceSelectTimer);
    }
    this._sourceSelectTimer = setTimeout(() => {
      this._call("select_source", { source });
      this._sourceSelectTimer = null;
    }, 300);
  }
  private _setVolume(e: Event) {
    if (this._volumeDisabled) return;
    const v = parseFloat((e.target as HTMLInputElement).value);
    this._call("volume_set", { volume_level: v / VOLUME_MAX });
  }

  /** Whether the amplifier is powered on (not off/standby/unavailable). */
  private get _isOn(): boolean {
    const state = this._entity?.state ?? "unavailable";
    return state !== "off" && state !== "standby" && state !== "unavailable";
  }

  /** Whether the volume control (knob or slider) is currently interactive. */
  private get _volumeDisabled(): boolean {
    return this._fixedVolume || !this._isOn;
  }

  /** Effective volume in Rotel units (0–96), preferring the live drag preview. */
  private get _effectiveVolume(): number {
    const attrs = this._entity?.attributes ?? {};
    const level = (attrs.volume_level as number) ?? 0;
    const base = Math.round(level * VOLUME_MAX);
    if (this._volumePreview !== null) return this._volumePreview;
    return base;
  }

  /** Clamp a raw value into the 0–96 Rotel range. */
  private _clampVolume(value: number): number {
    if (Number.isNaN(value)) return 0;
    return Math.min(VOLUME_MAX, Math.max(0, Math.round(value)));
  }

  /** Update the local preview and schedule a debounced volume_set call. */
  private _previewVolume(value: number): void {
    if (this._volumeDisabled) return;
    const clamped = this._clampVolume(value);
    this._volumePreview = clamped;
    this._scheduleVolumeSet(clamped);
  }

  /** Debounced dispatch of volume_set to protect the single Rotel TCP connection. */
  private _scheduleVolumeSet(volume: number): void {
    if (this._volumeDebounceTimer) {
      clearTimeout(this._volumeDebounceTimer);
    }
    this._volumeDebounceTimer = setTimeout(() => {
      this._volumeDebounceTimer = null;
      if (this._fixedVolume || !this._isOn) {
        this._volumePreview = null;
        return;
      }
      this._call("volume_set", { volume_level: volume / VOLUME_MAX });
      // Clear the preview once committed — but keep it during an active drag so
      // the knob does not flicker back to the (not yet updated) hass value.
      if (this._knobPointerId === null) {
        this._volumePreview = null;
      }
    }, VOLUME_DEBOUNCE_MS);
  }

  private _onKnobPointerDown(e: PointerEvent): void {
    if (this._volumeDisabled) return;
    const target = e.currentTarget as HTMLElement | null;
    this._knobPointerId = e.pointerId;
    this._knobStartY = e.clientY;
    this._knobStartVolume = this._effectiveVolume;
    if (target) {
      try {
        target.setPointerCapture(e.pointerId);
      } catch {
        /* ignore capture errors in non-browser environments */
      }
    }
    e.preventDefault();
  }

  private _onKnobPointerMove(e: PointerEvent): void {
    if (this._volumeDisabled || this._knobPointerId !== e.pointerId) return;
    // Upward drag increases volume; downward decreases. ~1.2 units per pixel.
    const delta = (this._knobStartY - e.clientY) * 1.2;
    this._previewVolume(this._knobStartVolume + delta);
    e.preventDefault();
  }

  private _onKnobPointerUp(e: PointerEvent): void {
    if (this._knobPointerId !== e.pointerId) return;
    const target = e.currentTarget as HTMLElement;
    try {
      target.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    this._knobPointerId = null;
    // Flush any pending debounced change immediately on release.
    this._flushVolume();
  }

  /** Immediately dispatch the pending preview value (used on pointer release). */
  private _flushVolume(): void {
    const hadPending = this._volumeDebounceTimer !== null;
    if (this._volumeDebounceTimer) {
      clearTimeout(this._volumeDebounceTimer);
      this._volumeDebounceTimer = null;
    }
    // Only send if the debounced call has not already fired, to avoid a
    // duplicate volume_set on the single Rotel TCP connection.
    if (hadPending && this._volumePreview !== null && !this._fixedVolume && this._isOn) {
      this._call("volume_set", { volume_level: this._volumePreview / VOLUME_MAX });
    }
    this._volumePreview = null;
  }

  private _onKnobWheel(e: WheelEvent): void {
    if (this._volumeDisabled) return;
    e.preventDefault();
    const direction = e.deltaY < 0 ? 1 : -1;
    // Update the preview instantly; the debounced volume_set is scheduled so a
    // single wheel burst does not flood the Rotel TCP connection.
    this._previewVolume(this._effectiveVolume + direction);
  }

  /** Keyboard support for accessibility (Arrow/Page/Home/End). */
  private _onKnobKeyDown(e: KeyboardEvent): void {
    if (this._volumeDisabled) return;
    let delta = 0;
    switch (e.key) {
      case "ArrowUp":
      case "ArrowRight":
        delta = 1;
        break;
      case "ArrowDown":
      case "ArrowLeft":
        delta = -1;
        break;
      case "PageUp":
        delta = 10;
        break;
      case "PageDown":
        delta = -10;
        break;
      case "Home":
        this._previewVolume(0);
        e.preventDefault();
        this._flushVolume();
        return;
      case "End":
        this._previewVolume(VOLUME_MAX);
        e.preventDefault();
        this._flushVolume();
        return;
      default:
        return;
    }
    e.preventDefault();
    this._previewVolume(this._effectiveVolume + delta);
    this._flushVolume();
  }

  /** Debounce helper for settings changes */
  private _debounceSetting(entityId: string, callback: () => void, delay = 300): void {
    const existing = this._settingsDebounceTimers.get(entityId);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(() => {
      callback();
      this._settingsDebounceTimers.delete(entityId);
    }, delay);
    this._settingsDebounceTimers.set(entityId, timer);
  }

  private _callSettingsService(domain: string, service: string, entityId: string, data: Record<string, unknown> = {}) {
    try {
      this.hass.callService(domain, service, { entity_id: entityId, ...data });
    } catch (err) {
      console.error(`[rotel-card] Failed to call ${domain}.${service} for ${entityId}:`, err);
    }
  }

  /** Toggle a switch entity directly without requiring an Event object. */
  private _toggleSwitch(entityId: string, turnOn: boolean): void {
    // Debounce guard: ignore rapid toggles on the same entity (protects single TCP connection)
    const existingToggleTimer = this._toggleDebounceTimers.get(entityId);
    if (existingToggleTimer) return;
    this._toggleDebounceTimers.set(entityId, setTimeout(() => {
      this._toggleDebounceTimers.delete(entityId);
    }, 300));

    // Read current state to avoid sending redundant commands if state changed externally
    const currentState = this.hass?.states?.[entityId]?.state;
    const isOn = currentState === "on";
    if (turnOn === isOn) return; // No-op if already in desired state
    this._callSettingsService("switch", turnOn ? "turn_on" : "turn_off", entityId);
  }

  /** Debounced number.set_value for bass/treble with 150-200ms delay. */
  private _handleToneChange(entityId: string, value: number): void {
    const clamped = Math.max(TONE_MIN, Math.min(TONE_MAX, Math.round(value)));
    const existing = this._toneDebounceTimers.get(entityId);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(() => {
      this._callSettingsService("number", "set_value", entityId, { value: clamped });
      this._toneDebounceTimers.delete(entityId);
    }, TONE_DEBOUNCE_MS);
    this._toneDebounceTimers.set(entityId, timer);
  }

  /** Convert tone value (-10..+10) to knob angle (-135..+135). */
  private _toneToAngle(value: number): number {
    const clamped = Math.max(TONE_MIN, Math.min(TONE_MAX, value));
    return KNOB_MIN_ANGLE + ((clamped - TONE_MIN) / (TONE_MAX - TONE_MIN)) * (KNOB_MAX_ANGLE - KNOB_MIN_ANGLE);
  }

  /** Convert knob angle (-135..+135) to tone value (-10..+10). */
  private _angleToTone(angle: number): number {
    const clamped = Math.max(KNOB_MIN_ANGLE, Math.min(KNOB_MAX_ANGLE, angle));
    return Math.round(TONE_MIN + ((clamped - KNOB_MIN_ANGLE) / (KNOB_MAX_ANGLE - KNOB_MIN_ANGLE)) * (TONE_MAX - TONE_MIN));
  }

  protected render() {
    if (!this._config || !this.hass) return html``;
    const e = this._entity;
    const state = e?.state ?? "unavailable";
    const attrs = e?.attributes ?? {};
    const volume = (attrs.volume_level as number) ?? 0;
    const effectiveVolume = this._effectiveVolume;
    const source = (attrs.source as string) ?? "—";
    const sources = (attrs.source_list as string[]) ?? [];
    const muted = !!attrs.is_volume_muted;
    const on = state !== "off" && state !== "standby" && state !== "unavailable";
    const fixedVolume = this._fixedVolume;
    const model = this._config.model || (attrs.model as string) || (attrs.device_model as string) || (attrs.friendly_name as string) || "";
    const settingsEntities = this._config.settings_entities ?? {};
    const showSettings = this._config.show_settings === true;

    // Auto-discover entities if not explicitly configured
    const autoEntities = this._autoDiscoverEntities();
    this._cachedAutoEntities = autoEntities;
    const bassEntity = this._config.bass_entity ?? settingsEntities.bass ?? autoEntities.bass_entity;
    const trebleEntity = this._config.treble_entity ?? settingsEntities.treble ?? autoEntities.treble_entity;
    const toneBypassEntity = this._config.tone_bypass_entity ?? settingsEntities.tone_bypass ?? autoEntities.tone_bypass_entity;
    const speakerAEntity = this._config.speaker_a_entity ?? settingsEntities.speakers_a ?? autoEntities.speaker_a_entity;
    const speakerBEntity = this._config.speaker_b_entity ?? settingsEntities.speakers_b ?? autoEntities.speaker_b_entity;
    const balanceEntity = settingsEntities.balance ?? autoEntities.balance_entity;
    this._cachedBalanceEntity = balanceEntity;
    const dimmerEntity = settingsEntities.dimmer ?? autoEntities.dimmer_entity;

    // Fetch settings entity states
    const bassState = bassEntity ? this.hass.states[bassEntity] : null;
    const trebleState = trebleEntity ? this.hass.states[trebleEntity] : null;
    const balanceState = balanceEntity ? this.hass.states[balanceEntity] : null;
    const speakersAState = speakerAEntity ? this.hass.states[speakerAEntity] : null;
    const speakersBState = speakerBEntity ? this.hass.states[speakerBEntity] : null;
    const dimmerState = dimmerEntity ? this.hass.states[dimmerEntity] : null;
    const toneBypassState = toneBypassEntity ? this.hass.states[toneBypassEntity] : null;

    // Cache tone bypass state for this render to avoid repeated auto-discovery calls
    this._cachedToneBypassOn = toneBypassState?.state === "on";

    // Check if any settings entities are actually configured and available
    const configuredSettings = [
      bassState, trebleState, balanceState,
      toneBypassState, dimmerState,
      speakersAState, speakersBState
    ].filter(Boolean);
    const hasSettingsToShow = showSettings && configuredSettings.length > 0;

    // Limit to 12 sources (2 rows × 6 columns) as per the CSS grid
    const displaySources = sources.slice(0, 12);
    const hasMoreSources = sources.length > 12;

    const t = (ns: keyof import("./localize/localize").TranslationKeys, key: string, params?: Record<string, string | number>) =>
      localize(this.hass, ns, key, params);

    return html`
      <ha-card>
        <div class="wrap">
          <div class="header">
            <div class="brand-group">
              <span class="brand">ROTEL</span>
              ${model ? html`<span class="model">${model}</span>` : ""}
            </div>
            <div class="header-controls">
              <button
                class="rotel-btn mute ${muted ? "muted" : ""} ${(fixedVolume || !on) ? "disabled" : ""}"
                aria-label=${muted ? t("card", "unmute") : t("card", "mute")}
                ?disabled=${fixedVolume || !on}
                @click=${this._mute}
              >
                <ha-icon icon="mdi:volume-off" class="mute-icon"></ha-icon>
              </button>
              <button
                class="rotel-btn power ${on ? "on" : "off"}"
                aria-label=${on ? t("card", "power_off") : t("card", "power_on")}
                @click=${this._togglePower}
              >
                <ha-icon icon="mdi:power" class="power-icon"></ha-icon>
              </button>
            </div>
          </div>
            <div class="volume">
              <div class="vfd-display ${on ? "" : "off"}" aria-label=${`${source} ${this._volumeStatus(this.hass, volume, muted, fixedVolume)}`}>
                <div class="vfd-line1">
                  <span class="vfd-source">${source.toUpperCase()}</span>
                  <span class="vfd-volume">${this._volumeStatusFromValue(this.hass, effectiveVolume, muted, fixedVolume)}</span>
                </div>
                <div class="vfd-line2">${this._renderVfdLine2(this.hass, on, toneBypassState, bassState, trebleState)}</div>
              </div>
              ${this._renderVolumeControl(effectiveVolume, fixedVolume, on)}
            </div>
          <div class="rotel-panel">
            <div class="source-grid">
              ${displaySources.map(
                (s) => html`
                  <div class="source-item ${s === source ? "active" : ""}">
                    <span class="source-label">${s}</span>
                    <div class="source-led" aria-hidden="true"></div>
                    <button
                      class="rotel-btn ${!on ? "disabled" : ""}"
                      aria-label=${t("card", "source_select", { source: s })}
                      ?disabled=${!on}
                      @click=${() => this._selectSource(s)}
                    ></button>
                  </div>
              `)}
            </div>
            ${hasMoreSources ? html`
              <div class="source-truncation" aria-live="polite">
                ${t("card", "more_sources", { count: sources.length - 12 })}
              </div>
            ` : ""}
            </div>
            ${showSettings && (speakerAEntity || speakerBEntity) ? this._renderSpeakersBlock(speakerAEntity, speakersAState, speakerBEntity, speakersBState, on, t) : ""}
            ${hasSettingsToShow ? html`
              <div class="settings-panel">
                <div class="settings-header">
                  <span class="settings-title">${t("card", "settings_title")}</span>
                </div>
                <div class="settings-grid">
                  ${this._renderToneKnob(t("settings", "bass"), bassState, bassEntity, true, this._cachedToneBypassOn)}
                  ${this._renderToneKnob(t("settings", "treble"), trebleState, trebleEntity, true, this._cachedToneBypassOn)}
                  ${this._renderToneKnob(t("settings", "balance"), balanceState, balanceEntity, false, this._cachedToneBypassOn)}
                </div>
                ${(toneBypassEntity || dimmerEntity) ? html`
                  <div class="settings-row2">
                    ${toneBypassState && toneBypassEntity
                      ? this._renderToneBypassButton(toneBypassState, toneBypassEntity, on)
                      : nothing}
                    ${this._renderDimmerSetting(t("settings", "dimmer"), dimmerState, dimmerEntity)}
                  </div>
                ` : nothing}
              </div>
            ` : ""}
        </div>
      </ha-card>
    `;
  }

  private _volumeStatus(hass: HomeAssistant, volume: number, muted: boolean, fixedVolume: boolean): string {
    return this._volumeStatusFromValue(hass, Math.round(volume * 96), muted, fixedVolume);
  }

  /** Volume status string from an already-computed 0–96 value. */
  private _volumeStatusFromValue(hass: HomeAssistant, volume: number, muted: boolean, fixedVolume: boolean): string {
    if (muted) return localize(hass, "card", "mute").toUpperCase();
    if (fixedVolume) return localize(hass, "card", "volume_fixed").toUpperCase();
    return `VOL ${Math.round(volume)}`;
  }

  /** Render either the rotary knob or the classic slider based on config. */
  private _renderVolumeControl(effectiveVolume: number, fixedVolume: boolean, on: boolean) {
    // When "hide volume" is enabled, omit the control entirely in every mode
    // (knob/slider) so no empty gap is left in the layout.
    if (this._config?.hide_volume === true) return nothing;
    const disabled = fixedVolume || !on;
    const mode = this._config?.volume_control ?? "knob";
    if (mode === "slider") {
      return html`
        <input class="volume-slider" type="range" min="0" max=${VOLUME_MAX} step="1"
          .value=${String(effectiveVolume)}
          ?disabled=${disabled} @input=${this._setVolume} />
      `;
    }
    return this._renderKnob(effectiveVolume, disabled);
  }

  /** Render the Rotel RA-1572 style rotary volume knob (SVG + pointer/wheel). */
  private _renderKnob(effectiveVolume: number, disabled: boolean) {
    const clamped = this._clampVolume(effectiveVolume);
    const fraction = clamped / VOLUME_MAX;
    // Rotation range: -135° (min) .. +135° (max)
    const angle = -135 + fraction * 270;
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const arc = circumference * 0.75; // 270° of the 360° ring is the active track
    const dash = arc * fraction;
    return html`
      <div
        class="knob ${disabled ? "disabled" : ""}"
        role="slider"
        tabindex="0"
        aria-valuemin=${0}
        aria-valuemax=${VOLUME_MAX}
        aria-valuenow=${clamped}
        aria-disabled=${disabled ? "true" : "false"}
        @pointerdown=${this._onKnobPointerDown}
        @pointermove=${this._onKnobPointerMove}
        @pointerup=${this._onKnobPointerUp}
        @pointercancel=${this._onKnobPointerUp}
        @wheel=${this._onKnobWheel}
        @keydown=${this._onKnobKeyDown}
      >
        <svg class="knob-svg" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <radialGradient id="knob-metal" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stop-color="var(--knob-highlight, #f4f4f4)"></stop>
              <stop offset="55%" stop-color="var(--knob-mid, #c2c2c2)"></stop>
              <stop offset="100%" stop-color="var(--knob-low, #8a8a8a)"></stop>
            </radialGradient>
          </defs>
          <!-- Recessed blue halo ring track -->
          <circle class="knob-ring-track" cx="60" cy="60" r=${radius}
            fill="none" stroke-width="6"
            stroke-dasharray=${`${arc} ${circumference}`}></circle>
          <!-- Active progress arc -->
          <circle class="knob-ring-progress" cx="60" cy="60" r=${radius}
            fill="none" stroke-width="6"
            stroke-dasharray=${`${dash} ${circumference}`}></circle>
          <!-- Metal knob body -->
          <circle class="knob-body" cx="60" cy="60" r="44" fill="url(#knob-metal)"></circle>
          <!-- Indicator mark, rotated with the volume -->
          <g class="knob-indicator" transform=${`rotate(${angle} 60 60)`}>
            <rect class="knob-mark" x="58" y="20" width="4" height="14" rx="2"></rect>
          </g>
        </svg>
      </div>
    `;
  }

  private _formatToneValue(value: number): string {
    if (value > 0) return `+${value}`;
    if (value < 0) return String(value);
    return "0";
  }

  /** Resolve the tone-bypass entity from config (top-level or grouped settings) or auto-discovery. */
  private _getToneBypassEntity(): string | undefined {
    return this._config?.tone_bypass_entity ?? this._config?.settings_entities?.tone_bypass ?? this._autoDiscoverEntities().tone_bypass_entity;
  }

  /** Whether tone bypass is currently engaged (disables the tone knobs). */
  private _isToneBypassOn(): boolean {
    const entityId = this._getToneBypassEntity();
    if (!entityId) return false;
    const state = this.hass?.states?.[entityId];
    return state?.state === "on";
  }

  /** Render the SPEAKERS A/B block with compact metal buttons and blue LEDs. */
  private _renderSpeakersBlock(
    speakerAEntity: string | undefined,
    speakerAState: { state: string } | null,
    speakerBEntity: string | undefined,
    speakerBState: { state: string } | null,
    on: boolean,
    t: (ns: keyof import("./localize/localize").TranslationKeys, key: string, params?: Record<string, string | number>) => string
  ) {
    if (!speakerAEntity && !speakerBEntity) return html``;

    const speakerAOn = speakerAState?.state === "on" && on;
    const speakerBOn = speakerBState?.state === "on" && on;
    const speakerAUnavailable = speakerAState?.state === "unavailable" || speakerAState?.state === "unknown";
    const speakerBUnavailable = speakerBState?.state === "unavailable" || speakerBState?.state === "unknown";
    const speakerADisabled = !on || speakerAUnavailable;
    const speakerBDisabled = !on || speakerBUnavailable;

    return html`
      <div class="speakers-block">
        <div class="speakers-label">${t("card", "speakers")}</div>
        <div class="speakers-buttons">
          ${speakerAEntity ? html`
            <div class="speaker-item ${speakerAOn ? "active" : ""}">
              <span class="source-label">A</span>
              <div class="source-led" aria-hidden="true"></div>
              <button
                class="rotel-btn speaker-btn ${speakerAOn ? "active" : ""} ${speakerADisabled ? "disabled" : ""}"
                aria-label=${t("card", "source_select", { source: "A" })}
                aria-pressed=${speakerAOn}
                ?disabled=${speakerADisabled}
                @click=${() => this._toggleSwitch(speakerAEntity, !speakerAOn)}
              ></button>
            </div>
          ` : ""}
          ${speakerBEntity ? html`
            <div class="speaker-item ${speakerBOn ? "active" : ""}">
              <span class="source-label">B</span>
              <div class="source-led" aria-hidden="true"></div>
              <button
                class="rotel-btn speaker-btn ${speakerBOn ? "active" : ""} ${speakerBDisabled ? "disabled" : ""}"
                aria-label=${t("card", "source_select", { source: "B" })}
                aria-pressed=${speakerBOn}
                ?disabled=${speakerBDisabled}
                @click=${() => this._toggleSwitch(speakerBEntity, !speakerBOn)}
              ></button>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  /** Render a compact metal tone knob (Bass/Treble/Balance) with bipolar SVG arc. */
  private _renderToneKnob(
    label: string,
    stateObj: { state: string; attributes: Record<string, unknown> } | null,
    entityId: string | undefined,
    bypassAffected: boolean = true,
    toneBypassOn?: boolean
  ) {
    if (!stateObj || !entityId) return nothing;

    const bypassOn = toneBypassOn !== undefined ? toneBypassOn : this._isToneBypassOn();
    const toneBypassActive = bypassAffected && bypassOn;
    const on = this._isOn;
    const disabled = toneBypassActive || !on;
    const unavailable = stateObj.state === "unavailable" || stateObj.state === "unknown";
    const value = Number(stateObj.state);
    const isNaNValue = Number.isNaN(value);
    const angle = this._toneToAngle(isNaNValue ? 0 : value);

    // Knob dimensions
    const radius = 54;
    const strokeWidth = 6;
    const trackRadius = radius - strokeWidth / 2;
    const circumference = 2 * Math.PI * trackRadius;
    const sweepAngle = 270; // -135 to +135
    const arcLength = (sweepAngle / 360) * circumference;

    // Calculate arc for value (0 at 12 o'clock = -90° in SVG)
    // Value -10 = -135° (left), 0 = 0° (12 o'clock), +10 = +135° (right)
    let valueArc = 0;
    let valueArcOffset = 0;
    if (!isNaNValue && value !== 0) {
      const valueAngle = this._toneToAngle(value);
      const startAngle = KNOB_MIN_ANGLE; // -135°
      const endAngle = valueAngle;
      const sweep = endAngle - startAngle;
      valueArc = (Math.abs(sweep) / sweepAngle) * arcLength;
      // For negative values, offset so arc is drawn counter-clockwise from 12 o'clock
      if (value < 0) {
        valueArcOffset = valueArc - circumference;
      }
    }

    // Arc transform for value arc: rotate so 0° is at 12 o'clock (SVG -90°)
    const valueArcTransform = `rotate(-90 ${radius} ${radius})`;
    // Track transform: start at SVG 135° (our -135° = left), sweep 270° clockwise
    const trackTransform = `rotate(135 ${radius} ${radius})`;

    const displayValue = isNaNValue ? "—" : this._formatToneValue(value);
    const unavailLabel = localize(this.hass, "card", "unavailable");
    const trackRadiusPx = trackRadius;
    const trackDashArray = `${arcLength} ${circumference}`;
    const angleTransform = `rotate(${angle} ${radius} ${radius})`;

    // Render SVG separately to avoid parser issues
    const svg = this._renderToneKnobSvg(radius, trackRadiusPx, strokeWidth, valueArcTransform, trackTransform, trackDashArray, angleTransform, isNaNValue, value, valueArc, circumference, valueArcOffset, angle);

    return html`
      <div class="setting-item tone-knob-item ${unavailable ? "unavailable" : ""} ${disabled ? "disabled" : ""}">
        <div class="tone-knob-wrapper" ?data-disabled=${disabled}>
          <div
            class="tone-knob ${disabled ? "disabled" : ""}"
            role="slider"
            tabindex=${disabled ? "-1" : "0"}
            aria-valuemin=${TONE_MIN}
            aria-valuemax=${TONE_MAX}
            aria-valuenow=${isNaNValue ? 0 : value}
            aria-disabled=${disabled ? "true" : "false"}
            aria-label=${label}
            @pointerdown=${(e: PointerEvent) => this._onToneKnobPointerDown(e, entityId, value)}
            @pointermove=${(e: PointerEvent) => this._onToneKnobPointerMove(e)}
            @pointerup=${(e: PointerEvent) => this._onToneKnobPointerUp(e)}
            @pointercancel=${(e: PointerEvent) => this._onToneKnobPointerUp(e)}
            @wheel=${(e: WheelEvent) => this._onToneKnobWheel(e, entityId, value)}
            @keydown=${(e: KeyboardEvent) => this._onToneKnobKeyDown(e, entityId, value)}
          >
            ${svg}
          </div>
        </div>
        <div class="tone-knob-label">${label}</div>
        <div class="tone-knob-value">${unavailable ? unavailLabel : displayValue}</div>
      </div>
    `;
  }

  private _renderToneBypassButton(
    toneBypassState: { state: string },
    toneBypassEntity: string,
    on: boolean
  ) {
    return html`
      <div class="tone-bypass-wrapper">
        <button
          class="tone-bypass-btn ${toneBypassState.state === "on" ? "active" : ""} ${!on ? "disabled" : ""}"
          aria-label=${localize(this.hass, "settings", "tone_bypass")}
          aria-pressed=${toneBypassState.state === "on"}
          ?disabled=${!on}
          @click=${() => this._toggleSwitch(toneBypassEntity, toneBypassState.state !== "on")}
        >
          <span class="tone-bypass-label">${localize(this.hass, "settings", "tone_bypass")}</span>
          <div class="tone-bypass-led" aria-hidden="true"></div>
        </button>
      </div>
    `;
  }

  private _renderToneKnobSvg(
    radius: number,
    trackRadius: number,
    strokeWidth: number,
    valueArcTransform: string,
    trackTransform: string,
    trackDashArray: string,
    angleTransform: string,
    isNaNValue: boolean,
    value: number,
    valueArc: number,
    circumference: number,
    valueArcOffset: number,
    angle: number
  ) {
    const valueArcHtml = !isNaNValue && value !== 0
      ? html`
          <circle class="tone-knob-value-arc ${value > 0 ? "positive" : "negative"}"
            cx=${radius} cy=${radius} r=${trackRadius}
            fill="none" stroke-width=${strokeWidth}
            stroke-dasharray=${`${valueArc} ${circumference}`}
            stroke-dashoffset=${valueArcOffset}
            transform=${valueArcTransform}></circle>
        `
      : nothing;

    return html`
      <svg class="tone-knob-svg" viewBox="0 0 ${radius * 2} ${radius * 2}" aria-hidden="true">
        <defs>
          <radialGradient id="tone-knob-metal" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stop-color="var(--knob-highlight, #f4f4f4)"></stop>
            <stop offset="55%" stop-color="var(--knob-mid, #c2c2c2)"></stop>
            <stop offset="100%" stop-color="var(--knob-low, #8a8a8a)"></stop>
          </radialGradient>
        </defs>
        <!-- Track ring (recessed) -->
        <circle class="tone-knob-track" cx=${radius} cy=${radius} r=${trackRadius}
          fill="none" stroke-width=${strokeWidth}
          stroke-dasharray=${trackDashArray}
          transform=${trackTransform}></circle>
        <!-- Value arc (bipolar: left for negative, right for positive) -->
        ${valueArcHtml}
        <!-- Knob body -->
        <circle class="tone-knob-body" cx=${radius} cy=${radius} r="40" fill="url(#tone-knob-metal)"></circle>
        <!-- Indicator mark -->
        <g class="tone-knob-indicator" transform=${angleTransform}>
          <rect class="tone-knob-mark" x=${radius - 2} y="16" width="4" height="18" rx="2"></rect>
        </g>
      </svg>
    `;
  }

  // Tone knob pointer tracking - per-pointer state to support multi-touch
  private _toneKnobPointerState = new Map<number, {
    entityId: string;
    startY: number;
    startValue: number;
  }>();

  private _onToneKnobPointerDown(e: PointerEvent, entityId: string, currentValue: number): void {
    if (!entityId || !this._config) return;
    const on = this._isOn;
    const balanceEntity = this._cachedBalanceEntity;
    const toneBypassApplies = entityId !== balanceEntity && this._cachedToneBypassOn;
    if (!on || toneBypassApplies) return;

    const target = e.currentTarget as HTMLElement | null;
    this._toneKnobPointerState.set(e.pointerId, {
      entityId,
      startY: e.clientY,
      startValue: currentValue,
    });
    if (target) {
      try { target.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    }
    e.preventDefault();
  }

  private _onToneKnobPointerMove(e: PointerEvent): void {
    const state = this._toneKnobPointerState.get(e.pointerId);
    if (!state) return;
    // Guard: if startY is 0, pointerdown wasn't properly captured
    if (state.startY === 0) return;
    // Vertical drag: up increases, down decreases
    const deltaY = state.startY - e.clientY;
    // Map pixel delta to angle delta (approx 1.5 degrees per pixel)
    const angleDelta = deltaY * 1.5;
    const newAngle = Math.max(KNOB_MIN_ANGLE, Math.min(KNOB_MAX_ANGLE, this._toneToAngle(state.startValue) + angleDelta));
    const newValue = this._angleToTone(newAngle);
    this._handleToneChange(state.entityId, newValue);
    e.preventDefault();
  }

  private _onToneKnobPointerUp(e: PointerEvent): void {
    this._toneKnobPointerState.delete(e.pointerId);
  }

  private _onToneKnobWheel(e: WheelEvent, entityId: string, currentValue: number): void {
    if (!entityId || !this._config) return;
    const on = this._isOn;
    const balanceEntity = this._cachedBalanceEntity;
    const toneBypassApplies = entityId !== balanceEntity && this._cachedToneBypassOn;
    if (!on || toneBypassApplies) return;
    e.preventDefault();

    // Read current value from HA state (fresh), not from render-time closure
    const stateObj = this.hass?.states?.[entityId];
    if (!stateObj) return;
    const currentValueFresh = Number(stateObj.state);
    const isNaNValue = Number.isNaN(currentValueFresh);
    const value = isNaNValue ? 0 : currentValueFresh;
    const step = (stateObj.attributes?.step as number) ?? 1;
    const direction = e.deltaY < 0 ? 1 : -1;
    const newValue = Math.max(TONE_MIN, Math.min(TONE_MAX, value + direction * step));
    this._handleToneChange(entityId, newValue);
  }

  private _onToneKnobKeyDown(e: KeyboardEvent, entityId: string, currentValue: number): void {
    if (!entityId || !this._config) return;
    const on = this._isOn;
    const balanceEntity = this._cachedBalanceEntity;
    const toneBypassApplies = entityId !== balanceEntity && this._cachedToneBypassOn;
    if (!on || toneBypassApplies) return;

    // Read current value from HA state (fresh), not from render-time closure
    const stateObj = this.hass?.states?.[entityId];
    if (!stateObj) return;
    const currentValueFresh = Number(stateObj.state);
    const isNaNValue = Number.isNaN(currentValueFresh);
    const value = isNaNValue ? 0 : currentValueFresh;
    const step = (stateObj.attributes?.step as number) ?? 1;

    let delta = 0;
    switch (e.key) {
      case "ArrowUp":
      case "ArrowRight":
        delta = step;
        break;
      case "ArrowDown":
      case "ArrowLeft":
        delta = -step;
        break;
      case "PageUp":
        delta = 5 * step;
        break;
      case "PageDown":
        delta = -5 * step;
        break;
      case "Home":
        this._handleToneChange(entityId, 0);
        e.preventDefault();
        return;
      case "End":
        this._handleToneChange(entityId, TONE_MAX);
        e.preventDefault();
        return;
      default:
        return;
    }
    e.preventDefault();
    const newValue = Math.max(TONE_MIN, Math.min(TONE_MAX, value + delta));
    this._handleToneChange(entityId, newValue);
  }

  private _renderVfdLine2(
    hass: HomeAssistant,
    on: boolean,
    toneBypassState: { state: string } | null | undefined,
    bassState: { state: string } | null | undefined,
    trebleState: { state: string } | null | undefined
  ) {
    if (!on) {
      return html`<div class="vfd-line2"></div>`;
    }
    const toneBypassOn = toneBypassState?.state === "on";
    const bass = bassState ? Number(bassState.state) : NaN;
    const treble = trebleState ? Number(trebleState.state) : NaN;
    const bassOk =
      bassState &&
      bassState.state !== "unavailable" &&
      bassState.state !== "unknown" &&
      !Number.isNaN(bass);
    const trebleOk =
      trebleState &&
      trebleState.state !== "unavailable" &&
      trebleState.state !== "unknown" &&
      !Number.isNaN(treble);

    if (toneBypassOn) {
      return html`<div class="vfd-line2 vfd-line2--center"><span class="vfd-tone">${localize(hass, "settings", "tone_bypass")}</span></div>`;
    }
    if (bassOk && trebleOk) {
      return html`
        <div class="vfd-line2">
          <span class="vfd-bass">BASS ${this._formatToneValue(bass)}</span>
          <span class="vfd-treble">TREB ${this._formatToneValue(treble)}</span>
        </div>
      `;
    }
    return html`<div class="vfd-line2 vfd-line2--center"><span class="vfd-ready">READY</span></div>`;
  }

  /** Render a compact Hi-Fi dimmer stepper (− value +) replacing the HA select. */
  private _renderDimmerSetting(
    label: string,
    stateObj: { state: string; attributes: Record<string, unknown> } | null,
    entityId: string | undefined
  ) {
    if (!stateObj || !entityId) return html``;
    const unavailable = stateObj.state === "unavailable" || stateObj.state === "unknown";
    const optionsRaw = stateObj.attributes?.options;
    const options = Array.isArray(optionsRaw) ? optionsRaw : [];
    const currentIndex = options.indexOf(stateObj.state);
    const unavailLabel = localize(this.hass, "card", "unavailable");
    const disabled = unavailable || !this._isOn || options.length === 0;
    // Allow navigation when current state is not in options (treat as unknown position)
    const canPrev = !disabled && (currentIndex > 0 || currentIndex === -1);
    const canNext = !disabled && (currentIndex >= 0 && currentIndex < options.length - 1 || currentIndex === -1);

    return html`
      <div class="setting-item dimmer-item ${unavailable ? "unavailable" : ""}">
        <div class="setting-label">${label}</div>
        <div class="dimmer-control" @keydown=${(e: KeyboardEvent) => this._onDimmerKeyDown(e, entityId)}>
          <button
            class="dimmer-btn"
            aria-label=${`${label} −`}
            ?disabled=${!canPrev}
            @click=${() => this._selectDimmer(entityId, "prev")}
          >−</button>
          <span class="setting-value">${unavailable ? unavailLabel : stateObj.state}</span>
          <button
            class="dimmer-btn"
            aria-label=${`${label} +`}
            ?disabled=${!canNext}
            @click=${() => this._selectDimmer(entityId, "next")}
          >+</button>
        </div>
      </div>
    `;
  }

  /** Send a dimmer option change (debounced to protect the single TCP connection). */
  private _selectDimmer(entityId: string, direction: "prev" | "next"): void {
    this._debounceSetting(entityId, () => {
      const stateObj = this.hass?.states?.[entityId];
      if (!stateObj) return;
      const optionsRaw = stateObj.attributes?.options;
      const options = Array.isArray(optionsRaw) ? optionsRaw : [];
      if (options.length === 0) return;
      const currentIndex = options.indexOf(stateObj.state);
      let targetIndex: number;
      if (currentIndex === -1) {
        targetIndex = direction === "prev" ? 0 : options.length - 1;
      } else {
        targetIndex = direction === "prev" ? currentIndex - 1 : currentIndex + 1;
      }
      if (targetIndex < 0 || targetIndex >= options.length) return;
      this._callSettingsService("select", "select_option", entityId, { option: options[targetIndex] });
    });
  }

  /** Handle keyboard navigation for dimmer stepper (ArrowLeft/Right). */
  private _onDimmerKeyDown(e: KeyboardEvent, entityId: string): void {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      this._selectDimmer(entityId, "next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      this._selectDimmer(entityId, "prev");
    }
  }

  static get styles() {
    return css`
      :host { display: block; }

      /* Theme presets via data-theme attribute */
      :host([data-theme="silver"]) {
        --rotel-bg: linear-gradient(145deg, #e8e8e8, #d0d0d0);
        --rotel-text: #1a1a1a;
        --rotel-text-muted: #555;
        --rotel-border: #bbb;
        --rotel-accent: #c9a227;
        --rotel-display-text: #c9a227;
        --rotel-button-color: #f0f0f0;
        --rotel-border-button: #ccc;
        --rotel-icon-color: #333;
        --rotel-display-bg: linear-gradient(135deg, #f5f5f5, #e0e0e0);
        --rotel-panel-bg: linear-gradient(135deg, #d4d4d4 0%, #b8b8b8 100%);
        --rotel-panel-text: #333;
        --rotel-settings-bg: linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%);
        --rotel-settings-border: #bbb;
        --tone-knob-positive: #1e90ff;
        --tone-knob-positive-glow: rgba(30, 144, 255, 0.85);
        --tone-knob-negative: #ff4444;
        --tone-knob-negative-glow: rgba(255, 68, 68, 0.85);
      }
      :host([data-theme="black"]) {
        --rotel-bg: linear-gradient(145deg, #1a1a1a, #0d0d0d);
        --rotel-text: #e0e0e0;
        --rotel-text-muted: #888;
        --rotel-border: #333;
        --rotel-accent: #c9a227;
        --rotel-display-text: #c9a227;
        --rotel-button-color: #2a2a2a;
        --rotel-border-button: #444;
        --rotel-icon-color: #cfcfcf;
        --rotel-display-bg: transparent;
        --rotel-panel-bg: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
        --rotel-panel-text: #e0e0e0;
        --rotel-settings-bg: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
        --rotel-settings-border: #333;
        --tone-knob-positive: #4da6ff;
        --tone-knob-positive-glow: rgba(77, 166, 255, 0.7);
        --tone-knob-negative: #ff6b6b;
        --tone-knob-negative-glow: rgba(255, 107, 107, 0.7);
      }
      :host([data-theme="champagne"]) {
        --rotel-bg: linear-gradient(145deg, #f5e6d3, #e8d4bc);
        --rotel-text: #2d2520;
        --rotel-text-muted: #6b5b4f;
        --rotel-border: #d4c4b0;
        --rotel-accent: #b8860b;
        --rotel-display-text: #b8860b;
        --rotel-button-color: #f0e0d0;
        --rotel-border-button: #d4c4b0;
        --rotel-icon-color: #4a3c30;
        --rotel-display-bg: linear-gradient(135deg, #faf0e6, #f0e0d0);
        --rotel-panel-bg: linear-gradient(135deg, #e8d4bc 0%, #dcc0a8 100%);
        --rotel-panel-text: #2d2520;
        --rotel-settings-bg: linear-gradient(135deg, #f5e6d3 0%, #e8d4bc 100%);
        --rotel-settings-border: #d4c4b0;
        --tone-knob-positive: #3a7bc8;
        --tone-knob-positive-glow: rgba(58, 123, 200, 0.8);
        --tone-knob-negative: #c0392b;
        --tone-knob-negative-glow: rgba(192, 57, 43, 0.8);
      }
      :host([data-theme="minimal"]) {
        --rotel-bg: var(--card-background-color, #ffffff);
        --rotel-text: var(--primary-text-color, #212121);
        --rotel-text-muted: var(--secondary-text-color, #757575);
        --rotel-border: var(--divider-color, #e0e0e0);
        --rotel-accent: var(--primary-color, #1976d2);
        --rotel-display-text: var(--primary-color, #1976d2);
        --rotel-button-color: var(--card-background-color, #ffffff);
        --rotel-border-button: var(--divider-color, #e0e0e0);
        --rotel-icon-color: var(--primary-text-color, #212121);
        --rotel-display-bg: transparent;
        --rotel-panel-bg: var(--card-background-color, #ffffff);
        --rotel-panel-text: var(--primary-text-color, #212121);
        --rotel-settings-bg: var(--card-background-color, #ffffff);
        --rotel-settings-border: var(--divider-color, #e0e0e0);
        --tone-knob-positive: var(--primary-color, #1976d2);
        --tone-knob-positive-glow: rgba(25, 118, 210, 0.6);
        --tone-knob-negative: var(--error-color, #d32f2f);
        --tone-knob-negative-glow: rgba(211, 47, 47, 0.6);
      }

      ha-card {
        background: var(--rotel-bg);
        color: var(--rotel-text);
        border: 1px solid var(--rotel-border);
        border-radius: 12px;
        padding: 16px;
        font-family: "Roboto", sans-serif;
      }
.wrap { display: flex; flex-direction: column; gap: 0.75rem; }
      .header { display: flex; justify-content: space-between; align-items: center; }
      .brand { font-size: 1.25rem; font-weight: 700; letter-spacing: 0.25rem; color: var(--rotel-accent, #c9a227); }
      .brand-group { display: flex; align-items: baseline; gap: 0.625rem; }
      .model { font-size: 0.75rem; letter-spacing: 1px; color: var(--rotel-text-muted, var(--secondary-text-color, #888)); }
      .header-controls {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .header .rotel-btn {
        width: 38px;
        height: 38px;
        min-width: 38px;
        min-height: 38px;
      }
      .header .rotel-btn ha-icon {
        width: 22px;
        height: 22px;
      }
      .header-controls .rotel-btn.power.on .power-icon { color: var(--success-color, green); filter: drop-shadow(0 0 6px rgba(0, 200, 0, 0.6)); }
      .header-controls .rotel-btn.power.off .power-icon { color: var(--error-color, red); filter: drop-shadow(0 0 6px rgba(200, 0, 0, 0.6)); }
      .header-controls .rotel-btn.mute.muted .mute-icon { color: #f5c518; filter: drop-shadow(0 0 6px rgba(255, 204, 0, 0.7)); }
      .header-controls .rotel-btn.mute:not(.muted) .mute-icon { color: var(--rotel-text-muted, #555); }
      .header-controls .rotel-btn[disabled] { opacity: 0.5; cursor: not-allowed; }
      .volume { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }

      /* Two-line VFD display imitating Rotel amplifiers (e.g. RA-1572) */
      .vfd-display {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        width: 100%;
        max-width: 380px;
        margin: 0 auto;
        box-sizing: border-box;
        background: #070a0d;
        border: 1px solid #141b23;
        border-radius: 6px;
        box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.9);
        padding: 0.5rem 0.75rem;
        min-height: 80px;
        color: #4deeea;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        font-size: 21px;
        font-weight: 500;
        letter-spacing: 2.5px;
        text-transform: uppercase;
        line-height: 1.3;
        position: relative;
        overflow: hidden;
      }
      .vfd-display::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 6px;
        pointer-events: none;
        z-index: 1;
        background-image: radial-gradient(circle, rgba(77, 238, 234, 0.10) 1px, transparent 1px);
        background-size: 8px 8px;
      }
      .vfd-line1,
      .vfd-line2 {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        width: 100%;
        gap: 16px;
        position: relative;
        z-index: 2;
      }
      .vfd-line2.vfd-line2--center {
        justify-content: center;
      }
      .vfd-source,
      .vfd-volume,
      .vfd-bass,
      .vfd-treble,
      .vfd-tone,
      .vfd-ready {
        text-shadow: 0 0 6px rgba(56, 217, 255, 0.65);
      }

      /* Display off / standby – fully extinguished dark glass, no text or glow */
      .vfd-display.off {
        background: #040709;
        border-color: #0c141c;
        color: #040709;
        text-shadow: none;
      }
      .vfd-display.off::after {
        background-image: none;
      }
      .vfd-display.off .vfd-line1,
      .vfd-display.off .vfd-line2 {
        visibility: hidden;
        opacity: 0;
        text-shadow: none;
      }

      /* Minimal theme – flat Home Assistant style without heavy shadows */
      :host([data-theme="minimal"]) .vfd-display {
        background: transparent;
        border: 1px solid var(--rotel-border, var(--divider-color, #e0e0e0));
        border-radius: 4px;
        box-shadow: none;
        background-image: none;
      }
      :host([data-theme="minimal"]) .vfd-display::after {
        background-image: none;
      }
      :host([data-theme="minimal"]) .vfd-display.off {
        background: transparent;
      }
      :host([data-theme="minimal"]) .vfd-source,
      :host([data-theme="minimal"]) .vfd-volume,
      :host([data-theme="minimal"]) .vfd-bass,
      :host([data-theme="minimal"]) .vfd-treble,
      :host([data-theme="minimal"]) .vfd-tone,
      :host([data-theme="minimal"]) .vfd-ready {
        color: var(--rotel-display-text, var(--primary-color, #1976d2));
        text-shadow: none;
      }
      input[type=range] { width: 100%; }
      input[type=range][disabled] { opacity: 0.4; cursor: not-allowed; }

      /* Rotary volume knob (Rotel RA-1572 style) */
      .knob {
        width: 108px;
        height: 108px;
        touch-action: none;
        cursor: ns-resize;
        user-select: none;
        -webkit-user-select: none;
        outline: none;
      }
      .knob:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 4px;
        border-radius: 50%;
      }
      .knob-svg { width: 100%; height: 100%; display: block; }
      .knob-ring-track {
        stroke: #0a1a2a;
        stroke-linecap: round;
        transform: rotate(135deg);
        transform-origin: 60px 60px;
      }
      .knob-ring-progress {
        stroke: #1e90ff;
        stroke-linecap: round;
        transform: rotate(135deg);
        transform-origin: 60px 60px;
        filter: drop-shadow(0 0 3px rgba(30, 144, 255, 0.85));
        transition: stroke-dasharray 0.08s linear;
      }
      .knob-body {
        stroke: var(--rotel-border, #999);
        stroke-width: 1;
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45));
      }
      .knob-mark { fill: var(--rotel-accent, #c9a227); }
      .knob.disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
      .knob.disabled .knob-ring-progress {
        stroke: #2a4a66;
        filter: none;
      }
      .knob.disabled .knob-mark { fill: var(--rotel-text-muted, #888); }

      /* Theme-specific knob metal gradients */
      :host([data-theme="black"]) {
        --knob-highlight: #4a4a4a;
        --knob-mid: #2a2a2a;
        --knob-low: #111111;
      }
      :host([data-theme="champagne"]) {
        --knob-highlight: #f7ead6;
        --knob-mid: #d8bd97;
        --knob-low: #a9895f;
      }
      :host([data-theme="minimal"]) {
        --knob-highlight: #ffffff;
        --knob-mid: #f0f0f0;
        --knob-low: #d0d0d0;
      }

      /* Rotel-style source selector panel */
      .rotel-panel {
        background: var(--rotel-panel-bg, linear-gradient(135deg, #d4d4d4 0%, #b8b8b8 100%));
        padding: 1.5rem;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.8),
                    inset 0 -1px 2px rgba(0, 0, 0, 0.2);
      }
      .source-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        row-gap: 1.25rem;
        column-gap: 0.625rem;
        justify-items: center;
      }
      .source-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.375rem;
      }
      .source-label {
        font-family: 'Arial', sans-serif;
        font-size: 0.625rem;
        font-weight: 700;
        color: var(--rotel-panel-text, #333);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
      }
      .source-led {
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 50%;
        background: var(--rotel-text-muted, #2a2a2a);
        box-shadow: inset 0 1px 2px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.4);
        transition: all 0.3s ease;
      }
      .source-item.active .source-led {
        background: #0078ff;
        box-shadow: 0 0 0.25rem #0078ff, 0 0 0.5rem #0078ff, inset 0 1px 2px rgba(255,255,255,0.8);
      }
      .rotel-btn {
        position: relative;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: 50%;
        border: none;
        outline: none;
        cursor: pointer;
        background: var(--rotel-button-color, linear-gradient(135deg, #fdfdfd 0%, #c3c3c3 100%));
        box-shadow: 0 0.25rem 0.3125rem rgba(0,0,0,0.3), inset 0 0.125rem 0.1875rem rgba(255,255,255,0.9), inset 0 -0.125rem 0.1875rem rgba(0,0,0,0.2);
        transition: transform 0.05s ease, box-shadow 0.05s ease;
      }
      .rotel-btn::before {
        content: '';
        position: absolute;
        top: -0.1875rem;
        left: -0.1875rem;
        right: -0.1875rem;
        bottom: -0.1875rem;
        border-radius: 50%;
        background: var(--rotel-border-button, linear-gradient(135deg, #999 0%, #e6e6e6 100%));
        z-index: -1;
        box-shadow: 0 1px 2px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.8);
      }
      .rotel-btn:active {
        transform: translateY(0.125rem);
        box-shadow: 0 1px 1px rgba(0,0,0,0.2), inset 0 0.1875rem 0.3125rem rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .rotel-btn[disabled] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .rotel-btn:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 2px;
      }
      .source-truncation {
        margin-top: 1rem;
        text-align: center;
        font-size: 0.75rem;
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
      }

      /* Settings panel */
      .settings-panel {
        background: var(--rotel-settings-bg, linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%));
        border: 1px solid var(--rotel-settings-border, var(--rotel-border, #333));
        border-radius: var(--ha-card-border-radius, 12px);
        padding: 1rem;
        margin-top: 0.5rem;
      }
      .settings-header {
        margin-bottom: 1rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid var(--rotel-border, #333);
      }
      .settings-title {
        font-size: 0.6875rem;
        font-weight: 700;
        letter-spacing: 2px;
        color: var(--rotel-accent, #c9a227);
        text-transform: uppercase;
      }
      .settings-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
        justify-items: center;
        gap: 16px;
      }
      .settings-row2 {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 1rem 1.5rem;
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--rotel-border, #333);
      }
      .setting-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.375rem;
      }
      .setting-label {
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
        text-transform: uppercase;
        text-align: center;
      }
      .setting-value {
        font-size: 1rem;
        font-weight: 300;
        color: var(--rotel-display-text, #c9a227);
        text-align: center;
      }
      .setting-item > * {
        width: 100%;
      }
      .setting-item.unavailable {
        opacity: 0.5;
        pointer-events: none;
      }
      .setting-item.unavailable .setting-value {
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
      }

      /* Dimmer stepper (Hi-Fi compact control) */
      .dimmer-control {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: auto;
      }
      .dimmer-control .setting-value {
        min-width: 3.5rem;
        text-align: center;
      }
      .dimmer-btn {
        width: 1.75rem;
        height: 1.75rem;
        min-width: 1.75rem;
        border-radius: 50%;
        border: none;
        outline: none;
        cursor: pointer;
        font-size: 0.875rem;
        line-height: 1;
        color: var(--rotel-icon-color, #333);
        background: var(--rotel-button-color, linear-gradient(135deg, #fdfdfd 0%, #c3c3c3 100%));
        box-shadow: 0 0.25rem 0.3125rem rgba(0,0,0,0.3), inset 0 0.125rem 0.1875rem rgba(255,255,255,0.9), inset 0 -0.125rem 0.1875rem rgba(0,0,0,0.2);
        transition: transform 0.05s ease, box-shadow 0.05s ease;
      }
      .dimmer-btn:active {
        transform: translateY(0.125rem);
        box-shadow: 0 1px 1px rgba(0,0,0,0.2), inset 0 0.1875rem 0.3125rem rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .dimmer-btn[disabled] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .dimmer-btn:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 2px;
      }

      /* SPEAKERS A/B block – compact panel matching the source selector */
      .speakers-block {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.5rem;
        padding: 1rem 1.5rem;
        background: var(--rotel-panel-bg, linear-gradient(135deg, #d4d4d4 0%, #b8b8b8 100%));
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.8),
                    inset 0 -1px 2px rgba(0, 0, 0, 0.2);
      }
      .speakers-label {
        font-family: 'Arial', sans-serif;
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 2px;
        color: var(--rotel-panel-text, #333);
        text-transform: uppercase;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
      }
      .speakers-buttons {
        display: flex;
        gap: 1.5rem;
      }
      .speaker-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.375rem;
      }
      .speaker-item .source-label,
      .speaker-item .source-led {
        pointer-events: none;
      }
      .speaker-item.active .source-led {
        background: #0078ff;
        box-shadow: 0 0 0.25rem #0078ff, 0 0 0.5rem #0078ff, inset 0 1px 2px rgba(255,255,255,0.8);
      }
      .speaker-btn {
        flex-shrink: 0;
      }

      /* Tone knobs (Bass/Treble/Balance) */
      .tone-knob-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
      }
      .tone-knob-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
      }
      .tone-knob {
        width: 64px;
        height: 64px;
        touch-action: none;
        cursor: ns-resize;
        user-select: none;
        -webkit-user-select: none;
        outline: none;
      }
      .tone-knob:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 4px;
        border-radius: 50%;
      }
      .tone-knob.disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
      .tone-knob-svg { width: 100%; height: 100%; display: block; }
      .tone-knob-track {
        stroke: #0a1a2a;
        stroke-linecap: round;
      }
      .tone-knob-value-arc {
        stroke-linecap: round;
        filter: drop-shadow(0 0 3px var(--tone-knob-positive-glow, rgba(30, 144, 255, 0.85)));
        transition: stroke-dasharray 0.08s linear;
      }
      .tone-knob-value-arc.positive {
        stroke: var(--tone-knob-positive, #1e90ff); /* Blue for positive (boost) */
      }
      .tone-knob-value-arc.negative {
        stroke: var(--tone-knob-negative, #ff4444); /* Red for negative (cut) */
        filter: drop-shadow(0 0 3px var(--tone-knob-negative-glow, rgba(255, 68, 68, 0.85)));
      }
      .tone-knob-body {
        stroke: var(--rotel-border, #999);
        stroke-width: 1;
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45));
      }
      .tone-knob-mark { fill: var(--rotel-accent, #c9a227); }
      .tone-knob.disabled .tone-knob-value-arc {
        filter: none;
        opacity: 0.5;
      }
      .tone-knob.disabled .tone-knob-mark { fill: var(--rotel-text-muted, #888); }
      .tone-knob-label {
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
        text-transform: uppercase;
        text-align: center;
      }
      .tone-knob-value {
        font-size: 1rem;
        font-weight: 500;
        color: var(--rotel-display-text, #c9a227);
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        text-align: center;
      }

      /* Tone Bypass button */
      .tone-bypass-wrapper {
        display: flex;
        justify-content: center;
      }
      .tone-bypass-btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        border: none;
        outline: none;
        cursor: pointer;
        background: var(--rotel-button-color, linear-gradient(135deg, #fdfdfd 0%, #c3c3c3 100%));
        box-shadow: 0 2px 4px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.9), inset 0 -1px 2px rgba(0,0,0,0.1);
        font-family: 'Arial', sans-serif;
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--rotel-panel-text, #333);
        text-transform: uppercase;
        transition: transform 0.05s ease, box-shadow 0.05s ease;
      }
      .tone-bypass-btn::before {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        border-radius: 6px;
        background: var(--rotel-border-button, linear-gradient(135deg, #999 0%, #e6e6e6 100%));
        z-index: -1;
        box-shadow: 0 1px 2px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.8);
      }
      .tone-bypass-btn:active {
        transform: translateY(0.125rem);
        box-shadow: 0 1px 1px rgba(0,0,0,0.2), inset 0 2px 4px rgba(0,0,0,0.3), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .tone-bypass-btn[disabled] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .tone-bypass-btn:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 2px;
      }
      .tone-bypass-btn.active {
        background: linear-gradient(135deg, #e0e0e0 0%, #b0b0b0 100%);
        box-shadow: inset 0 2px 4px rgba(0,0,0,0.3), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .tone-bypass-led {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--rotel-text-muted, #2a2a2a);
        box-shadow: inset 0 1px 2px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.4);
        transition: all 0.3s ease;
      }
      .tone-bypass-btn.active .tone-bypass-led {
        background: #0078ff;
        box-shadow: 0 0 0.25rem #0078ff, 0 0 0.5rem #0078ff, inset 0 1px 2px rgba(255,255,255,0.8);
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rotel-amplifier-card": RotelAmplifierCard;
  }
}

(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: "rotel-amplifier-card",
  name: "Rotel Amplifier Card",
  description: "Hi-Fi card for Rotel amplifier",
});
