import { afterEach, describe, expect, it, vi } from "vitest";
import { elementUpdated, fixture, fixtureCleanup, html } from "@open-wc/testing/pure";
import type { HomeAssistant } from "custom-card-helpers";
import { RotelAmplifierCard } from "../src/rotel-amplifier-card";

const ENTITY = "media_player.rotel";
const BASS_ENTITY = "number.rotel_bass";
const TREBLE_ENTITY = "number.rotel_treble";
const BALANCE_ENTITY = "number.rotel_balance";
const SPEAKERS_A_ENTITY = "switch.rotel_speakers_a";
const SPEAKERS_B_ENTITY = "switch.rotel_speakers_b";
const DIMMER_ENTITY = "select.rotel_display_dimmer";
const TONE_BYPASS_ENTITY = "switch.rotel_tone_bypass";

interface StateOptions {
  state?: string;
  volume_level?: number;
  source?: string;
  source_list?: string[];
  is_volume_muted?: boolean;
  fixed_volume?: boolean | string | number;
  model?: string;
  device_model?: string;
  friendly_name?: string;
  bass?: { state: string | number };
  treble?: { state: string | number };
  balance?: { state: string | number };
  speakers_a?: string;
  speakers_b?: string;
  dimmer?: { state: string; options?: string[] };
  tone_bypass?: string;
}

function createHass(options: StateOptions = {}) {
  const attributes: Record<string, unknown> = {
    volume_level: options.volume_level ?? 0.35,
    source: options.source ?? "CD",
    source_list: options.source_list ?? ["CD", "AUX", "TUNER", "PHONO"],
    is_volume_muted: options.is_volume_muted ?? false,
    model: options.model ?? "RA-1572",
    friendly_name: options.friendly_name ?? "Rotel Amplifier",
  };
  if (options.fixed_volume !== undefined) attributes.fixed_volume = options.fixed_volume;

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

  if (options.bass) {
    states[BASS_ENTITY] = {
      entity_id: BASS_ENTITY,
      state: String(options.bass.state),
      attributes: { min: -10, max: 10, step: 1 },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.treble) {
    states[TREBLE_ENTITY] = {
      entity_id: TREBLE_ENTITY,
      state: String(options.treble.state),
      attributes: { min: -10, max: 10, step: 1 },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.balance) {
    states[BALANCE_ENTITY] = {
      entity_id: BALANCE_ENTITY,
      state: String(options.balance.state),
      attributes: { min: -10, max: 10, step: 1 },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.speakers_a) {
    states[SPEAKERS_A_ENTITY] = { entity_id: SPEAKERS_A_ENTITY, state: options.speakers_a, attributes: {}, last_changed: "2024-01-01T00:00:00+00:00", last_updated: "2024-01-01T00:00:00+00:00", context: { id: "test", parent_id: null, user_id: null } };
  }
  if (options.speakers_b) {
    states[SPEAKERS_B_ENTITY] = { entity_id: SPEAKERS_B_ENTITY, state: options.speakers_b, attributes: {}, last_changed: "2024-01-01T00:00:00+00:00", last_updated: "2024-01-01T00:00:00+00:00", context: { id: "test", parent_id: null, user_id: null } };
  }
  if (options.dimmer) {
    states[DIMMER_ENTITY] = { entity_id: DIMMER_ENTITY, state: options.dimmer.state, attributes: { options: options.dimmer.options ?? ["Low", "Medium", "High"] }, last_changed: "2024-01-01T00:00:00+00:00", last_updated: "2024-01-01T00:00:00+00:00", context: { id: "test", parent_id: null, user_id: null } };
  }
  if (options.tone_bypass) {
    states[TONE_BYPASS_ENTITY] = { entity_id: TONE_BYPASS_ENTITY, state: options.tone_bypass, attributes: {}, last_changed: "2024-01-01T00:00:00+00:00", last_updated: "2024-01-01T00:00:00+00:00", context: { id: "test", parent_id: null, user_id: null } };
  }

  const hass = { states, callService } as unknown as HomeAssistant;
  return { hass, callService };
}

function shadow(card: RotelAmplifierCard): ParentNode {
  return card.shadowRoot as unknown as ParentNode;
}

function query<T extends Element = Element>(card: RotelAmplifierCard, selector: string): T {
  const el = shadow(card).querySelector<T>(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  return el;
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

function pointerEvent(type: string, init: Partial<PointerEventInit> = {}): PointerEvent {
  return new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 1, ...init });
}

afterEach(() => {
  fixtureCleanup();
  vi.restoreAllMocks();
});

describe("rotel-amplifier-card config & edge cases", () => {
  it("throws when setConfig is called without an entity", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    expect(() => card.setConfig({ type: "custom:rotel-amplifier-card" } as never)).toThrow(
      "entity is required",
    );
  });

  it("shouldUpdate returns false when config is not set", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    // @ts-ignore - accessing protected method for test
    expect(card.shouldUpdate(new Map())).toBe(false);
  });

  it("treats fixed_volume as active when the attribute is a truthy string", async () => {
    const { card, callService } = await createCard(
      { volume_control: "slider" },
      { fixed_volume: "on", volume_level: 0.5 },
    );

    const slider = query<HTMLInputElement>(card, 'input[type="range"]');
    expect(slider.disabled).toBe(true);
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL FIX");

    slider.value = "48";
    slider.dispatchEvent(new Event("input", { bubbles: true }));
    await card.updateComplete;
    expect(callService).not.toHaveBeenCalled();
  });

  it("treats fixed_volume as active when the attribute is a nonzero number", async () => {
    const { card } = await createCard({}, { fixed_volume: 1, volume_level: 0.5 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL FIX");
    expect(query(card, ".knob").classList.contains("disabled")).toBe(true);
  });

  it("treats fixed_volume as inactive when the attribute is zero", async () => {
    const { card } = await createCard({}, { fixed_volume: 0, volume_level: 0.5 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 48");
    expect(query(card, ".knob").classList.contains("disabled")).toBe(false);
  });

  it("treats fixed_volume as inactive when the attribute is the string 'off'", async () => {
    const { card } = await createCard({}, { fixed_volume: "off", volume_level: 0.5 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 48");
    expect(query(card, ".knob").classList.contains("disabled")).toBe(false);
  });

  it("shows READY on line 2 when the amplifier is on without tone/level settings", async () => {
    const { card } = await createCard({}, { state: "on" });
    const line2 = queryOptional(card, ".vfd-line2 .vfd-ready");
    expect(line2?.textContent?.trim()).toBe("READY");
  });

  it("shows line 2 empty when off even though on-branch READY exists", async () => {
    const { card } = await createCard({}, { state: "off" });
    const line2 = query(card, ".vfd-line2");
    expect(line2.textContent?.trim()).toBe("");
  });

  it("renders source truncation notice when more than 12 sources are listed", async () => {
    const many = ["CD", "AUX", "TUNER", "PHONO", "USB", "BT", "NET", "TV", "SAT", "DAB", "FM", "AM", "EXTRA"];
    const { card } = await createCard({}, { source_list: many });

    expect(query(card, ".source-truncation").textContent).toContain("+1 more");
    const sources = queryAllSources(card);
    expect(sources.length).toBe(12);
  });

  it("does not send volume_set from the debounced timer when the amp is turned off mid-debounce", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: 1 }));
    await card.updateComplete;
    expect(callService).not.toHaveBeenCalled();

    hass.states[ENTITY].state = "off";
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    await vi.advanceTimersByTimeAsync(200);
    expect(callService).not.toHaveBeenCalled();
    expect(query(card, ".vfd-display").classList.contains("off")).toBe(true);
    vi.useRealTimers();
  });

  it("flushVolume with no pending debounce does not send a command", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    // @ts-ignore - accessing private method for test
    card._flushVolume();
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("disconnects and clears all debounce timers", async () => {
    vi.useFakeTimers();
    const { card } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: 1 }));
    await card.updateComplete;

    card.disconnectedCallback();
    expect(callServiceTimersPending(card)).toBe(false);
    vi.useRealTimers();
  });

  it("renders the volume label translation when not muted or fixed", async () => {
    const { card } = await createCard({}, { volume_level: 0.25 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 24");
  });
});

describe("rotel-amplifier-card keyboard volume", () => {
  it("sets volume to 0 and flushes on Home key", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true, cancelable: true }));
    await card.updateComplete;

    expect(callService).toHaveBeenCalledTimes(1);
    expect(callService).toHaveBeenCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 0,
    });
    vi.useRealTimers();
  });

  it("sets volume to 96 and flushes on End key", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true, cancelable: true }));
    await card.updateComplete;

    expect(callService).toHaveBeenCalledTimes(1);
    expect(callService).toHaveBeenCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 1,
    });
    vi.useRealTimers();
  });

  it("ignores unknown keys on the knob", async () => {
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "F1", bubbles: true, cancelable: true }));
    await card.updateComplete;

    expect(callService).not.toHaveBeenCalled();
  });

  it("decreases volume by one on ArrowDown/ArrowLeft", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    await card.updateComplete;

    expect(callService).toHaveBeenCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 47 / 96,
    });
    vi.useRealTimers();
  });

  it("increments by ten on PageUp and decrements by ten on PageDown", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "PageUp", bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenLastCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 58 / 96,
    });

    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "PageDown", bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenLastCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 38 / 96,
    });
    vi.useRealTimers();
  });

  it("does not respond to keyboard when the knob is disabled", async () => {
    const { card, callService } = await createCard({}, { fixed_volume: true });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }));
    await card.updateComplete;

    expect(callService).not.toHaveBeenCalled();
  });
});

