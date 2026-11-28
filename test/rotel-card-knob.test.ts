import { afterEach, describe, expect, it, vi } from "vitest";
import { elementUpdated, fixture, fixtureCleanup, html } from "@open-wc/testing/pure";
import type { HomeAssistant } from "custom-card-helpers";
import { RotelAmplifierCard } from "../src/rotel-amplifier-card";

const ENTITY = "media_player.rotel";

interface StateOptions {
  state?: string;
  volume_level?: number;
  source?: string;
  source_list?: string[];
  is_volume_muted?: boolean;
  fixed_volume?: boolean;
}

function createHass(options: StateOptions = {}) {
  const attributes: Record<string, unknown> = {
    volume_level: options.volume_level ?? 0.35,
    source: options.source ?? "CD",
    source_list: options.source_list ?? ["CD", "AUX", "TUNER", "PHONO"],
    is_volume_muted: options.is_volume_muted ?? false,
    model: "RA-1572",
    friendly_name: "Rotel Amplifier",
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

describe("rotel-amplifier-card rotary knob", () => {
  it("renders the knob by default when volume_control is not set", async () => {
    const { card } = await createCard();

    expect(queryOptional(card, ".knob")).not.toBeNull();
    expect(queryOptional(card, 'input[type="range"]')).toBeNull();
  });

  it("renders the knob when volume_control is 'knob'", async () => {
    const { card } = await createCard({ volume_control: "knob" });

    expect(queryOptional(card, ".knob")).not.toBeNull();
    expect(queryOptional(card, 'input[type="range"]')).toBeNull();
  });

  it("renders the slider when volume_control is 'slider'", async () => {
    const { card } = await createCard({ volume_control: "slider" });

    expect(queryOptional(card, ".knob")).toBeNull();
    expect(queryOptional<HTMLInputElement>(card, 'input[type="range"]')).not.toBeNull();
  });

  it("disables the knob when fixed volume is active", async () => {
    const { card } = await createCard({}, { fixed_volume: true });

    const knob = query(card, ".knob");
    expect(knob.classList.contains("disabled")).toBe(true);
    expect(knob.getAttribute("aria-disabled")).toBe("true");
  });

  it("does not send volume commands from the knob while fixed volume is active", async () => {
    const { card, callService } = await createCard({}, { fixed_volume: true });

    const knob = query(card, ".knob");
    knob.dispatchEvent(pointerEvent("pointerdown", { clientY: 100 }));
    knob.dispatchEvent(pointerEvent("pointermove", { clientY: 50 }));
    knob.dispatchEvent(pointerEvent("pointerup", { clientY: 50 }));
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -1 }));
    await card.updateComplete;

    expect(callService).not.toHaveBeenCalled();
  });

  it("updates the VFD display preview during drag before debounce elapses", async () => {
    const { card } = await createCard({}, { volume_level: 0.0 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(pointerEvent("pointerdown", { clientY: 200 }));
    // Drag up ~100px → +120 units → clamped to 96
    knob.dispatchEvent(pointerEvent("pointermove", { clientY: 100 }));
    await card.updateComplete;

    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 96");
  });

  it("sends volume_set with debounce after a wheel step", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -1 }));
    await card.updateComplete;

    // Not yet called before debounce elapses
    expect(callService).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(200);
    expect(callService).toHaveBeenCalledTimes(1);
    expect(callService).toHaveBeenCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 49 / 96,
    });
    vi.useRealTimers();
  });

  it("flushes the pending volume change immediately on pointer up", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(pointerEvent("pointerdown", { clientY: 100 }));
    knob.dispatchEvent(pointerEvent("pointermove", { clientY: 90 }));
    // Before pointer up the debounced call has not fired
    expect(callService).not.toHaveBeenCalled();

    knob.dispatchEvent(pointerEvent("pointerup", { clientY: 90 }));
    expect(callService).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("rotates the knob indicator synchronously with the volume level", async () => {
    const { card } = await createCard({}, { volume_level: 0.5 });

    const indicator = query(card, ".knob-indicator");
    // 0.5 * 96 = 48 → fraction 0.5 → angle -135 + 135 = 0
    expect(indicator.getAttribute("transform")).toBe("rotate(0 60 60)");
  });

  it("disables the knob when the amplifier is off", async () => {
    const { card } = await createCard({}, { state: "off" });

    const knob = query(card, ".knob");
    expect(knob.classList.contains("disabled")).toBe(true);
    expect(knob.getAttribute("aria-disabled")).toBe("true");
  });

  it("does not send volume commands from the knob while the amplifier is off", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { state: "off" });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -1 }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);

    expect(callService).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("clears the preview after a wheel change so external state is reflected", async () => {
    vi.useFakeTimers();
    const { card, hass } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -1 }));
    await card.updateComplete;
    await vi.advanceTimersByTimeAsync(200);

    // Simulate an external volume change reported by hass.
    hass.states[ENTITY].attributes.volume_level = 0.9;
    card.hass = { ...hass } as HomeAssistant;
    await card.updateComplete;

    expect(query(card, ".vfd-volume").textContent?.trim()).toBe("VOL 86");
    vi.useRealTimers();
  });

  it("does not duplicate volume_set on pointer up after the debounce already fired", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(pointerEvent("pointerdown", { clientY: 200 }));
    knob.dispatchEvent(pointerEvent("pointermove", { clientY: 190 }));
    await card.updateComplete;

    // Let the debounced call fire during the drag pause.
    await vi.advanceTimersByTimeAsync(200);
    const afterDebounce = callService.mock.calls.length;
    expect(afterDebounce).toBe(1);

    knob.dispatchEvent(pointerEvent("pointerup", { clientY: 190 }));
    expect(callService.mock.calls.length).toBe(afterDebounce);
    vi.useRealTimers();
  });

  it("supports keyboard arrows to change volume", async () => {
    vi.useFakeTimers();
    const { card, callService } = await createCard({}, { volume_level: 0.5 });

    const knob = query(card, ".knob");
    knob.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }));
    await card.updateComplete;

    expect(callService).toHaveBeenCalledTimes(1);
    expect(callService).toHaveBeenCalledWith("media_player", "volume_set", {
      entity_id: ENTITY,
      volume_level: 49 / 96,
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