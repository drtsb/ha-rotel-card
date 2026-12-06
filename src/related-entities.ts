export interface AutoDiscoveredEntities {
  bass_entity?: string;
  treble_entity?: string;
  balance_entity?: string;
  dimmer_entity?: string;
  tone_bypass_entity?: string;
  speaker_a_entity?: string;
  speaker_b_entity?: string;
}

const AUTO_DISCOVER_KEYWORDS: Record<keyof AutoDiscoveredEntities, string[]> = {
  bass_entity: ["bass"],
  treble_entity: ["treble"],
  balance_entity: ["balance"],
  dimmer_entity: ["dimmer"],
  tone_bypass_entity: ["bypass", "tone_bypass"],
  speaker_a_entity: ["speaker_a", "speakers_a"],
  speaker_b_entity: ["speaker_b", "speakers_b"],
};

function keywordMatches(text: string, keyword: string): boolean {
  const regex = new RegExp(`(^|[^a-z0-9_])${keyword}([^a-z0-9_]|$)`, 'i');
  return regex.test(text);
}

export function discoverRelatedEntities(hass: any, mainEntityId: string): AutoDiscoveredEntities {
  if (!mainEntityId || !hass) return {};
  const entities = (hass as { entities?: Record<string, unknown> }).entities;
  if (entities) {
    const mainEntry = entities[mainEntityId];
    const deviceId =
      mainEntry && typeof mainEntry === "object"
        ? (mainEntry as { device_id?: unknown }).device_id
        : undefined;
    if (deviceId) {
      const found: Partial<AutoDiscoveredEntities> = {};
      for (const [entityId, entry] of Object.entries(entities)) {
        if (!entry || typeof entry !== "object") continue;
        const regEntry = entry as { device_id?: unknown; translation_key?: string; original_name?: string };
        if (regEntry.device_id !== deviceId) continue;
        const domain = String(entityId).split(".")[0];
        if (domain !== "number" && domain !== "switch" && domain !== "select") continue;
        const text = `${regEntry.translation_key ?? ""} ${regEntry.original_name ?? ""} ${entityId}`.toLowerCase();
        for (const [rawKey, keywords] of Object.entries(AUTO_DISCOVER_KEYWORDS)) {
          const key = rawKey as keyof AutoDiscoveredEntities;
          if (found[key]) continue;
          if (keywords.some((kw) => keywordMatches(text, kw))) {
            found[key] = entityId;
            break;
          }
        }
      }
      return found as AutoDiscoveredEntities;
    }
  }
  if (!hass?.states) return {};
  const prefix = mainEntityId.replace(/^media_player\./, "");
  const candidates: Record<string, string> = {
    bass_entity: `number.${prefix}_bass`,
    treble_entity: `number.${prefix}_treble`,
    balance_entity: `number.${prefix}_balance`,
    dimmer_entity: `select.${prefix}_dimmer`,
    tone_bypass_entity: `switch.${prefix}_tone_bypass`,
    speaker_a_entity: `switch.${prefix}_speaker_a`,
    speaker_b_entity: `switch.${prefix}_speaker_b`,
  };
  const found: Record<string, string> = {};
  for (const [key, entityId] of Object.entries(candidates)) {
    const state = hass.states[entityId];
    if (state && state.state !== "unavailable" && state.state !== "unknown") {
      found[key] = entityId;
    }
  }
  return found as AutoDiscoveredEntities;
}