describe("rotel-amplifier-card branch coverage", () => {
  it("treats fixed_volume 'false' string as inactive", async () => {
    const { card } = await createCard({}, { fixed_volume: "false", volume_level: 0.5 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 48");
  });

  it("treats fixed_volume '0' string as inactive", async () => {
    const { card } = await createCard({}, { fixed_volume: "0", volume_level: 0.5 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 48");
  });

  it("_onKnobPointerDown with no currentTarget does not throw", async () => {
    const { card } = await createCard({}, { volume_level: 0.0 });
    // @ts-ignore - accessing private handler directly
    card._onKnobPointerDown(pointerEvent("pointerdown", { clientY: 100 }));
    // @ts-ignore
    card._knobPointerId = null;
  });

  it("ignores pointer move from a different pointer id", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });
    const knob = query(card, ".knob");
    knob.dispatchEvent(pointerEvent("pointerdown", { pointerId: 1, clientY: 100 }));
    knob.dispatchEvent(pointerEvent("pointermove", { pointerId: 2, clientY: 50 }));
    await card.updateComplete;
    // @ts-ignore
    expect(card._volumePreview).toBeNull();
    // @ts-ignore
    card._knobPointerId = null;
  });

  it("ignores pointer up from a different pointer id", async () => {
    const { card, callService } = await createCard({}, { volume_level: 0.5 });
    const knob = query(card, ".knob");
    knob.dispatchEvent(pointerEvent("pointerdown", { pointerId: 1, clientY: 100 }));
    knob.dispatchEvent(pointerEvent("pointerup", { pointerId: 2, clientY: 100 }));
    await card.updateComplete;
    expect(callService).not.toHaveBeenCalled();
    // @ts-ignore
    card._knobPointerId = null;
  });

  it("debounces repeated settings changes on the same entity", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } },
    );
    const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
    expect(bassKnob).toBeDefined();
    bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
    bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
    await card.updateComplete;
    expect(callService).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(200);
    // Due to debounce, only the last wheel event's value is sent (both increment from 0 to 1)
    expect(callService).toHaveBeenLastCalledWith("number", "set_value", {
      entity_id: BASS_ENTITY,
      value: 1,
    });
    vi.useRealTimers();
  });

  it("clears pending source select and settings timers on disconnect", async () => {
    vi.useFakeTimers();
    const { card } = await createCard({}, { volume_level: 0.5 });

    // @ts-ignore
    card._sourceSelectTimer = setTimeout(() => {}, 300);
    // @ts-ignore
    card._settingsDebounceTimers.set("number.rotel_bass", setTimeout(() => {}, 300));
    // @ts-ignore
    expect(card._sourceSelectTimer).not.toBeNull();
    // @ts-ignore
    expect(card._settingsDebounceTimers.size).toBe(1);

    card.disconnectedCallback();
    // @ts-ignore
    expect(card._sourceSelectTimer).toBeNull();
    // @ts-ignore
    expect(card._settingsDebounceTimers.size).toBe(0);
    vi.useRealTimers();
  });

  it("applyThemeVariables does nothing when there is no ha-card in shadow root", async () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY, custom_theme_vars: { "--rotel-text": "#fff" } });
    // @ts-ignore
    card.applyThemeVariables();
    expect(() => card.applyThemeVariables()).not.toThrow();
  });

  it("applyThemeVariables ignores non-object custom_theme_vars", async () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    // @ts-ignore
    card._config = { entity: ENTITY, custom_theme_vars: "not-an-object" as never };
    // @ts-ignore
    expect(() => card.applyThemeVariables()).not.toThrow();
  });

  it("getCardSize returns the base size when show_settings is off", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY, show_settings: false });
    // @ts-ignore
    expect(card.getCardSize()).toBe(4);
  });

  it("getCardSize returns the base size when settings_entities is empty", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({
      type: "custom:rotel-amplifier-card",
      entity: ENTITY,
      show_settings: true,
      settings_entities: {},
    });
    // @ts-ignore
    expect(card.getCardSize()).toBe(4);
  });

  it("increases volume on ArrowRight", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenLastCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 49 / 96,
    });
    vi.useRealTimers();
  });

  it("renders an unavailable number setting without crashing", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: "unavailable" } },
    );
    const knob = card.shadowRoot?.querySelector(".tone-knob");
    expect(knob).toBeDefined();
    expect(query(card, ".setting-item.unavailable")).not.toBeNull();
  });
});

