[![HACS Default](https://img.shields.io/badge/HACS-Default-green.svg)](https://hacs.xyz/)
[![GitHub Release](https://img.shields.io/github/v/release/KroFR/environmental-ha-card)](https://github.com/KroFR/environmental-ha-card/releases)
[![Home Assistant](https://img.shields.io/badge/Home_Assistant-2024.11%2B-blue)](https://www.home-assistant.io/)
[![HACS Validation](https://github.com/KroFR/environmental-ha-card/actions/workflows/hacs.yaml/badge.svg)](https://github.com/KroFR/environmental-ha-card/actions/workflows/hacs.yaml)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

# 🌿 Environmental Card

A unified and extensible custom card for [Home Assistant](https://www.home-assistant.io/) that displays environmental conditions, levels, forecasts, and alerts from supported integrations.

Environmental Card automatically discovers compatible Home Assistant integrations and their associated entities. It provides a consistent interface across different data sources while preserving integration-specific data where useful.

## ✨ Features

- Automatic integration and entity discovery through Home Assistant registries
- Visual configuration editor
- Standard and compact Tile layouts, with optional Tile title, adaptive positioning, colors, and typography controls
- Current and D+1 forecast data when provided by the integration
- Global alert panel with localized title, level indicator, optional integration/location subtitle, and progress bar
- Unified, native, and custom color schemes
- Light and dark theme support
- Responsive desktop and mobile layouts
- Multiple instances of the same integration
- Normalized integration model designed for future integrations

## 📡 Supported integrations and Data sources

| Integration | Data | Forecast | Details |
|---|---|---:|---:|
| [Atmo France](https://github.com/sebcaps/atmofrance) | Pollution | D+1 | — |
| [Atmo France](https://github.com/sebcaps/atmofrance) | Pollen | D+1 | — |
| [Kleenex Pollen Radar](https://github.com/MarcoGos/kleenex_pollenradar) | Pollen (trees, grasses, weeds | D+1 | Yes |
| [VigiEau](https://github.com/kamaradclimber/vigieau) | Water restrictions | — | Yes |

Additional Home Assistant integrations can be supported on request or contributed through pull requests.

## 💻 Layouts

### Standard

The Standard layout displays the complete card with its global level, data tiles, forecasts, measurements, schedules, and details according to the capabilities of the selected integration.

| Light Theme | Dark Theme |
|---|---|
| <img width="502" height="252" alt="image" src="https://github.com/user-attachments/assets/67f1b9ea-d9a5-42eb-89a5-6d571f4db936" /> | <img width="503" height="252" alt="image" src="https://github.com/user-attachments/assets/e92e20cd-5b4b-4bfa-a253-736b4157268e" /> |

### Tile

The Tile layout provides a compact status card suitable for Home Assistant dashboards.

Clicking the Tile opens the complete Standard card in a responsive popup. All Standard layout options remain configurable even when the dashboard card uses the Tile layout.

| Light Theme | Dark Theme |
|---|---|
| <img width="503" height="60" alt="image" src="https://github.com/user-attachments/assets/d3d4c264-8956-4923-8e4f-550ba9e01847" /> | <img width="508" height="62" alt="image" src="https://github.com/user-attachments/assets/ef343341-7760-4612-8994-29a35ae530c1" /> |

## 📦 Installation

### Marketplace (HA 2026.11 and newer)

[![Open your Home Assistant instance and open the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=environmental-ha-card)

or

1. Open the Marketplace → search for **Environmental Card**
2. Click it → install
3. The Marketplace installs the plugin into www/community/environmental-ha-card/ and adds it as a dashboard resource

### HACS (HA before 2026.11)

1. Install HACS if you don't have it already
2. Open HACS in Home Assistant
3. Search for **Environmental Card**
4. Click the download button

### Manual

1. Download `dist/environmental-card.js` from this repository.
2. Copy the file to `/config/www/environmental-card.js`.
3. Open **Settings > Dashboards > Resources**.
4. Add `/local/environmental-card.js` as a **JavaScript module**.
5. Refresh the browser.

## ➕ Adding the card

1. Edit a Home Assistant dashboard.
2. Select **Add card**.
3. Search for **Environmental Card**.
4. Select the card and configure it through the visual editor.

## 🧩 Configuration

The visual editor is the recommended way to configure the card. Compatible integrations and data types are detected automatically.

### Main options

| Option | Default | Description |
|---|---|---|
| `layout` | `standard` | `standard` or `tile` |
| `config_entry` | — | Home Assistant configuration entry selected by the editor |
| `source` | — | `pollution`, `pollen`, `pollen_radar`, or `water_restrictions`, according to the integration |
| `language` | `auto` | `auto`, `fr`, or `en`; automatic follows the Home Assistant user language |
| `color_scheme` | `unified` | `unified`, `native` (where supported), or `custom` |
| `show_summary` | `true` | Show the global alert panel (offered by the editor for applicable integrations) |
| `show_summary_subtitle` | `true` | Show integration and location below the global alert heading |
| `show_background` | `true` | Show the card background |
| `show_forecast` | `true` | Show J+1 comparisons when available |
| `show_measurements` | `true` | Show pollen concentrations when available |
| `show_inactive` | `true` | Include inactive VigiEau restrictions |
| `show_schedule` | `true` | Show restriction schedules when available |

The editor only displays capability-specific options when the selected integration supports them.

### Tile customization (Tile layout only)

The **Display → Tile customization** group is shown only when `layout: tile` is selected. Leaving the title empty uses the automatic source title; clearing a custom title removes `tile_title` from the saved configuration. Default values are omitted from YAML by the visual editor.

| Option | Default | Description |
|---|---|---|
| `tile_title` | Automatic | Custom compact Tile title. Empty uses the source title (for example, `VigiEau`). |
| `tile_responsive_layout` | `false` | When enabled, place the alert level to the right at Tile widths of 240px or more. Otherwise retain the stacked layout. |
| `tile_colored_title` | `false` | Use the alert level color for the Tile title, respecting the selected color scheme. |
| `tile_title_font_size` | `14` | Title font size in pixels, from 10 to 24. |
| `tile_level_font_size` | `10` | Alert level font size in pixels, from 8 to 20. |
| `tile_title_bold` | `true` | Display the Tile title in bold. |
| `tile_level_bold` | `false` | Display the alert level in bold. |

## Color schemes

Environmental Card separates the integration's semantic level from its display color.

### Unified

`unified` is the default. It provides a consistent visual language across integrations, which is especially useful when several Environmental Cards are displayed on the same dashboard.

Severity levels are normalized to:

```text
unavailable
low
mild
moderate
high
very_high
extreme
```

The Unified palette adapts to Home Assistant's light and dark themes.

### Native

`native` uses the color supplied or defined by the original integration when available.

If a native color is unavailable, the card falls back to the Unified palette.

### Custom

`custom` lets you define your own normalized palette:

The custom palette applies consistently to the Standard layout, Tile layout, global indicators, forecast markers, detail views, and supported schedules.

## Automatic discovery

Environmental Card discovers compatible integrations through Home Assistant's configuration, entity, and device registries.

Entities are associated with their integration instance through `config_entry_id`, allowing multiple instances of the same supported integration to be selected independently in the visual editor.

Data sources are identified using integration-specific entity metadata, such as unique IDs and translation keys, rather than relying solely on user-facing entity names.

## Forecast behavior

When a D+1 forecast is available and enabled, the card can compare the current and forecast periods.

For global level indicators, the current level is represented by the main bar. When tomorrow's normalized level differs, a marker above the bar indicates the forecast level.

If the forecast level is unchanged, no additional marker is displayed.

## Responsive behavior

Environmental Card is designed for both desktop and mobile dashboards.

- Standard content adapts to available width.
- Detail dialogs are scrollable on smaller screens.
- Mobile dialogs respect safe-area insets.
- Tile cards support Home Assistant Sections grid sizing.
- Kleenex detail results use three columns on desktop and one column on mobile.

## Adding New Integrations

Want support for a new integration? Open an issue with the integration's name and link. I'll review its compatibility with Environmental Card and consider adding support.

### Integration Architecture

Environmental Card uses an adapter-based architecture to transform integration-specific data into a normalized model shared by the UI.

Each supported integration is registered in `ENVIRONMENTAL_INTEGRATIONS` and defines:

- Supported data sources
- An integration-specific adapter
- Capability detection

Adapters transform source data into a normalized model containing:

- Source metadata and entity references
- Supported capabilities
- Current and optional forecast periods
- Global summaries
- Sections and items
- Normalized severity levels

Before rendering, each model is validated using `validateEnvironmentalModel()`.

This architecture keeps integration-specific logic separate from the main renderer, making it easier to add new integrations without modifying the core UI.

## 🛠️ Troubleshooting

### No compatible integration is listed

Verify that:

- the integration is installed and configured in Home Assistant;
- [the integration is supported](https://github.com/KroFR/environmental-ha-card#-supported-integrations-and-data-sources) by Environmental Card;
- the integration has created its expected entities;
- the current Home Assistant user can access those entities and registries.

### Renamed entities

Renaming an entity in Home Assistant should not break discovery because Environmental Card associates entities with their integration through the Home Assistant registries and `config_entry_id`.

## License

Released under the [MIT License](LICENSE).
