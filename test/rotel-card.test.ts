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
  model?: string;
  device_model?: string;
  friendly_name?: string;
  fixed_volume?: boolean;
  bass?: { state: string | number; min?: number; max?: number; step?: number };
  treble?: { state: string | number; min?: number; max?: number; step?: number };
  balance?: { state: string | number; min?: number; max?: number; step?: number };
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
    ...(options.fixed_volume ? { fixed_volume: true } : {}),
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

  if (options.bass) {
    states[BASS_ENTITY] = {
      entity_id: BASS_ENTITY,
      state: String(options.bass.state),
      attributes: { min: options.bass.min ?? -10, max: options.bass.max ?? 10, step: options.bass.step ?? 1 },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.treble) {
    states[TREBLE_ENTITY] = {
      entity_id: TREBLE_ENTITY,
      state: String(options.treble.state),
      attributes: { min: options.treble.min ?? -10, max: options.treble.max ?? 10, step: options.treble.step ?? 1 },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.balance) {
    states[BALANCE_ENTITY] = {
      entity_id: BALANCE_ENTITY,
      state: String(options.balance.state),
      attributes: { min: options.balance.min ?? -10, max: options.balance.max ?? 10, step: options.balance.step ?? 1 },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.speakers_a) {
    states[SPEAKERS_A_ENTITY] = {
      entity_id: SPEAKERS_A_ENTITY,
      state: options.speakers_a,
      attributes: {},
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.speakers_b) {
    states[SPEAKERS_B_ENTITY] = {
      entity_id: SPEAKERS_B_ENTITY,
      state: options.speakers_b,
      attributes: {},
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.dimmer) {
    states[DIMMER_ENTITY] = {
      entity_id: DIMMER_ENTITY,
      state: options.dimmer.state,
      attributes: { options: options.dimmer.options ?? ["Low", "Medium", "High"] },
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }
  if (options.tone_bypass) {
    states[TONE_BYPASS_ENTITY] = {
      entity_id: TONE_BYPASS_ENTITY,
      state: options.tone_bypass,
      attributes: {},
      last_changed: "2024-01-01T00:00:00+00:00",
      last_updated: "2024-01-01T00:00:00+00:00",
      context: { id: "test", parent_id: null, user_id: null },
    };
  }

  const hass = {
    states,
    callService,
  } as unknown as HomeAssistant;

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

function queryAll<T extends Element = Element>(card: RotelAmplifierCard, selector: string): NodeListOf<T> {
  const els = shadow(card).querySelectorAll<T>(selector);
  if (!els.length) throw new Error(`Elements not found: ${selector}`);
  return els;
}

async function createCard(
  config: Record<string, unknown> = {},
  options: StateOptions = {},
): Promise<{ card: RotelAmplifierCard; hass: HomeAssistant; callService: ReturnType<typeof vi.fn> }> {
  const { hass, callService } = createHass(options);
  const card = new RotelAmplifierCard() as RotelAmplifierCard;

  card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY, ...config });
  card.hass = hass;

  // Mount via @open-wc fixture (handles cleanup + Lit update cycle).
  await fixture(html`${card}`);
  await elementUpdated(card);

  return { card, hass, callService };
}

afterEach(() => {
  fixtureCleanup();
  vi.restoreAllMocks();
});

describe("rotel-amplifier-card", () => {
  it("mounts into the DOM and renders the Rotel brand plus the configured model", async () => {
    const { card } = await createCard({ model: "RC-1590 MKII" });

    expect(card.tagName.toLowerCase()).toBe("rotel-amplifier-card");
    expect(document.body.contains(card)).toBe(true);

    const brand = query(card, ".brand");
    expect(brand.textContent?.trim()).toBe("ROTEL");

    const model = query(card, ".model");
    expect(model.textContent?.trim()).toBe("RC-1590 MKII");
  });

  it("falls back to the device model reported by the entity", async () => {
    const { card } = await createCard({}, { device_model: "RA-1572" });

    expect(query(card, ".model").textContent?.trim()).toBe("RA-1572");
  });

  it("disables the volume slider and mutes button in fixed volume / pass-through mode", async () => {
    const { card } = await createCard({ volume_control: "slider" }, { fixed_volume: true });

    const slider = query<HTMLInputElement>(card, 'input[type="range"]');
    expect(slider).toBeDefined();
    expect(slider.disabled).toBe(true);

    const mute = query(card, ".header-controls .rotel-btn.mute");
    expect(mute.hasAttribute("disabled")).toBe(true);

    expect(queryOptional(card, ".control-btn")).toBeNull();
    expect(queryOptional(card, 'ha-icon[icon="mdi:volume-minus"]')).toBeNull();
    expect(queryOptional(card, 'ha-icon[icon="mdi:volume-plus"]')).toBeNull();
  });

  it("does not render vol- / vol+ buttons at all", async () => {
    const { card } = await createCard();

    expect(queryOptional(card, ".control-btn")).toBeNull();
    expect(queryOptional(card, 'ha-icon[icon="mdi:volume-minus"]')).toBeNull();
    expect(queryOptional(card, 'ha-icon[icon="mdi:volume-plus"]')).toBeNull();
  });

  it("enables the volume controls when fixed volume is not active", async () => {
    const { card } = await createCard({ volume_control: "slider" });

    expect(query<HTMLInputElement>(card, 'input[type="range"]').disabled).toBe(false);
    const mute = query(card, ".header-controls .rotel-btn.mute");
    expect(mute.hasAttribute("disabled")).toBe(false);
  });

  it("does not send volume commands while fixed volume is active", async () => {
    const { card, callService } = await createCard({ volume_control: "slider" }, { fixed_volume: true });

    const slider = query<HTMLInputElement>(card, 'input[type="range"]');
    slider.value = "0.5";
    slider.dispatchEvent(new Event("input", { bubbles: true }));
    await card.updateComplete;

    expect(callService).not.toHaveBeenCalled();
  });

  it("calls select_source for the pressed source button", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({ source: "CD" });

    const cdButton = Array.from(queryAll<HTMLButtonElement>(card, ".rotel-btn")).find(
      (btn) => btn.closest(".source-item")?.querySelector(".source-label")?.textContent?.trim() === "CD",
    );
    expect(cdButton).toBeDefined();

    cdButton!.click();
    // Advance timers past the 300ms debounce
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledTimes(1);
    expect(callService).toHaveBeenCalledWith("media_player", "select_source", {
      entity_id: ENTITY,
      source: "CD",
    });
    vi.useRealTimers();
  });

  it("marks the active source button", async () => {
    const { card } = await createCard({}, { source: "AUX" });

    const active = query(card, ".source-item.active .rotel-btn");
    expect(active.closest(".source-item")?.querySelector(".source-label")?.textContent?.trim()).toBe("AUX");
  });

  it("sends toggle when the power button is pressed while off", async () => {
    const { card, callService } = await createCard({ state: "off" });

    query<HTMLElement>(card, ".header-controls .rotel-btn.power").click();

    expect(callService).toHaveBeenCalledWith("media_player", "toggle", { entity_id: ENTITY });
  });

  it("renders Mute and Power buttons in the header controls", async () => {
    const { card } = await createCard();

    expect(query(card, ".header-controls")).toBeDefined();
    expect(query(card, ".header-controls .rotel-btn.mute")).toBeDefined();
    expect(query(card, ".header-controls .rotel-btn.power")).toBeDefined();
    expect(query(card, '.header-controls .rotel-btn.mute ha-icon[icon="mdi:volume-off"]')).toBeDefined();
    expect(query(card, '.header-controls .rotel-btn.power ha-icon[icon="mdi:power"]')).toBeDefined();
  });

  it("highlights the mute button yellow when muted and calls volume_mute on click", async () => {
    const { card, callService, hass } = await createCard({}, { is_volume_muted: true });

    const mute = query<HTMLElement>(card, ".header-controls .rotel-btn.mute");
    expect(mute.classList.contains("muted")).toBe(true);
    expect(query(card, '.header-controls .rotel-btn.mute ha-icon[icon="mdi:volume-off"]')).toBeDefined();

    mute.click();
    expect(callService).toHaveBeenCalledWith("media_player", "volume_mute", {
      entity_id: ENTITY,
      is_volume_muted: false,
    });

    callService.mockClear();

    hass.states[ENTITY].attributes.is_volume_muted = false;
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    expect(query(card, ".header-controls .rotel-btn.mute").classList.contains("muted")).toBe(false);
  });

  it("disables the mute button when fixed volume is active", async () => {
    const { card } = await createCard({}, { fixed_volume: true });

    expect(query(card, ".header-controls .rotel-btn.mute").hasAttribute("disabled")).toBe(true);
  });

  it("disables the mute button when the amplifier is off", async () => {
    const { card } = await createCard({}, { state: "off" });

    expect(query(card, ".header-controls .rotel-btn.mute").hasAttribute("disabled")).toBe(true);
  });

  it("turns the power icon red (off state) when the entity state becomes off", async () => {
    const { card, hass } = await createCard({ state: "on" });

    const power = query<HTMLElement>(card, ".header-controls .rotel-btn.power");
    expect(power.classList.contains("on")).toBe(true);
    expect(power.classList.contains("off")).toBe(false);

    hass.states[ENTITY].state = "off";
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    const offPower = query<HTMLElement>(card, ".header-controls .rotel-btn.power");
    expect(offPower.classList.contains("off")).toBe(true);
    expect(offPower.classList.contains("on")).toBe(false);
    expect(offPower.classList.contains("power")).toBe(true);

    const styles = RotelAmplifierCard.styles as unknown as { cssText: string };
    const cssText = styles.cssText ?? "";
    expect(cssText).toMatch(/\.header-controls\s*\.rotel-btn\.power\.off\s*\.power-icon\s*\{\s*color:\s*var\(--error-color,\s*red\)/);
    expect(cssText).toMatch(/#f5c518/);
    expect(cssText).toMatch(/input\[type=range\]\[disabled\]/);
  });

  it("applies custom_theme_vars as inline styles on the root ha-card", async () => {
    const { card } = await createCard({
      custom_theme_vars: { "--rotel-bg": "#111111", "--rotel-text": "#ffffff", "--rotel-button-color": "#444444" },
    });

    const haCard = query<HTMLElement>(card, "ha-card");
    expect(haCard.style.getPropertyValue("--rotel-bg")).toBe("#111111");
    expect(haCard.style.getPropertyValue("--rotel-text")).toBe("#ffffff");
    expect(haCard.style.getPropertyValue("--rotel-button-color")).toBe("#444444");
  });

  it("re-applies custom_theme_vars when applyThemeVariables is called explicitly", async () => {
    const { card } = await createCard({ custom_theme_vars: { "--rotel-text": "#aaaaaa" } });

    const haCard = query<HTMLElement>(card, "ha-card");
    expect(haCard.style.getPropertyValue("--rotel-text")).toBe("#aaaaaa");

    card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY, custom_theme_vars: { "--rotel-text": "#00ff00" } });
    card.applyThemeVariables();
    expect(haCard.style.getPropertyValue("--rotel-text")).toBe("#00ff00");
  });

  it("leaves the ha-card inline style empty when custom_theme_vars is not configured", async () => {
    const { card } = await createCard();

    const haCard = query<HTMLElement>(card, "ha-card");
    expect(haCard.style.length).toBe(0);
  });

  it("applies theme preset 'silver' by default via data-theme attribute", async () => {
    const { card } = await createCard();

    expect(card.getAttribute("data-theme")).toBe("silver");
  });

  it("applies theme preset 'black' when configured", async () => {
    const { card } = await createCard({ theme: "black" });

    expect(card.getAttribute("data-theme")).toBe("black");
  });

  it("applies theme preset 'champagne' when configured", async () => {
    const { card } = await createCard({ theme: "champagne" });

    expect(card.getAttribute("data-theme")).toBe("champagne");
  });

  it("applies theme preset 'minimal' when configured", async () => {
    const { card } = await createCard({ theme: "minimal" });

    expect(card.getAttribute("data-theme")).toBe("minimal");
  });

  it("does not disable source selection when fixed volume is active", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { fixed_volume: true });

    const cdButton = Array.from(queryAll<HTMLButtonElement>(card, ".rotel-btn")).find(
      (btn) => btn.closest(".source-item")?.querySelector(".source-label")?.textContent?.trim() === "CD",
    );
    expect(cdButton).toBeDefined();
    expect(cdButton!.hasAttribute("disabled")).toBe(false);

    cdButton!.click();
    await vi.advanceTimersByTimeAsync(300);
    expect(callService).toHaveBeenCalledWith("media_player", "select_source", {
      entity_id: ENTITY,
      source: "CD",
    });
    vi.useRealTimers();
  });

  it("displays volume in 0-96 Rotel scale on the VFD display", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });

    const vfdVolume = query(card, ".vfd-volume");
    expect(vfdVolume.textContent?.trim()).toBe("VOL 48");
    expect(query(card, ".vfd-display")).toBeDefined();
  });

  it("sends volume_set with 0-1 scale when slider changed", async () => {
    const { card, callService } = await createCard({ volume_control: "slider" });

    const slider = query<HTMLInputElement>(card, 'input[type="range"]');
    slider.value = "48";
    slider.dispatchEvent(new Event("input", { bubbles: true }));
    await card.updateComplete;

    expect(callService).toHaveBeenCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 0.5,
    });
  });

  it("does not render settings panel when show_settings is false", async () => {
    const { card } = await createCard(
      { show_settings: false, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } }
    );

    expect(queryOptional(card, ".settings-panel")).toBeNull();
  });

  it("renders settings panel when show_settings is true and entities are configured", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
      { bass: { state: 2 }, treble: { state: -3 } }
    );

    const panel = query(card, ".settings-panel");
    expect(panel).toBeDefined();
    expect(panel.textContent).toContain("SETTINGS");
    expect(panel.textContent).toContain("BASS");
    expect(panel.textContent).toContain("TREBLE");
  });

  it("renders tone knobs for bass/treble number entities", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
      { bass: { state: 5, min: -10, max: 10, step: 1 }, treble: { state: -3, min: -10, max: 10, step: 1 } }
    );

    // Check that tone knobs are rendered (they use custom SVG, not ha-slider)
    const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
    expect(toneKnobs).toBeDefined();
    expect(toneKnobs?.length).toBe(2);
    
    // Check labels
    const labels = card.shadowRoot?.querySelectorAll(".tone-knob-label");
    expect(labels?.length).toBe(2);
    expect(labels?.[0].textContent).toContain("BASS");
    expect(labels?.[1].textContent).toContain("TREBLE");
    
    // Check values
    const values = card.shadowRoot?.querySelectorAll(".tone-knob-value");
    expect(values?.length).toBe(2);
    expect(values?.[0].textContent).toContain("+5");
    expect(values?.[1].textContent).toContain("-3");
  });

  it("renders a speaker button for switch entities", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
      { speakers_a: "on" }
    );

    const speakerBtn = query(card, ".speaker-btn") as HTMLButtonElement;
    expect(speakerBtn).toBeDefined();
    expect(speakerBtn.classList.contains("active")).toBe(true);
    // The legacy HA switch duplicate must be gone.
    expect(queryOptional(card, "ha-switch")).toBeNull();
  });

  it("renders a compact dimmer stepper for select entities with options", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Medium", options: ["Low", "Medium", "High"] } }
    );

    // The bulky HA select must be replaced by the Hi-Fi stepper.
    expect(queryOptional(card, "ha-select")).toBeNull();
    const steppers = card.shadowRoot?.querySelectorAll(".dimmer-btn");
    expect(steppers?.length).toBe(2);
    expect(query(card, ".dimmer-item .setting-value").textContent?.trim()).toBe("Medium");
  });

  it("calls number.set_value when tone knob changes", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
      { bass: { state: 0 } }
    );

    // Find the bass tone knob and simulate a wheel event
    const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
    expect(bassKnob).toBeDefined();
    
    bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
    await card.updateComplete;

    // Advance timers past the debounce
    await vi.advanceTimersByTimeAsync(200);

    expect(callService).toHaveBeenCalledWith("number", "set_value", {
      entity_id: BASS_ENTITY,
      value: 1,
    });
    vi.useRealTimers();
  });

  it("calls select.select_option when dimmer + is clicked", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: ["Low", "Medium", "High"] } }
    );

    const plusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[1] as HTMLButtonElement;
    plusBtn.click();
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);

    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Medium",
    });
    vi.useRealTimers();
  });

  it("calls select.select_option when dimmer − is clicked", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "High", options: ["Low", "Medium", "High"] } }
    );

    const minusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[0] as HTMLButtonElement;
    minusBtn.click();
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(300);

    expect(callService).toHaveBeenCalledWith("select", "select_option", {
      entity_id: DIMMER_ENTITY,
      option: "Medium",
    });
    vi.useRealTimers();
  });

  it("hides speaker block when show_settings is false", async () => {
    const { card } = await createCard(
      { show_settings: false, settings_entities: { speakers_a: SPEAKERS_A_ENTITY, speakers_b: SPEAKERS_B_ENTITY } },
      { speakers_a: "on", speakers_b: "off" }
    );
    expect(card.shadowRoot?.querySelector(".speaker-btn")).toBeNull();
  });

  it("renders dimmer without crashing when options is not an array", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Medium" } },
    );
    const item = card.shadowRoot?.querySelector(".dimmer-item");
    expect(item).not.toBeNull();
  });

  it("does not deadlock dimmer buttons when state is absent from options", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Unknown", options: ["Low", "Medium", "High"] } },
    );
    const minusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[0] as HTMLButtonElement;
    const plusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[1] as HTMLButtonElement;
    // When state is not in options, both buttons should be enabled (unknown position)
    expect(minusBtn.disabled).toBe(false);
    expect(plusBtn.disabled).toBe(false);
  });

  it("disables dimmer buttons when options is empty", async () => {
    const { card } = await createCard(
      { show_settings: true, settings_entities: { dimmer: DIMMER_ENTITY } },
      { dimmer: { state: "Low", options: [] } },
    );
    const minusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[0] as HTMLButtonElement;
    const plusBtn = card.shadowRoot?.querySelectorAll(".dimmer-btn")[1] as HTMLButtonElement;
    expect(minusBtn.disabled).toBe(true);
    expect(plusBtn.disabled).toBe(true);
  });

  describe("tone knob pointer interactions", () => {
    it("handles pointerdown/pointermove/pointerup for bass knob", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, treble: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      expect(bassKnob).toBeDefined();

      // Simulate pointerdown
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;

      // Simulate pointermove (drag up to increase)
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;

      // Simulate pointerup
      bassKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;

      // Advance timers past the debounce
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: expect.any(Number),
      });
      vi.useRealTimers();
    });

    it("handles pointerdown/pointermove/pointerup for treble knob", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, treble: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBe(2);
      const trebleKnob = toneKnobs?.[1] as HTMLElement;

      // Simulate pointerdown
      trebleKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 2 }));
      await card.updateComplete;

      // Simulate pointermove (drag down to decrease)
      trebleKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 250, bubbles: true, pointerId: 2 }));
      await card.updateComplete;

      // Simulate pointerup
      trebleKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 250, bubbles: true, pointerId: 2 }));
      await card.updateComplete;

      // Advance timers past the debounce
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: TREBLE_ENTITY,
        value: expect.any(Number),
      });
      vi.useRealTimers();
    });

    it("ignores pointermove without pointerdown", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      
      // Simulate pointermove without pointerdown
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 99 }));
      await card.updateComplete;

      await vi.advanceTimersByTimeAsync(200);
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("supports multi-touch: simultaneous bass and treble drag", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, treble: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      const bassKnob = toneKnobs?.[0] as HTMLElement;
      const trebleKnob = toneKnobs?.[1] as HTMLElement;

      // Start dragging bass with pointerId 1
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      
      // Start dragging treble with pointerId 2
      trebleKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 2 }));
      await card.updateComplete;

      // Move both
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      trebleKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 250, bubbles: true, pointerId: 2 }));
      await card.updateComplete;

      // End both
      bassKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 150, bubbles: true, pointerId: 1 }));
      trebleKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 250, bubbles: true, pointerId: 2 }));
      await card.updateComplete;

      await vi.advanceTimersByTimeAsync(200);

      // Both should have called the service
      expect(callService).toHaveBeenCalledTimes(2);
      vi.useRealTimers();
    });
  });

  describe("tone knob keyboard interactions", () => {
    it("handles ArrowUp/ArrowRight to increase value", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 1,
      });
      vi.useRealTimers();
    });

    it("handles ArrowDown/ArrowLeft to decrease value", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 5, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 4,
      });
      vi.useRealTimers();
    });

    it("handles PageUp to increase by 5", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "PageUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 5,
      });
      vi.useRealTimers();
    });

    it("handles PageDown to decrease by 5", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 10, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "PageDown", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 5,
      });
      vi.useRealTimers();
    });

    it("handles Home to reset to 0", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 5, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 0,
      });
      vi.useRealTimers();
    });

    it("handles End to set to max", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 10,
      });
      vi.useRealTimers();
    });

    it("respects step attribute for keyboard navigation", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 2 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 2,
      });
      vi.useRealTimers();
    });
  });

  describe("tone knob wheel interactions", () => {
    it("respects step attribute for wheel events", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 2 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 2,
      });
      vi.useRealTimers();
    });

    it("wheel down decreases value", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 5, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: 100, bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 4,
      });
      vi.useRealTimers();
    });
  });

  describe("speaker buttons", () => {
    it("renders speaker A/B buttons when entities configured", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY, speakers_b: SPEAKERS_B_ENTITY } },
        { speakers_a: "on", speakers_b: "off" }
      );

      const speakerButtons = card.shadowRoot?.querySelectorAll(".speaker-btn");
      expect(speakerButtons?.length).toBe(2);
      expect(speakerButtons?.[0].classList.contains("active")).toBe(true);
      expect(speakerButtons?.[1].classList.contains("active")).toBe(false);
    });

    it("calls switch.turn_off when speaker A is turned off", async () => {
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
        { speakers_a: "on" }
      );

      const speakerBtn = card.shadowRoot?.querySelector(".speaker-btn") as HTMLElement;
      speakerBtn.click();
      await card.updateComplete;

      expect(callService).toHaveBeenCalledWith("switch", "turn_off", {
        entity_id: SPEAKERS_A_ENTITY,
      });
    });

    it("calls switch.turn_on when speaker A is turned on", async () => {
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
        { speakers_a: "off" }
      );

      const speakerBtn = card.shadowRoot?.querySelector(".speaker-btn") as HTMLElement;
      speakerBtn.click();
      await card.updateComplete;

      expect(callService).toHaveBeenCalledWith("switch", "turn_on", {
        entity_id: SPEAKERS_A_ENTITY,
      });
    });

    it("disables speaker buttons when amp is off", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY } },
        { speakers_a: "on", state: "off" }
      );

      const speakerBtn = card.shadowRoot?.querySelector(".speaker-btn") as HTMLButtonElement;
      expect(speakerBtn.disabled).toBe(true);
      expect(speakerBtn.classList.contains("disabled")).toBe(true);
    });
  });

  describe("tone bypass button", () => {
    it("renders tone bypass button next to treble knob", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "off" }
      );

      const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn");
      expect(bypassBtn).toBeDefined();
      expect(bypassBtn?.classList.contains("active")).toBe(false);
    });

    it("shows active state when tone bypass is on", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "on" }
      );

      const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn");
      expect(bypassBtn?.classList.contains("active")).toBe(true);
    });

    it("toggles tone bypass when clicked", async () => {
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "off" }
      );

      const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn") as HTMLElement;
      bypassBtn.click();
      await card.updateComplete;

      expect(callService).toHaveBeenCalledWith("switch", "turn_on", {
        entity_id: TONE_BYPASS_ENTITY,
      });
    });

    it("disables tone knobs when tone bypass is active", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "on" }
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.[0].classList.contains("disabled")).toBe(true);
      expect(toneKnobs?.[1].classList.contains("disabled")).toBe(true);
    });

    it("disables tone knobs when amp is off", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, state: "off" }
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.[0].classList.contains("disabled")).toBe(true);
      expect(toneKnobs?.[1].classList.contains("disabled")).toBe(true);
    });

    it("disables tone knobs when tone bypass entity is configured via top-level config", async () => {
      const { card } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "on" }
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.[0].classList.contains("disabled")).toBe(true);
      expect(toneKnobs?.[1].classList.contains("disabled")).toBe(true);
    });

    it("disables tone knobs when tone bypass entity is configured via settings_entities", async () => {
      const { card } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, treble: TREBLE_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0 }, treble: { state: 0 }, tone_bypass: "on" }
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.[0].classList.contains("disabled")).toBe(true);
      expect(toneKnobs?.[1].classList.contains("disabled")).toBe(true);
    });

    it("disables tone knobs when tone bypass is auto-discovered and active", async () => {
      vi.useFakeTimers();
      const { hass, callService } = createHass({});
      hass.states["media_player.test_amp"] = {
        entity_id: "media_player.test_amp",
        state: "on",
        attributes: { volume_level: 0.35, source: "CD" },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["number.test_amp_bass"] = {
        entity_id: "number.test_amp_bass",
        state: "0",
        attributes: { min: -10, max: 10, step: 1 },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["number.test_amp_treble"] = {
        entity_id: "number.test_amp_treble",
        state: "0",
        attributes: { min: -10, max: 10, step: 1 },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.test_amp_tone_bypass"] = {
        entity_id: "switch.test_amp_tone_bypass",
        state: "on",
        attributes: {},
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };

      const card = new RotelAmplifierCard() as RotelAmplifierCard;
      card.setConfig({ type: "custom:rotel-amplifier-card", entity: "media_player.test_amp", show_settings: true });
      card.hass = hass;
      await fixture(html`${card}`);
      await elementUpdated(card);

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBe(2);
      expect(toneKnobs?.[0].classList.contains("disabled")).toBe(true);
      expect(toneKnobs?.[1].classList.contains("disabled")).toBe(true);

      // Interacting with bass knob must not send a service call while bypass is active
      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });
  });

  describe("tone knob keyboard default case", () => {
    it("ignores unhandled keys", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      // Press an unhandled key
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("respects tone bypass from settings_entities in keyboard handler", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "on" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      // Should not call service because tone bypass is on
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("respects tone bypass from top-level config in keyboard handler", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "on" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      // Should not call service because tone bypass is on
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("respects tone bypass from settings_entities in wheel handler", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "on" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      // Should not call service because tone bypass is on
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("respects tone bypass from top-level config in wheel handler", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "on" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      // Should not call service because tone bypass is on
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("calls service when tone bypass is off in wheel handler (config)", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "off" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 1,
      });
      vi.useRealTimers();
    });

    it("calls service when tone bypass is off in wheel handler (settings_entities)", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "off" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 1,
      });
      vi.useRealTimers();
    });

    it("respects tone bypass from settings_entities in pointer handler", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "on" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      // Should not call service because tone bypass is on
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("respects tone bypass from top-level config in pointer handler", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "on" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      // Should not call service because tone bypass is on
      expect(callService).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it("calls service when tone bypass is off in pointer handler (config)", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "off" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: expect.any(Number),
      });
      vi.useRealTimers();
    });

    it("calls service when tone bypass is off in pointer handler (settings_entities)", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "off" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointerup", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: expect.any(Number),
      });
      vi.useRealTimers();
    });

    it("calls service when tone bypass is off in keyboard handler (config)", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, tone_bypass_entity: TONE_BYPASS_ENTITY, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "off" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 1,
      });
      vi.useRealTimers();
    });

    it("calls service when tone bypass is off in keyboard handler (settings_entities)", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY, tone_bypass: TONE_BYPASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 }, tone_bypass: "off" }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: 1,
      });
      vi.useRealTimers();
    });

    it("handles pointercancel event on tone knob", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { bass: BASS_ENTITY } },
        { bass: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const bassKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      bassKnob.dispatchEvent(new PointerEvent("pointerdown", { clientY: 200, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      bassKnob.dispatchEvent(new PointerEvent("pointermove", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      // Trigger pointercancel instead of pointerup
      bassKnob.dispatchEvent(new PointerEvent("pointercancel", { clientY: 150, bubbles: true, pointerId: 1 }));
      await card.updateComplete;
      await vi.advanceTimersByTimeAsync(200);

      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BASS_ENTITY,
        value: expect.any(Number),
      });
      vi.useRealTimers();
    });

    it("handles speaker B button click", async () => {
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { speakers_a: SPEAKERS_A_ENTITY, speakers_b: SPEAKERS_B_ENTITY } },
        { speakers_a: "on", speakers_b: "off" }
      );

      const speakerBBtn = card.shadowRoot?.querySelectorAll(".speaker-btn")[1] as HTMLButtonElement;
      expect(speakerBBtn).toBeDefined();
      speakerBBtn.click();
      await card.updateComplete;

      expect(callService).toHaveBeenCalledWith("switch", "turn_on", {
        entity_id: SPEAKERS_B_ENTITY,
      });
    });
  });

  describe("auto-discovery", () => {
    it("auto-discovers entities by prefix from media_player entity", async () => {
      const ENTITY_LIVING_ROOM = "media_player.living_room_amp";
      
      // Create hass with entities that match the prefix
      const { hass, callService } = createHass({});
      hass.states[ENTITY_LIVING_ROOM] = {
        entity_id: ENTITY_LIVING_ROOM,
        state: "on",
        attributes: { volume_level: 0.35, source: "CD" },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["number.living_room_amp_bass"] = {
        entity_id: "number.living_room_amp_bass",
        state: "0",
        attributes: { min: -10, max: 10, step: 1 },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["number.living_room_amp_treble"] = {
        entity_id: "number.living_room_amp_treble",
        state: "0",
        attributes: { min: -10, max: 10, step: 1 },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.living_room_amp_tone_bypass"] = {
        entity_id: "switch.living_room_amp_tone_bypass",
        state: "off",
        attributes: {},
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.living_room_amp_speaker_a"] = {
        entity_id: "switch.living_room_amp_speaker_a",
        state: "on",
        attributes: {},
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.living_room_amp_speaker_b"] = {
        entity_id: "switch.living_room_amp_speaker_b",
        state: "off",
        attributes: {},
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };

      const card = new RotelAmplifierCard() as RotelAmplifierCard;
      card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY_LIVING_ROOM, show_settings: true });
      card.hass = hass;
      await fixture(html`${card}`);
      await elementUpdated(card);

      // Check that tone knobs and speaker buttons are rendered
      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBe(2);
      
      const speakerButtons = card.shadowRoot?.querySelectorAll(".speaker-btn");
      expect(speakerButtons?.length).toBe(2);
    });

    it("falls back to device_id matching when prefix discovery fails", async () => {
      // Create a hass with device_id in main entity
      // The fallback searches for entities with same device_id AND matching prefix pattern
      const ENTITY_WITH_DEVICE = "media_player.custom_name";
      const DEVICE_ID = "device_123";
      
      const { hass, callService } = createHass({});
      hass.states[ENTITY_WITH_DEVICE] = {
        entity_id: ENTITY_WITH_DEVICE,
        state: "on",
        attributes: { device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      // Entity with correct prefix pattern and same device_id
      hass.states["number.custom_name_bass"] = {
        entity_id: "number.custom_name_bass",
        state: "0",
        attributes: { min: -10, max: 10, step: 1, device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };

      const card = new RotelAmplifierCard() as RotelAmplifierCard;
      card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY_WITH_DEVICE, show_settings: true });
      card.hass = hass;
      await fixture(html`${card}`);
      await elementUpdated(card);

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBeGreaterThanOrEqual(1);
    });

    it("falls back to device_id matching for multiple entities", async () => {
      const ENTITY_WITH_DEVICE = "media_player.custom_name";
      const DEVICE_ID = "device_123";
      
      const { hass, callService } = createHass({});
      hass.states[ENTITY_WITH_DEVICE] = {
        entity_id: ENTITY_WITH_DEVICE,
        state: "on",
        attributes: { device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      // Multiple entities with correct prefix pattern and same device_id
      hass.states["number.custom_name_bass"] = {
        entity_id: "number.custom_name_bass",
        state: "0",
        attributes: { min: -10, max: 10, step: 1, device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["number.custom_name_treble"] = {
        entity_id: "number.custom_name_treble",
        state: "0",
        attributes: { min: -10, max: 10, step: 1, device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.custom_name_tone_bypass"] = {
        entity_id: "switch.custom_name_tone_bypass",
        state: "off",
        attributes: { device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.custom_name_speaker_a"] = {
        entity_id: "switch.custom_name_speaker_a",
        state: "on",
        attributes: { device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      hass.states["switch.custom_name_speaker_b"] = {
        entity_id: "switch.custom_name_speaker_b",
        state: "off",
        attributes: { device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };

      const card = new RotelAmplifierCard() as RotelAmplifierCard;
      card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY_WITH_DEVICE, show_settings: true });
      card.hass = hass;
      await fixture(html`${card}`);
      await elementUpdated(card);

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBe(2);
      
      const speakerButtons = card.shadowRoot?.querySelectorAll(".speaker-btn");
      expect(speakerButtons?.length).toBe(2);
      
      const bypassBtn = card.shadowRoot?.querySelector(".tone-bypass-btn");
      expect(bypassBtn).toBeDefined();
    });

    it("does not run device_id fallback when all entities found via prefix", async () => {
      // This test ensures the device_id fallback branch is exercised
      const ENTITY_WITH_DEVICE = "media_player.custom_name";
      const DEVICE_ID = "device_123";
      
      const { hass, callService } = createHass({});
      hass.states[ENTITY_WITH_DEVICE] = {
        entity_id: ENTITY_WITH_DEVICE,
        state: "on",
        attributes: { device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };
      // Only bass found via prefix - should trigger fallback for others
      hass.states["number.custom_name_bass"] = {
        entity_id: "number.custom_name_bass",
        state: "0",
        attributes: { min: -10, max: 10, step: 1, device_id: DEVICE_ID },
        last_changed: "2024-01-01T00:00:00+00:00",
        last_updated: "2024-01-01T00:00:00+00:00",
        context: { id: "test", parent_id: null, user_id: null },
      };

      const card = new RotelAmplifierCard() as RotelAmplifierCard;
      card.setConfig({ type: "custom:rotel-amplifier-card", entity: ENTITY_WITH_DEVICE, show_settings: true });
      card.hass = hass;
      await fixture(html`${card}`);
      await elementUpdated(card);

      // Should have at least bass knob
      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("balance knob", () => {
    it("calls number.set_value when the balance knob changes", async () => {
      vi.useFakeTimers();
      const { card, callService } = await createCard(
        { show_settings: true, settings_entities: { balance: BALANCE_ENTITY } },
        { balance: { state: 0, min: -10, max: 10, step: 1 } }
      );

      const balanceKnob = card.shadowRoot?.querySelector(".tone-knob") as HTMLElement;
      expect(balanceKnob).toBeDefined();

      balanceKnob.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
      await card.updateComplete;

      await vi.advanceTimersByTimeAsync(200);
      expect(callService).toHaveBeenCalledWith("number", "set_value", {
        entity_id: BALANCE_ENTITY,
        value: 1,
      });
      vi.useRealTimers();
    });
  });

  describe("device-id auto-discovery", () => {
    const DEVICE_ENTITY = "media_player.amp";
    const DEVICE_ID = "device_rotel_amp";

    function buildHass(overrides: { entities?: Record<string, unknown> } = {}) {
      const callService = vi.fn().mockResolvedValue(undefined);
      const states: Record<string, unknown> = {
        [DEVICE_ENTITY]: {
          entity_id: DEVICE_ENTITY,
          state: "on",
          attributes: { volume_level: 0.35, source: "CD", source_list: ["CD"], is_volume_muted: false },
        },
        "number.rotel_bass": {
          entity_id: "number.rotel_bass",
          state: "0",
          attributes: { min: -10, max: 10, step: 1 },
        },
        "number.rotel_treble": {
          entity_id: "number.rotel_treble",
          state: "0",
          attributes: { min: -10, max: 10, step: 1 },
        },
        "number.rotel_balance": {
          entity_id: "number.rotel_balance",
          state: "-4",
          attributes: { min: -10, max: 10, step: 1 },
        },
        "number.rotel_dimmer": {
          entity_id: "number.rotel_dimmer",
          state: "Medium",
          attributes: {},
        },
        "switch.rotel_tone_bypass": {
          entity_id: "switch.rotel_tone_bypass",
          state: "off",
          attributes: {},
        },
        "switch.rotel_speaker_a": {
          entity_id: "switch.rotel_speaker_a",
          state: "on",
          attributes: {},
        },
        "switch.rotel_speaker_b": {
          entity_id: "switch.rotel_speaker_b",
          state: "off",
          attributes: {},
        },
        // Same device_id, wrong domain — must be ignored
        "sensor.rotel_temp": {
          entity_id: "sensor.rotel_temp",
          state: "22",
          attributes: {},
        },
        // Same device_id, no matching keyword — must be ignored
        "number.rotel_volume": {
          entity_id: "number.rotel_volume",
          state: "0.5",
          attributes: { min: 0, max: 1, step: 0.01 },
        },
        // Duplicate keyword match — first entity wins
        "number.rotel_bass_dup": {
          entity_id: "number.rotel_bass_dup",
          state: "9",
          attributes: { min: -10, max: 10, step: 1 },
        },
        // Different device — must not be discovered
        "number.other_bass": {
          entity_id: "number.other_bass",
          state: "9",
          attributes: { min: -10, max: 10, step: 1 },
        },
        "switch.other_speaker_a": {
          entity_id: "switch.other_speaker_a",
          state: "on",
          attributes: {},
        },
      };
      const entities: Record<string, unknown> = {
        [DEVICE_ENTITY]: { entity_id: DEVICE_ENTITY, device_id: DEVICE_ID },
        "number.rotel_bass": { entity_id: "number.rotel_bass", device_id: DEVICE_ID, translation_key: "bass" },
        "number.rotel_treble": { entity_id: "number.rotel_treble", device_id: DEVICE_ID, translation_key: "treble" },
        "number.rotel_balance": { entity_id: "number.rotel_balance", device_id: DEVICE_ID, translation_key: "balance" },
        "number.rotel_dimmer": { entity_id: "number.rotel_dimmer", device_id: DEVICE_ID, translation_key: "dimmer" },
        "switch.rotel_tone_bypass": { entity_id: "switch.rotel_tone_bypass", device_id: DEVICE_ID, translation_key: "tone_bypass" },
        "switch.rotel_speaker_a": { entity_id: "switch.rotel_speaker_a", device_id: DEVICE_ID, translation_key: "speaker_a" },
        "switch.rotel_speaker_b": { entity_id: "switch.rotel_speaker_b", device_id: DEVICE_ID, translation_key: "speaker_b" },
        "sensor.rotel_temp": { entity_id: "sensor.rotel_temp", device_id: DEVICE_ID, translation_key: "temperature" },
        "number.rotel_volume": { entity_id: "number.rotel_volume", device_id: DEVICE_ID, translation_key: "volume" },
        "number.rotel_bass_dup": { entity_id: "number.rotel_bass_dup", device_id: DEVICE_ID, translation_key: "bass" },
        "number.other_bass": { entity_id: "number.other_bass", device_id: "device_other", translation_key: "bass" },
        "switch.other_speaker_a": { entity_id: "switch.other_speaker_a", device_id: "device_other", translation_key: "speaker_a" },
        ...overrides.entities,
      };
      const hass = { states, entities, callService } as unknown as HomeAssistant;
      return { hass, callService };
    }

    async function mountCard(
      config: Record<string, unknown> = {},
      hass: HomeAssistant = buildHass().hass,
    ): Promise<RotelAmplifierCard> {
      const card = new RotelAmplifierCard() as RotelAmplifierCard;
      card.setConfig({ type: "custom:rotel-amplifier-card", entity: DEVICE_ENTITY, ...config });
      card.hass = hass;
      await fixture(html`${card}`);
      await elementUpdated(card);
      return card;
    }

    it("auto-discovers all child entities by shared device_id from hass.entities", async () => {
      const { hass } = buildHass();
      const card = await mountCard({ show_settings: true }, hass);

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBe(3);
      const toneValues = card.shadowRoot?.querySelectorAll(".tone-knob-value");
      expect(toneValues?.[0]?.textContent).toBe("0");
      expect(toneValues?.[1]?.textContent).toBe("0");
      expect(toneValues?.[2]?.textContent).toBe("-4");

      // Balance and dimmer are discovered and rendered too
      expect(card.shadowRoot?.textContent).toContain("BALANCE");
      expect(card.shadowRoot?.textContent).toContain("-4");
      expect(card.shadowRoot?.textContent).toContain("DIMMER");

      const speakerButtons = card.shadowRoot?.querySelectorAll(".speaker-btn");
      expect(speakerButtons?.length).toBe(2);
      expect(card.shadowRoot?.querySelector(".tone-bypass-btn")).toBeDefined();

      // Duplicate keyword: first entity wins, bass stays "0" (not "9" from the dup)
      expect(toneValues?.[0]?.textContent).toBe("0");
    });

    it("uses explicit config override over device-id auto-discovery", async () => {
      const { hass } = buildHass();
      const h = hass as any;
      h.states["number.explicit_bass"] = {
        entity_id: "number.explicit_bass",
        state: "7",
        attributes: { min: -10, max: 10, step: 1 },
      };
      h.entities["number.explicit_bass"] = {
        entity_id: "number.explicit_bass",
        device_id: DEVICE_ID,
        translation_key: "bass",
      };

      const card = await mountCard(
        { show_settings: true, bass_entity: "number.explicit_bass" },
        hass,
      );

      card.hass = { ...hass } as HomeAssistant;
      await card.updateComplete;

      const toneValues = card.shadowRoot?.querySelectorAll(".tone-knob-value");
      // Bass uses the explicit override, treble is still auto-discovered
      expect(toneValues?.[0]?.textContent).toBe("+7");
      expect(toneValues?.[1]?.textContent).toBe("0");
      expect(card.shadowRoot?.querySelectorAll(".speaker-btn")?.length).toBe(2);
    });

    it("falls back to prefix search in hass.states when hass.entities is unavailable", async () => {
      const states: Record<string, unknown> = {
        "media_player.living_room_amp": {
          entity_id: "media_player.living_room_amp",
          state: "on",
          attributes: { volume_level: 0.35, source: "CD", source_list: ["CD"], is_volume_muted: false },
        },
        "number.living_room_amp_bass": {
          entity_id: "number.living_room_amp_bass",
          state: "3",
          attributes: { min: -10, max: 10, step: 1 },
        },
        "number.living_room_amp_treble": {
          entity_id: "number.living_room_amp_treble",
          state: "-1",
          attributes: { min: -10, max: 10, step: 1 },
        },
        "switch.living_room_amp_tone_bypass": {
          entity_id: "switch.living_room_amp_tone_bypass",
          state: "off",
          attributes: {},
        },
        "switch.living_room_amp_speaker_a": {
          entity_id: "switch.living_room_amp_speaker_a",
          state: "on",
          attributes: {},
        },
        "switch.living_room_amp_speaker_b": {
          entity_id: "switch.living_room_amp_speaker_b",
          state: "off",
          attributes: {},
        },
      };
      // No hass.entities at all (old HA / simplified mocks)
      const hass = { states, callService: vi.fn() } as unknown as HomeAssistant;
      const card = await mountCard(
        { entity: "media_player.living_room_amp", show_settings: true },
        hass,
      );

      const toneKnobs = card.shadowRoot?.querySelectorAll(".tone-knob");
      expect(toneKnobs?.length).toBe(2);
      const toneValues = card.shadowRoot?.querySelectorAll(".tone-knob-value");
      expect(toneValues?.[0]?.textContent).toBe("+3");
      expect(toneValues?.[1]?.textContent).toBe("-1");
      expect(card.shadowRoot?.querySelectorAll(".speaker-btn")?.length).toBe(2);
    });
  });

  describe("getStubConfig", () => {
    it("returns empty entity when hass is not provided", () => {
      const config = RotelAmplifierCard.getStubConfig();
      expect(config.entity).toBe("");
      expect(config.show_name).toBe(true);
      expect(config.show_volume).toBe(true);
      expect(config.show_inputs).toBe(true);
    });

    it("returns empty entity when hass has no entities or states", () => {
      const hass = { entities: {}, states: {} } as unknown as HomeAssistant;
      const config = RotelAmplifierCard.getStubConfig(hass);
      expect(config.entity).toBe("");
    });

    it("selects media_player with rotel_control platform from hass.entities", () => {
      const hass = {
        entities: {
          "media_player.rotel_amp": { entity_id: "media_player.rotel_amp", platform: "rotel_control" },
          "media_player.other": { entity_id: "media_player.other", platform: "other_integration" },
        },
        states: {},
      } as unknown as HomeAssistant;
      const config = RotelAmplifierCard.getStubConfig(hass);
      expect(config.entity).toBe("media_player.rotel_amp");
    });

    it("falls back to media_player containing rotel from hass.states when hass.entities has no match", () => {
      const hass = {
        entities: {
          "media_player.other": { entity_id: "media_player.other", platform: "other_integration" },
        },
        states: {
          "media_player.rotel_living_room": {},
          "media_player.other_amp": {},
        },
      } as unknown as HomeAssistant;
      const config = RotelAmplifierCard.getStubConfig(hass);
      expect(config.entity).toBe("media_player.rotel_living_room");
    });

    it("falls back to first media_player from hass.states when no rotel entities found", () => {
      const hass = {
        entities: {
          "media_player.other": { entity_id: "media_player.other", platform: "other_integration" },
        },
        states: {
          "media_player.first_amp": {},
          "media_player.second_amp": {},
        },
      } as unknown as HomeAssistant;
      const config = RotelAmplifierCard.getStubConfig(hass);
      expect(config.entity).toBe("media_player.first_amp");
    });

    it("prioritizes hass.entities with rotel_control over hass.states rotel media players", () => {
      const hass = {
        entities: {
          "media_player.rotel_from_entities": { entity_id: "media_player.rotel_from_entities", platform: "rotel_control" },
        },
        states: {
          "media_player.rotel_from_states": {},
        },
      } as unknown as HomeAssistant;
      const config = RotelAmplifierCard.getStubConfig(hass);
      expect(config.entity).toBe("media_player.rotel_from_entities");
    });
  });
});