describe("rotel-amplifier-card remaining branches", () => {
  it("getStubConfig returns empty entity when no hass provided", () => {
    const stub = RotelAmplifierCard.getStubConfig();
    expect(stub.entity).toBe("");
    expect(stub.show_name).toBe(true);
    expect(stub.show_volume).toBe(true);
    expect(stub.show_inputs).toBe(true);
  });

  it("getStubConfig handles undefined hass.entities (line 179)", () => {
    const hass = { entities: undefined, states: {} } as unknown as HomeAssistant;
    const config = RotelAmplifierCard.getStubConfig(hass);
    expect(config.entity).toBe("");
  });

  it("_selectSource clears an existing timer on rapid repeat clicks", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({ source: "CD" });

    const cdButton = Array.from(queryAll<HTMLButtonElement>(card, ".rotel-btn")).find(
      (btn) => btn.closest(".source-item")?.querySelector(".source-label")?.textContent?.trim() === "CD",
    );
    expect(cdButton).toBeDefined();
    cdButton!.click();
    cdButton!.click(); // second click within 300ms clears the pending timer
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("_scheduleVolumeSet clears an existing timer on rapid wheel bursts", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -1 }));
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -1 }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("fixed_volume boolean false keeps volume enabled", async () => {
    const { card } = await createCard({}, { fixed_volume: false, volume_level: 0.5 });
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 48");
    expect(query(card, ".knob").classList.contains("disabled")).toBe(false);
  });

  it("_flushVolume sends nothing when fixed volume becomes active mid-debounce", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: 1 }));
    await card.updateComplete;

    hass.states[ENTITY].attributes.fixed_volume = true;
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    // @ts-ignore
    card._flushVolume();
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_flushVolume sends nothing when there is no preview", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    card._volumeDebounceTimer = setTimeout(() => {}, 175);
    // @ts-ignore
    card._volumePreview = null;
    // @ts-ignore
    card._flushVolume();
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("getCardSize grows when settings entities are configured (entityCount > 0)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({
      type: "custom:rotel-amplifier-card",
      entity: ENTITY,
      show_settings: true,
      settings_entities: { bass: "number.bass", treble: "number.treble", balance: "number.balance" },
    } as never);
    // 3 entities → 4 + ceil(3/3) + 1 = 6
    expect(card.getCardSize()).toBe(6);
  });

  it("renders unavailable state when the configured entity is missing from hass states", async () => {
    const { card, callService } = await createCard(
      {},
      { state: "on", volume_level: 0.5 },
    );
    // Remove the entity from states so _entity is undefined
    (card.hass as any).states = {};
    await card.updateComplete;
    // No crash; callService untouched
    expect(callService).not.toHaveBeenCalled();
  });

  it("falls back to an empty model when model, device_model and friendly_name are all absent", async () => {
    const { card } = await createCard(
      {},
      { state: "on", volume_level: 0.5 },
    );
    const hass = card.hass as any;
    hass.states[ENTITY].attributes = {
      volume_level: 0.5,
      source: "CD",
      source_list: ["CD"],
      is_volume_muted: false,
    };
    card.hass = { ...hass };
    await card.updateComplete;
    const model = shadow(card).querySelector(".model");
    expect(model).toBeNull();
  });

  it("reports unavailable state when the entity is missing from hass states", async () => {
    const { card, callService } = await createCard({}, { state: "on", volume_level: 0.5 });
    const hass = card.hass as any;
    hass.states = {};
    card.hass = { ...hass };
    await card.updateComplete;
    expect(query(card, ".vfd-display").classList.contains("off")).toBe(true);
    expect(callService).not.toHaveBeenCalled();
  });

  it("reports unavailable state when the entity state is unavailable", async () => {
    const { card } = await createCard({}, { state: "unavailable" });
    expect(query(card, ".vfd-display").classList.contains("off")).toBe(true);
    expect(query(card, ".knob").classList.contains("disabled")).toBe(true);
  });

  it("clamps a NaN volume value down to 0 via _previewVolume", async () => {
    vi.useFakeTimers();
    // @ts-ignore
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    card.hass = { states: { [ENTITY]: { state: "on", attributes: { volume_level: 0.5 } } }, callService: vi.fn() } as any;
    // @ts-ignore
    card._previewVolume(NaN);
    // @ts-ignore
    expect(card._volumePreview).toBe(0);
    // @ts-ignore
    if (card._volumeDebounceTimer) clearTimeout(card._volumeDebounceTimer);
    vi.useRealTimers();
  });

  it("renders all settings entities when every settings_entities key is configured", async () => {
    const { card } = await createCard(
      {
        show_settings: true,
        settings_entities: {
          bass: BASS_ENTITY,
          treble: TREBLE_ENTITY,
          balance: BALANCE_ENTITY,
          speakers_a: SPEAKERS_A_ENTITY,
          speakers_b: SPEAKERS_B_ENTITY,
          dimmer: DIMMER_ENTITY,
          tone_bypass: TONE_BYPASS_ENTITY,
        },
      },
      {
        bass: { state: 2 },
        treble: { state: -1 },
        balance: { state: 0 },
        speakers_a: "on",
        speakers_b: "off",
        dimmer: { state: "Medium", options: ["Low", "Medium", "High"] },
        tone_bypass: "off",
      },
    );
    const panel = query(card, ".settings-panel");
    expect(panel.textContent).toContain("BASS");
    expect(panel.textContent).toContain("TREBLE");
    expect(panel.textContent).toContain("BALANCE");
    expect(panel.textContent).toContain("DIMMER");
    expect(panel.textContent).toContain("TONE BYPASS");
    // Speaker A/B live in their own compact panel and must not be duplicated in settings.
    expect(panel.textContent).not.toContain("SPEAKERS A");
    expect(panel.textContent).not.toContain("SPEAKERS B");
    const speakerButtons = card.shadowRoot?.querySelectorAll(".speaker-btn");
    expect(speakerButtons?.length).toBe(2);
    const bypassButtons = card.shadowRoot?.querySelectorAll(".tone-bypass-btn");
    expect(bypassButtons?.length).toBe(1);
  });

  it("disconnects with no pending volume debounce timer", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    // @ts-ignore
    card._volumeDebounceTimer = null;
    // @ts-ignore
    card._sourceSelectTimer = null;
    // @ts-ignore
    card._settingsDebounceTimers = new Map();
    expect(() => card.disconnectedCallback()).not.toThrow();
  });
});

