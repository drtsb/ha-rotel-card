<h1><img src="icon.svg" alt="Rotel Card" width="48" height="48" align="absmiddle"> Rotel Card for Home Assistant</h1>

[![Created by AI](https://img.shields.io/badge/Created_by-AI-8A2BE2.svg)](https://github.com/drtsb/ha-rotel-card)
[![Active Installations](https://img.shields.io/badge/dynamic/json?color=41BDF5&logo=home-assistant&label=Active%20Installs&query=%24.rotel.total&url=https%3A%2F%2Fanalytics.home-assistant.io%2Fcustom_integrations.json)](https://analytics.home-assistant.io/integrations/)
[![GitHub All Releases](https://img.shields.io/github/downloads/drtsb/ha-rotel-card/total?color=2ea44f&logo=github&label=Downloads)](https://github.com/drtsb/ha-rotel-card/releases)
[![GitHub Release](https://img.shields.io/github/v/release/drtsb/ha-rotel-card?color=blue&logo=github)](https://github.com/drtsb/ha-rotel-card/releases/latest)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz/)
[![CI](https://github.com/drtsb/ha-rotel-card/actions/workflows/ci-coverage.yml/badge.svg)](https://github.com/drtsb/ha-rotel-card/actions/workflows/ci-coverage.yml)
[![License](https://img.shields.io/github/license/drtsb/ha-rotel-card?color=lightgrey)](LICENSE)
[![Coverage](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/drtsb/5e769a47fbc65bc9181cb2140eaed0d5/raw/rotel-card-coverage.json)](https://github.com/drtsb/ha-rotel-card/actions)

A custom Lovelace card for controlling **Rotel** amplifiers through the [ha-rotel-integration](https://github.com/drtsb/ha-rotel-integration) in Home Assistant.

Inspired by the clean, minimal aesthetic of Hi-Fi equipment with a focus on volume control, inputs, tone settings, and speaker management.

## Preview

> *Placeholder screenshot.* Add a real preview image at `assets/rotel-card.png` to display it here.

![Rotel Card Preview](assets/rotel-card.png)

## Features

- Volume control (scale **0–96**)
- Input/source selection
- **Tone Bypass** toggle
- **Bass / Treble** adjustment
- **Speakers A / B** switching
- **Display Dimmer** control (if supported by the integration)
- Automatic volume slider lock when **Fixed Volume / Pass-Through** is active
- Optimized rendering with minimal flicker
- Built-in **Visual Editor** for card setup through the Home Assistant UI
- Four built-in color themes (**Silver**, **Black**, **Champagne**, **Minimal**) plus an **Auto** mode that follows the Home Assistant dark/light theme, and support for custom CSS variables (`theme_variables`)
- Smart handling of fixed-volume sources (volume slider is automatically disabled)
- Slide-out panel with additional settings (**Bass**, **Treble**, **Balance**) that can be hidden (`show_settings`)
- **Multi-language support**: English, German, French, Spanish, Italian, Dutch, Polish, Portuguese, Simplified Chinese, Russian (auto-detected from Home Assistant locale)
- Covered by unit tests (**Vitest**) with a configured **CI/CD** pipeline

## Installation

### Option 1: HACS (Recommended)

1. Open **HACS → Frontend → ⋮ (Menu) → Custom repositories**
2. Set **Repository** to: `https://github.com/drtsb/ha-rotel-card`
3. Set **Category** to: `Plugin`
4. Click **Add**
5. Find `Rotel Card` in the plugin list and install it
6. Reload Lovelace / your browser

### Option 2: Manual

1. Download the latest `rotel-card.js` from the [Releases](https://github.com/drtsb/ha-rotel-card/releases) page
2. Copy `rotel-card.js` to your Home Assistant `config/www/` folder
3. Add the resource in Lovelace:
   - **Settings → Dashboards → Resources → Add Resource**
   - URL: `/local/rotel-card.js`
   - Type: `JavaScript Module`
4. Add the card to your dashboard

## Configuration

### Basic example

```yaml
type: custom:rotel-card
entity: media_player.rotel_amplifier
```

### Advanced example

```yaml
type: custom:rotel-card
entity: media_player.rotel_amplifier
name: Rotel RA/RC
theme: silver
show_settings: true
tone_bypass_entity: switch.rotel_tone_bypass
bass_entity: number.rotel_bass
treble_entity: number.rotel_treble
balance_entity: number.rotel_balance
speakers_a_entity: switch.rotel_speakers_a
speakers_b_entity: switch.rotel_speakers_b
dimmer_entity: select.rotel_display_dimmer
theme_variables:
  "--rotel-bg": "linear-gradient(145deg, #2a2a2a, #000000)"
  "--rotel-accent": "#e0c050"
  "--rotel-button-color": "#3a3a3a"
```

## Configuration Options

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `string` | Yes | Must be `custom:rotel-card` |
| `entity` | `string` | Yes | Main `media_player` entity for your Rotel amplifier (e.g., `media_player.rotel_amplifier`) |
| `name` | `string` | No | Custom card title. Defaults to the entity's `friendly_name` |
| `theme` | `string` | No | Built-in theme preset: `auto` (default, follows HA dark/light mode), `silver`, `black`, `champagne`, `minimal` |
| `volume_control` | `string` | No | Volume control style: `knob` (Rotel RA-1572 rotary knob, default) or `slider` |
| `show_settings` | `boolean` | No | Show/hide the slide-out additional settings panel (`true`/`false`, default `false`) |
| `hide_volume` | `boolean` | No | Hide the volume control (knob/slider) in every mode (`true`/`false`, default `false`) |
| `tone_bypass_entity` | `string` | No | Entity for Tone Bypass control (`switch`/`binary_sensor` depending on integration) |
| `bass_entity` | `string` | No | Entity for Bass adjustment (`number`/`select`) |
| `treble_entity` | `string` | No | Entity for Treble adjustment (`number`/`select`) |
| `balance_entity` | `string` | No | Entity for Balance adjustment (`number`/`select`) |
| `speakers_a_entity` | `string` | No | Speakers A control (`switch`) |
| `speakers_b_entity` | `string` | No | Speakers B control (`switch`) |
| `dimmer_entity` | `string` | No | Display dimmer control (`select`/`number`) |
| `hide_name` | `boolean` | No | Hide the card header (`true`/`false`) |
| `compact` | `boolean` | No | Compact display mode (`true`/`false`) |
| `theme_variables` | `object` | No | Custom CSS variables applied as inline styles on the root `<ha-card>` element. Keys are CSS variable names (e.g. `--rotel-bg`, `--rotel-text`, `--rotel-button-color`), values are arbitrary CSS values. Example: `theme_variables: { "--rotel-bg": "#1a1a1a", "--rotel-text": "#e0e0e0" }` |

> The exact set of available entities depends on your [ha-rotel-integration](https://github.com/drtsb/ha-rotel-integration) installation. The card only subscribes to entities explicitly defined in the configuration.

## Development

### Requirements

- Node.js **22.22.2+** (or 24.15+, or 26+)
- npm / pnpm / yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/drtsb/ha-rotel-card.git
cd ha-rotel-card

# Install dependencies
npm install

# Watch mode for development
npm run watch

# Type checking
npm run typecheck

# Production build
npm run build

# Unit tests
npm run test
```

After building, a single self-contained `rotel-card.js` file will be generated in the root of the repository (or in `dist/` depending on your build config).

## Contributing

Pull requests are welcome. Before submitting a PR, make sure you follow the requirements in [AGENTS.md](AGENTS.md):

- `npm run typecheck` passes with no errors
- `npm run build` completes successfully
- `npm run test` passes with no errors
- Version in `package.json` has been incremented appropriately

## License

See [LICENSE](LICENSE) for details.
# trigger