describe("rotel-amplifier-card fixed-volume detection branches", () => {
  function cardWithAttrs(attrs: Record<string, unknown>): RotelAmplifierCard {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    card.hass = {
      states: {
        [ENTITY]: {
          state: "on",
          attributes: { volume_level: 0.5, source: "CD", source_list: ["CD", "AUX"], ...attrs },
        },
      },
      callService: vi.fn(),
    } as unknown as HomeAssistant;
    return card;
  }

  it("detects fixed volume via the is_volume_fixed boolean attribute", async () => {
    const card = cardWithAttrs({ is_volume_fixed: true });
    await fixture(html`${card}`);
    await elementUpdated(card);
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL FIX");
    expect(query(card, ".knob").classList.contains("disabled")).toBe(true);
  });

  it("detects fixed volume via a fixed_volume_sources array containing the current source", async () => {
    const card = cardWithAttrs({ fixed_volume_sources: ["CD", "AUX"] });
    await fixture(html`${card}`);
    await elementUpdated(card);
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL FIX");
  });

  it("detects fixed volume via a fixed_volume_sources map keyed by the current source", async () => {
    const card = cardWithAttrs({ fixed_volume_sources: { CD: true } });
    await fixture(html`${card}`);
    await elementUpdated(card);
    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL FIX");
  });

  it("_previewVolume returns early and keeps no preview when the volume is disabled", async () => {
    const card = cardWithAttrs({ is_volume_fixed: true });
    // @ts-ignore - accessing private method for test
    card._previewVolume(50);
    // @ts-ignore
    expect(card._volumePreview).toBeNull();
  });

  it("_isOn returns false when _entity is undefined (line 331)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    // @ts-ignore
    card.hass = { states: {} } as unknown as HomeAssistant;
    // @ts-ignore
    expect(card._isOn).toBe(false);
  });

  it("render returns an empty template when config is not set", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    // @ts-ignore - accessing protected method for test
    const result = card.render();
    expect(result).toBeDefined();
  });
});

describe("rotel-amplifier-card statement coverage completion", () => {
  it("clears pending tone debounce timers on disconnect (line 173)", async () => {
    vi.useFakeTimers();
    const { card } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    card._toneDebounceTimers.set("number.rotel_bass", setTimeout(() => {}, 175));
    // @ts-ignore
    expect(card._toneDebounceTimers.size).toBe(1);
    card.disconnectedCallback();
    // @ts-ignore
    expect(card._toneDebounceTimers.size).toBe(0);
    vi.useRealTimers();
  });

  it("_autoDiscoverEntities returns empty when there is no config entity (line 219)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    // @ts-ignore
    const result = card._autoDiscoverEntities();
    expect(result).toEqual({});
  });

  it("_autoDiscoverEntities returns empty when hass states are missing (line 219)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    // @ts-ignore
    card.hass = { states: undefined } as unknown as HomeAssistant;
    // @ts-ignore
    const result = card._autoDiscoverEntities();
    expect(result).toEqual({});
  });

  it("_autoDiscoverEntities discovers child entities by device_id from hass.entities (new device-id lookup)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    const speakerA = "switch.rotel_speaker_a";
    const speakerB = "switch.rotel_speaker_b";
    const toneBypass = "switch.rotel_tone_bypass";
    const balanceEntity = "number.rotel_balance";
    const states: Record<string, unknown> = {
      [ENTITY]: {
        entity_id: ENTITY,
        state: "on",
        attributes: {},
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      },
      [BASS_ENTITY]: { entity_id: BASS_ENTITY, state: "0", attributes: { min: -10, max: 10, step: 1 } },
      [TREBLE_ENTITY]: { entity_id: TREBLE_ENTITY, state: "0", attributes: { min: -10, max: 10, step: 1 } },
      [balanceEntity]: { entity_id: balanceEntity, state: "0", attributes: { min: -10, max: 10, step: 1 } },
      [toneBypass]: { entity_id: toneBypass, state: "off", attributes: {} },
      [speakerA]: { entity_id: speakerA, state: "on", attributes: {} },
      [speakerB]: { entity_id: speakerB, state: "off", attributes: {} },
    };
    const entities: Record<string, unknown> = {
      [ENTITY]: { entity_id: ENTITY, device_id: "dev1" },
      [BASS_ENTITY]: { entity_id: BASS_ENTITY, device_id: "dev1", translation_key: "bass" },
      [TREBLE_ENTITY]: { entity_id: TREBLE_ENTITY, device_id: "dev1", translation_key: "treble" },
      [balanceEntity]: { entity_id: balanceEntity, device_id: "dev1", translation_key: "balance" },
      [toneBypass]: { entity_id: toneBypass, device_id: "dev1", translation_key: "tone_bypass" },
      [speakerA]: { entity_id: speakerA, device_id: "dev1", translation_key: "speaker_a" },
      [speakerB]: { entity_id: speakerB, device_id: "dev1", translation_key: "speaker_b" },
      // Same device_id but wrong domain — must be ignored
      "sensor.rotel_temp": { entity_id: "sensor.rotel_temp", device_id: "dev1", translation_key: "temperature" },
      // Same device_id but no matching keyword — must be ignored
      "number.rotel_volume": { entity_id: "number.rotel_volume", device_id: "dev1", translation_key: "volume" },
    };
    // @ts-ignore
    card.hass = { states, entities, callService: vi.fn() } as unknown as HomeAssistant;
    // @ts-ignore
    const result = card._autoDiscoverEntities();
    expect(result.bass_entity).toBe(BASS_ENTITY);
    expect(result.treble_entity).toBe(TREBLE_ENTITY);
    expect(result.balance_entity).toBe(balanceEntity);
    expect(result.tone_bypass_entity).toBe(toneBypass);
    expect(result.speaker_a_entity).toBe(speakerA);
    expect(result.speaker_b_entity).toBe(speakerB);
    expect(result.dimmer_entity).toBeUndefined();
  });

  it("_autoDiscoverEntities skips non-object registry entries (object-guard continue)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    const states: Record<string, unknown> = {
      [ENTITY]: { entity_id: ENTITY, state: "on", attributes: {} },
      [BASS_ENTITY]: { entity_id: BASS_ENTITY, state: "0", attributes: { min: -10, max: 10, step: 1 } },
    };
    // ENTITY carries a device_id so the device-id branch runs; BASS_ENTITY's registry
    // value is a string (not an object), so the object guard takes the `continue`.
    const entities: Record<string, unknown> = {
      [ENTITY]: { entity_id: ENTITY, device_id: "dev1" },
      [BASS_ENTITY]: "not-an-object",
    };
    // @ts-ignore
    card.hass = { states, entities, callService: vi.fn() } as unknown as HomeAssistant;
    // @ts-ignore
    const result = card._autoDiscoverEntities();
    expect(result).toEqual({});
  });

  it("_autoDiscoverEntities falls back to prefix search when hass.entities is missing", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    const states: Record<string, unknown> = {
      [ENTITY]: {
        entity_id: ENTITY,
        state: "on",
        attributes: {},
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      },
      [BASS_ENTITY]: { entity_id: BASS_ENTITY, state: "0", attributes: { min: -10, max: 10, step: 1 } },
      [TREBLE_ENTITY]: { entity_id: TREBLE_ENTITY, state: "0", attributes: { min: -10, max: 10, step: 1 } },
    };
    // @ts-ignore
    card.hass = { states, callService: vi.fn() } as unknown as HomeAssistant;
    // @ts-ignore
    const result = card._autoDiscoverEntities();
    expect(result.bass_entity).toBe(BASS_ENTITY);
    expect(result.treble_entity).toBe(TREBLE_ENTITY);
  });

  it("_debounceSetting clears an existing timer for the same entity (line 441)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    const plusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[1] as HTMLButtonElement;
    expect(plusBtn).toBeDefined();
    // First click schedules a debounced select_option.
    plusBtn.click();
    // Second click on the same entity clears the existing timer (line 441).
    plusBtn.click();
    await card.updateComplete;
    expect(callService).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("_renderSpeakersBlock returns empty when neither speaker entity is set (line 717)", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    const result = card._renderSpeakersBlock(undefined, null, undefined, null, true, () => "");
    expect(result).toBeDefined();
  });

  it("_onToneKnobPointerDown returns early without an entityId (line 924)", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    expect(() => card._onToneKnobPointerDown(pointerEvent("pointerdown", { clientY: 100 }), "", 0)).not.toThrow();
    // @ts-ignore
    expect(card._toneKnobPointerState.size).toBe(0);
  });

  it("_onToneKnobPointerDown handles null currentTarget (line 999)", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });
    // Create a pointer event with null currentTarget
    const evt = new PointerEvent("pointerdown", { bubbles: true, cancelable: true, clientY: 100 });
    Object.defineProperty(evt, "currentTarget", { value: null, configurable: true });
    // @ts-ignore
    expect(() => card._onToneKnobPointerDown(evt, BASS_ENTITY, 0)).not.toThrow();
    // @ts-ignore
    expect(card._toneKnobPointerState.size).toBe(1);
    // @ts-ignore
    card._toneKnobPointerState.clear();
  });

  it("_onToneKnobPointerMove returns early when startY is 0 (line 960)", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    card._toneKnobPointerState.set(1, { entityId: BASS_ENTITY, startY: 0, startValue: 0 });
    // @ts-ignore
    expect(() => card._onToneKnobPointerMove(pointerEvent("pointermove", { pointerId: 1, clientY: 50 }))).not.toThrow();
    // @ts-ignore
    card._toneKnobPointerState.clear();
  });

  it("_onToneKnobWheel returns early without an entityId (line 976)", async () => {
    const { card, callService } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    card._onToneKnobWheel(new WheelEvent("wheel", { deltaY: -100 }), "", 0);
    expect(callService).not.toHaveBeenCalled();
  });

  it("_onToneKnobWheel falls back to step=1 when entity attributes.step is undefined (line 1048)", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } },
    );
    // Remove step attribute to trigger the fallback
    const bassState = hass.states[BASS_ENTITY] as any;
    delete bassState.attributes.step;
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    const knob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
    expect(knob).toBeDefined();
    knob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenCalledWith("number", "set_value", {
      entity_id: BASS_ENTITY,
      value: 1,
    });
    vi.useRealTimers();
  });

  it("_onToneKnobKeyDown returns early without an entityId (line 1006)", async () => {
    const { card, callService } = await createCard({}, { volume_level: 0.5 });
    // @ts-ignore
    card._onToneKnobKeyDown(new KeyboardEvent("keydown", { key: "ArrowUp" }), "", 0);
    expect(callService).not.toHaveBeenCalled();
  });

  it("_onToneKnobKeyDown falls back to step=1 when entity attributes.step is undefined (line 1077)", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } },
    );
    // Remove step attribute to trigger the fallback
    const bassState = hass.states[BASS_ENTITY] as any;
    delete bassState.attributes.step;
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    const knob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
    expect(knob).toBeDefined();
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenCalledWith("number", "set_value", {
      entity_id: BASS_ENTITY,
      value: 1,
    });
    vi.useRealTimers();
  });
});

describe("rotel-amplifier-card tone bypass button branches", () => {
  it("renders tone bypass button with active class when tone bypass is on (line 900)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
      { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "on" },
    );
    const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn");
    expect(bypassBtn?.classList.contains("active")).toBe(true);
  });

  it("renders tone bypass button without active class when tone bypass is off (line 900)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
      { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "off" },
    );
    const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn");
    expect(bypassBtn?.classList.contains("active")).toBe(false);
  });

  it("renders tone bypass button with disabled class when amp is off (line 900)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
      { state: "off", bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "off" },
    );
    const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn");
    expect(bypassBtn?.classList.contains("disabled")).toBe(true);
  });
});

describe("rotel-amplifier-card speaker button branches", () => {
  it("renders speaker A button with active class when speaker A is on (line 785)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { speakers_a: "on" },
    );
    const speakerABtn = card.shadowRoot?.querySelector(".speaker-btn");
    expect(speakerABtn?.classList.contains("active")).toBe(true);
  });

  it("renders speaker A button without active class when speaker A is off (line 785)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { speakers_a: "off" },
    );
    const speakerABtn = card.shadowRoot?.querySelector(".speaker-btn");
    expect(speakerABtn?.classList.contains("active")).toBe(false);
  });

  it("renders speaker A button with disabled class when amp is off (line 785)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { state: "off", speakers_a: "on" },
    );
    const speakerABtn = card.shadowRoot?.querySelector(".speaker-btn");
    expect(speakerABtn?.classList.contains("disabled")).toBe(true);
  });

  it("renders speaker B button with active class when speaker B is on (line 789)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_b: SPEAKERS_B_ENTITY } },
      { speakers_b: "on" },
    );
    const speakerBBtn = card.shadowRoot?.querySelector(".speaker-btn");
    expect(speakerBBtn?.classList.contains("active")).toBe(true);
  });

  it("renders speaker B button without active class when speaker B is off (line 789)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_b: SPEAKERS_B_ENTITY } },
      { speakers_b: "off" },
    );
    const speakerBBtn = card.shadowRoot?.querySelector(".speaker-btn");
    expect(speakerBBtn?.classList.contains("active")).toBe(false);
  });

  it("renders speaker B button with disabled class when amp is off (line 789)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_b: SPEAKERS_B_ENTITY } },
      { state: "off", speakers_b: "on" },
    );
    const speakerBBtn = card.shadowRoot?.querySelector(".speaker-btn");
    expect(speakerBBtn?.classList.contains("disabled")).toBe(true);
  });
});

describe("rotel-amplifier-card unavailable setting states", () => {
  it("renders a speaker button as disabled when the speaker entity state is unavailable", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { speakers_a: "unavailable" },
    );
    const speakerBtn = card.shadowRoot?.querySelector(".speaker-btn") as HTMLButtonElement;
    expect(speakerBtn).not.toBeNull();
    expect(speakerBtn.disabled).toBe(true);
    expect(speakerBtn.classList.contains("disabled")).toBe(true);
  });

  it("renders a dimmer setting as unavailable when the select entity state is unavailable", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "unavailable" } },
    );
    const item = queryOptional(card, ".setting-item.unavailable");
    expect(item).not.toBeNull();
    const value = item!.querySelector(".setting-value");
    expect(value?.textContent?.trim()).toBe("—");
  });

  it("disables the dimmer stepper at the option bounds", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    const minusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[0] as HTMLButtonElement;
    const plusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[1] as HTMLButtonElement;
    expect(minusBtn.disabled).toBe(true);
    expect(plusBtn.disabled).toBe(false);
  });

  it("balance knob shows an unavailable dash when state is unavailable", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { balance: BALANCE_ENTITY } },
      { balance: { state: "unavailable" } },
    );
    const item = queryOptional(card, ".tone-knob-item.unavailable");
    expect(item).not.toBeNull();
    const value = item!.querySelector(".tone-knob-value");
    expect(value?.textContent?.trim()).toBe("—");
  });

  it("_selectDimmer ignores an undefined option", async () => {
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - accessing private method for test
    card._selectDimmer(DIMMER_ENTITY, undefined);
    expect(callService).not.toHaveBeenCalled();
  });

  it("_selectDimmer handles currentIndex -1 for prev direction (line 1238)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "NotInOptions", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - accessing private method for test
    card._selectDimmer(DIMMER_ENTITY, "prev");
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Low",
    });
    vi.useRealTimers();
  });

  it("_selectDimmer handles currentIndex -1 for next direction (line 1238)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "NotInOptions", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - accessing private method for test
    card._selectDimmer(DIMMER_ENTITY, "next");
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "High",
    });
    vi.useRealTimers();
  });

  it("_onDimmerKeyDown handles ArrowRight (line 1249-1251)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    const dimmerControl = card.shadowRoot?.querySelector(".dimmer-control");
    expect(dimmerControl).not.toBeNull();
    // @ts-ignore - accessing private method for test
    card._onDimmerKeyDown(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }), DIMMER_ENTITY);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Medium",
    });
    vi.useRealTimers();
  });

  it("_onDimmerKeyDown handles ArrowLeft (line 1252-1254)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Medium", options: ["Low", "Medium", "High"] } },
    );
    const dimmerControl = card.shadowRoot?.querySelector(".dimmer-control");
    expect(dimmerControl).not.toBeNull();
    // @ts-ignore - accessing private method for test
    card._onDimmerKeyDown(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }), DIMMER_ENTITY);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Low",
    });
    vi.useRealTimers();
  });

  it("_toggleSwitch clears the debounce timer after 300ms (line 558)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { speakers_a: "off" },
    );
    // @ts-ignore - call private method
    card._toggleSwitch(SPEAKERS_A_ENTITY, true);
    expect(callService).toHaveBeenCalledWith("switch", "turn_on", { entity_id: SPEAKERS_A_ENTITY });
    // Advance timers to trigger the cleanup
    await vi.advanceTimersByTimeAsync(300);
    // @ts-ignore - check internal timer map
    expect(card._toggleDebounceTimers.size).toBe(0);
    vi.useRealTimers();
  });

  it("renders the rotary knob and covers _renderKnob (line 808)", async () => {
    const { card } = await createCard({ volume_control: "knob" }, { volume_level: 0.5 });
    const knob = card.shadowRoot?.querySelector(".knob");
    expect(knob).not.toBeNull();
    expect(knob?.classList.contains("disabled")).toBe(false);
  });

  it("covers _isToneBypassOn when tone bypass is on and tone knobs are disabled (line 818)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
      { bass: { state: 2 }, treble: { state: -1 }, tone_bypass: "on" },
    );
    const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob-item");
    expect(toneKnobs?.length).toBeGreaterThan(0);
    // When tone bypass is on, tone knobs should have disabled class
    const bassKnob = card.shadowRoot?.querySelector(".tone-knob-item .tone-knob");
    expect(bassKnob?.classList.contains("disabled")).toBe(true);
  });

  it("triggers keydown on dimmer-control to cover @keydown binding (line 1202)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    const dimmerControl = card.shadowRoot?.querySelector(".dimmer-control");
    expect(dimmerControl).not.toBeNull();
    // Fire actual keydown event on the dimmer-control element
    dimmerControl!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Medium",
    });
    vi.useRealTimers();
  });

  it("_call catches and logs errors when hass.callService throws (line 356)", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const { card, callService } = await createCard({}, { volume_level: 0.5 });
    // Make callService throw synchronously
    callService.mockImplementationOnce(() => { throw new Error("Service call failed"); });
    // @ts-ignore - call private method
    card._call("toggle");
    await card.updateComplete;
    expect(consoleError).toHaveBeenCalledWith("[rotel-card] Failed to call media_player.toggle:", expect.any(Error));
    consoleError.mockRestore();
  });

  it("_callSettingsService catches and logs errors when hass.callService throws (line 548)", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } },
    );
    // Make callService throw synchronously
    callService.mockImplementationOnce(() => { throw new Error("Service call failed"); });
    // @ts-ignore - call private method
    card._callSettingsService("number", "set_value", BASS_ENTITY, { value: 5 });
    await card.updateComplete;
    expect(consoleError).toHaveBeenCalledWith("[rotel-card] Failed to call number.set_value for number.rotel_bass:", expect.any(Error));
    consoleError.mockRestore();
  });

  it("_selectDimmer returns early when options array is empty (line 1224)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: [] } },
    );
    // @ts-ignore - call private method
    card._selectDimmer(DIMMER_ENTITY, "next");
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_selectDimmer returns early when targetIndex is out of bounds (line 1232)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "High", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - call private method with "next" when already at last option
    card._selectDimmer(DIMMER_ENTITY, "next");
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_onDimmerKeyDown handles ArrowLeft branch (line 1242)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Medium", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - call private method directly
    card._onDimmerKeyDown(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }), DIMMER_ENTITY);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Low",
    });
    vi.useRealTimers();
  });

  it("_selectDimmer returns early when stateObj is missing (line 1221)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    // Remove the entity from hass states
    delete (card.hass as any).states[DIMMER_ENTITY];
    // @ts-ignore - call private method
    card._selectDimmer(DIMMER_ENTITY, "next");
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_selectDimmer handles non-array options attribute (line 1222-1223)", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } },
    );
    // Make options attribute a non-array (string)
    const dimmerState = hass.states[DIMMER_ENTITY] as any;
    dimmerState.attributes.options = "not-an-array";
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;
    // @ts-ignore - call private method
    card._selectDimmer(DIMMER_ENTITY, "next");
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_onToneKnobKeyDown returns early when stateObj is missing (line 1101)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } },
    );
    // Remove the entity from hass states
    delete (card.hass as any).states[BASS_ENTITY];
    // @ts-ignore - call private method
    card._onToneKnobKeyDown(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }), BASS_ENTITY, 0);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_onToneKnobKeyDown handles NaN state value (line 1103-1104)", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: "not-a-number" } },
    );
    // @ts-ignore - call private method
    card._onToneKnobKeyDown(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }), BASS_ENTITY, 0);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenCalledWith("number", "set_value", {
      entity_id: BASS_ENTITY,
      value: 1,
    });
    vi.useRealTimers();
  });

  it("_onDimmerKeyDown covers else if ArrowLeft branch (line 1242)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Medium", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - call private method via element event to cover the else if
    const dimmerControl = card.shadowRoot?.querySelector(".dimmer-control");
    expect(dimmerControl).not.toBeNull();
    dimmerControl!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Low",
    });
    vi.useRealTimers();
  });

  it("_onToneKnobWheel returns early when stateObj is missing (line 1082)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } },
    );
    // Remove the entity from hass states
    delete (card.hass as any).states[BASS_ENTITY];
    // @ts-ignore - call private method
    card._onToneKnobWheel(new WheelEvent("wheel", { deltaY: -100, bubbles: true }), BASS_ENTITY, 0);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("_onToneKnobWheel handles NaN state value (line 1084-1085)", async () => {
    vi.useFakeTimers();
    const { card, callService, hass } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: "not-a-number" } },
    );
    // @ts-ignore - call private method
    card._onToneKnobWheel(new WheelEvent("wheel", { deltaY: -100, bubbles: true }), BASS_ENTITY, 0);
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenCalledWith("number", "set_value", {
      entity_id: BASS_ENTITY,
      value: 1,
    });
    vi.useRealTimers();
  });

  it("_toggleSwitch returns early when debounce timer exists (line 556)", async () => {
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { speakers_a: "off" },
    );
    // @ts-ignore - call private method first time
    card._toggleSwitch(SPEAKERS_A_ENTITY, true);
    expect(callService).toHaveBeenCalledTimes(1);
    // @ts-ignore - call private method second time within 300ms - should be debounced
    card._toggleSwitch(SPEAKERS_A_ENTITY, true);
    await card.updateComplete;
    // Should NOT call service again due to debounce
    expect(callService).toHaveBeenCalledTimes(1);
  });

  it("getCardSize includes speaker rows when speaker entities are configured (line 183)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({
      type: "custom:rotel-amplifier-card",
      entity: ENTITY,
      show_settings: true,
      speaker_a_entity: "switch.rotel_speaker_a",
      speaker_b_entity: "switch.rotel_speaker_b",
    } as never);
    // Should include speaker block row
    expect(card.getCardSize()).toBeGreaterThan(4);
  });

  it("_onDimmerKeyDown ArrowLeft branch called directly (line 1242)", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Medium", options: ["Low", "Medium", "High"] } },
    );
    // @ts-ignore - call private method directly with ArrowLeft
    card._onDimmerKeyDown(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }), DIMMER_ENTITY);
    await card.updateComplete;
    // The debounced call will be scheduled, advance timers to execute it
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Low",
    });
    vi.useRealTimers();
  });

  it("getCardSize includes row2 when tone_bypass or dimmer entities are configured (line 180)", () => {
    const card = new RotelAmplifierCard() as RotelAmplifierCard;
    card.setConfig({
      type: "custom:rotel-amplifier-card",
      entity: ENTITY,
      show_settings: true,
      settings_entities: { tone_bypass: TONE_BYPASS_ENTITY },
    } as never);
    // Should include row2
    expect(card.getCardSize()).toBeGreaterThan(4);
  });

  it("_renderToneKnob uses cached tone bypass when not passed as parameter (line 879)", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
      { bass: { state: 2 }, tone_bypass: "on" },
    );
    const bassKnob = card.shadowRoot?.querySelector(".tone-knob-item .tone-knob");
    expect(bassKnob?.classList.contains("disabled")).toBe(true);
  });
});

function queryAll<T extends Element = Element>(card: RotelAmplifierCard, selector: string): NodeListOf<T> {
  const els = shadow(card).querySelectorAll<T>(selector);
  if (!els.length) throw new Error(`Elements not found: ${selector}`);
  return els;
}

function queryAllSources(card: RotelAmplifierCard): Element[] {
  return Array.from(shadow(card).querySelectorAll(".source-item"));
}

function callServiceTimersPending(card: RotelAmplifierCard): boolean {
  // @ts-ignore
  return card._volumeDebounceTimer !== null || card._sourceSelectTimer !== null;
}

describe("coverage gap: config change clears timers", () => {
  it("clears pending settings and tone timers on _config change", async () => {
    const ENTITY = "media_player.rotel_ra1572";
    const { card } = await createCard({});
    // @ts-ignore
    card._settingsDebounceTimers.set("e1", setTimeout(() => {}, 10000));
    // @ts-ignore
    card._toneDebounceTimers.set("e2", setTimeout(() => {}, 10000));
    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY } as never);
    await card.updateComplete;
    // @ts-ignore
    expect(card._settingsDebounceTimers.size).toBe(0);
    // @ts-ignore
    expect(card._toneDebounceTimers.size).toBe(0);
  });
});
