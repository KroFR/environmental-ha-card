/*
 * Environmental Card for Home Assistant
 * ======================================
 * A unified and extensible card for environmental data and alerts from Home Assistant integrations.
 *
 * Support for additional integrations can be added on request.
 *
 * License: MIT
 */

// ============================================================================
// CARD METADATA AND CUSTOM ELEMENT TAGS
// ============================================================================

const ENVIRONMENTAL_CARD_VERSION = "2026.12.7";
const ENVIRONMENTAL_CARD_TAG = "environmental-card";
const ENVIRONMENTAL_CARD_EDITOR_TAG = "environmental-card-editor";
const ENVIRONMENTAL_CARD_DIALOG_TAG = "environmental-card-details-dialog";
const ENVIRONMENTAL_CARD_STANDARD_DIALOG_TAG = "environmental-card-standard-dialog";

// ============================================================================
// LOCALIZATION
// ============================================================================

const ENVIRONMENTAL_TRANSLATIONS = {
	fr: {
		common: {
			unavailable: "Indisponible",
			unknown: "Inconnu",
			notAvailable: "Non disponible",
			today: "Aujourd’hui",
			tomorrow: "Demain",
			automatic: "Automatique",
			standard: "Standard",
			tile: "Tuile",
			yes: "Oui",
			no: "Non",
			unified: "Unifié",
			native: "Natif",
			custom: "Personnalisé"
		},
		card: {
			noSource: "Configurez la carte pour afficher les données environnementales de vos intégrations.",
			noData: "Aucune donnée compatible n’a été trouvée.",
			loading: "Chargement…"
		},
		source: {
			pollution: "Pollution",
			pollen: "Pollens",
			water_restrictions: "Restrictions d’eau",
			pollen_radar: "Pollen Radar"
		},
		kleenexLevels: ["Indisponible", "Faible", "Modéré", "Élevé", "Très élevé"],
		atmoLevels: {
			pollution: ["Indisponible", "Bon", "Moyen", "Dégradé", "Mauvais", "Très mauvais", "Extrêmement mauvais", "Événement"],
			pollen: ["Indisponible", "Très faible", "Faible", "Modéré", "Élevé", "Très élevé", "Extrêmement élevé"]
		},
		sections: {
			pollutants: "Polluants",
			pollens: "Pollens",
			pollenRadar: "Pollens par catégorie",
			restrictions: "Liste des restrictions d’eau"
		},
		labels: {
			active: "Restriction active",
			inactive: "Aucune restriction active",
			restriction: "Restriction",
			restrictionsInProgress: "Restrictions en cours",
			restrictionDetails: "Détails de la restriction",
			nextStart: "Prochaine restriction",
			nextEnd: "Fin de la restriction",
			nextRestrictionStart: "Début de la prochaine restriction",
			nextRestrictionEnd: "Fin de la restriction",
			details: "Détails",
			close: "Fermer",
			level: "Niveau",
			globalPollution: "Qualité de l’air - Pollution",
			globalPollen: "Qualité de l’air - Pollen",
			globalWater: "Restrictions d’eau",
			currentWaterRestrictions: "Restrictions d’eau en cours",
			alertLevelOf: "Alerte niveau {level} sur {maximum}"
		},
		editor: {
			source: "Source",
			integration: "Intégration",
			dataType: "Type de données",
			display: "Affichage",
			general: "Général",
			layout: "Disposition",
			tileTitle: "Titre de la tuile",
			tileCustomization: "Personnalisation de la tuile",
			tileResponsiveLayout: "Disposition adaptative de la tuile",
			tileColoredTitle: "Colorer le titre selon l’alerte",
			tileTitleFontSize: "Taille du titre de la tuile (px)",
			tileLevelFontSize: "Taille du niveau d’alerte (px)",
			tileTitleBold: "Titre en gras",
			tileLevelBold: "Niveau en gras",
			tileTitleAppearance: "Apparence du titre",
			tileLevelAppearance: "Apparence du niveau",
			tileColors: "Couleurs",
			appearance: "Apparence",
			colorScheme: "Palette de couleurs",
			colorLow: "Très faible",
			colorMild: "Faible / bon",
			colorModerate: "Modéré",
			colorHigh: "Élevé",
			colorVeryHigh: "Très élevé",
			colorExtreme: "Extrême",
			colorUnavailable: "Indisponible",
			language: "Langue",
			showSummary: "Afficher le niveau global",
			showSummarySubtitle: "Afficher le sous-titre de l’alerte globale",
			showBackground: "Afficher le fond de la carte",
			data: "Données",
			showForecast: "Afficher les prévisions J+1",
			showMeasurements: "Afficher les concentrations",
			restrictions: "Restrictions",
			showInactive: "Afficher les restrictions non actives",
			showSchedule: "Afficher les horaires",
			information: "Informations",
			noCompatible: "Aucune intégration Atmo France, VigiEau ou Kleenex compatible détectée",
			capabilities: "Capacités détectées",
			details: "Détails",
			forecast: "Prévisions J+1",
			current: "Données actuelles",
			entitiesFound: "Entités trouvées"
		}
	},
	en: {
		common: {
			unavailable: "Unavailable",
			unknown: "Unknown",
			notAvailable: "Not available",
			today: "Today",
			tomorrow: "Tomorrow",
			automatic: "Automatic",
			standard: "Standard",
			tile: "Tile",
			yes: "Yes",
			no: "No",
			unified: "Unified",
			native: "Native",
			custom: "Custom"
		},
		card: {
			noSource: "Configure the card to display environmental data from your integrations.",
			noData: "No compatible data was found.",
			loading: "Loading…"
		},
		source: {
			pollution: "Pollution",
			pollen: "Pollen",
			water_restrictions: "Water restrictions",
			pollen_radar: "Pollen Radar"
		},
		kleenexLevels: ["Unavailable", "Low", "Moderate", "High", "Very high"],
		atmoLevels: {
			pollution: ["Unavailable", "Good", "Fair", "Moderate", "Poor", "Very poor", "Extremely poor", "Event"],
			pollen: ["Unavailable", "Very low", "Low", "Moderate", "High", "Very high", "Extremely high"]
		},
		sections: {
			pollutants: "Pollutants",
			pollens: "Pollen",
			pollenRadar: "Pollen by category",
			restrictions: "Water restrictions"
		},
		labels: {
			active: "Active restriction",
			inactive: "No active restriction",
			restriction: "Restriction",
			restrictionsInProgress: "Restrictions in progress",
			restrictionDetails: "Restriction details",
			nextStart: "Next restriction",
			nextEnd: "Restriction ends",
			nextRestrictionStart: "Start of the next restriction",
			nextRestrictionEnd: "End of the restriction",
			details: "Details",
			close: "Close",
			level: "Level",
			globalPollution: "Air quality - Pollution",
			globalPollen: "Air quality - Pollen",
			globalWater: "Water restrictions",
			currentWaterRestrictions: "Current water restrictions",
			alertLevelOf: "Alert level {level} of {maximum}"
		},
		editor: {
			source: "Source",
			integration: "Integration",
			dataType: "Data type",
			display: "Display",
			general: "General",
			layout: "Layout",
			tileTitle: "Tile title",
			tileCustomization: "Tile customization",
			tileResponsiveLayout: "Adaptive tile layout",
			tileColoredTitle: "Color title based on alert level",
			tileTitleFontSize: "Tile title font size (px)",
			tileLevelFontSize: "Tile alert level font size (px)",
			tileTitleBold: "Bold title",
			tileLevelBold: "Bold alert level",
			tileTitleAppearance: "Title appearance",
			tileLevelAppearance: "Alert level appearance",
			tileColors: "Colors",
			appearance: "Appearance",
			colorScheme: "Color scheme",
			colorLow: "Very low",
			colorMild: "Low / good",
			colorModerate: "Moderate",
			colorHigh: "High",
			colorVeryHigh: "Very high",
			colorExtreme: "Extreme",
			colorUnavailable: "Unavailable",
			language: "Language",
			showSummary: "Show global level",
			showSummarySubtitle: "Show global alert subtitle",
			showBackground: "Show card background",
			data: "Data",
			showForecast: "Show D+1 forecast",
			showMeasurements: "Show concentrations",
			restrictions: "Restrictions",
			showInactive: "Show inactive restrictions",
			showSchedule: "Show schedules",
			information: "Information",
			noCompatible: "No compatible Atmo France, VigiEau or Kleenex integration detected",
			capabilities: "Detected capabilities",
			details: "Details",
			forecast: "D+1 forecast",
			current: "Current data",
			entitiesFound: "Entities found"
		}
	}
};

// ============================================================================
// SHARED UTILITY FUNCTIONS
// ============================================================================

function envLanguage(hass, configured = "auto") {
	if (configured !== "auto" && ENVIRONMENTAL_TRANSLATIONS[configured]) return configured;
	const language = String(hass?.locale?.language || hass?.language || "en").toLowerCase().split("-")[0];
	return ENVIRONMENTAL_TRANSLATIONS[language] ? language : "en";
}

function envTranslate(path, language = "en") {
	const read = source => path.split(".").reduce((value, key) => value?.[key], source);
	return String(read(ENVIRONMENTAL_TRANSLATIONS[language]) ?? read(ENVIRONMENTAL_TRANSLATIONS.en) ?? path);
}

function envEscape(value) {
	return String(value ?? "").replace(/[&<>'"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

function envSafeColor(value, fallback = "var(--primary-color)") {
	const color = String(value ?? "").trim();
	if (/^#[0-9a-f]{3,4}(?:[0-9a-f]{3,4})?$/i.test(color)) return color;
	if (/^(?:rgb|rgba|hsl|hsla)\(\s*[\d.%+\-\s,]+\)$/i.test(color)) return color;
	if (/^var\(--[a-z][a-z0-9-]*(?:,\s*var\(--[a-z][a-z0-9-]*\))?\)$/i.test(color)) return color;
	if (/^(?:transparent|currentColor)$/i.test(color)) return color;
	return fallback;
}

function envSafeIcon(value, fallback = "mdi:information-outline") {
	const icon = String(value ?? "").trim();
	return /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9_-]*$/i.test(icon) ? icon : fallback;
}

function envNormalize(value) {
	return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function envConfigEntryIds(entry) {
	const value = entry?.config_entry_id ?? entry?.config_entries ?? [];
	return (Array.isArray(value) ? value : [value]).filter(Boolean);
}

function envAvailability(state, label = "") {
	if (!state || state.state === "unavailable") return "unavailable";
	if (state.state === "unknown") return "unknown";
	return envNormalize(label) === "indisponible" || envNormalize(label) === "unavailable" ? "unavailable" : "available";
}

function envNumber(value) {
	if (typeof value !== "number" && typeof value !== "string") return null;
	const text = String(value).trim();
	if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) return null;
	const number = Number(text);
	return Number.isFinite(number) ? number : null;
}

function envDate(value) {
	const date = value ? new Date(value) : null;
	return date && !Number.isNaN(date.getTime()) ? date.toISOString() : null;
}

function envDateTimeOptions(hass, includeSeconds = false) {
	const timeFormat = String(hass?.locale?.time_format || "language").toLowerCase();
	const options = {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	};

	if (["12", "12h", "am_pm"].includes(timeFormat)) options.hourCycle = "h12";
	else if (["24", "24h"].includes(timeFormat)) options.hourCycle = "h23";
	if (includeSeconds) options.second = "2-digit";
	return options;
}

function envFormatDateTime(hass, language, date, includeSeconds = false) {
	const options = envDateTimeOptions(hass, includeSeconds);
	const format = String(hass?.locale?.date_format || "").toUpperCase();
	const formatter = new Intl.DateTimeFormat(hass?.locale?.time_format === "system" ? undefined : language, options);
	if (!["DMY", "MDY", "YMD"].includes(format)) return formatter.format(date);

	const parts = Object.fromEntries(formatter.formatToParts(date)
		.filter(part => part.type !== "literal").map(part => [part.type, part.value]));
	const dateText = [...format].map(part => parts[{ D: "day", M: "month", Y: "year" }[part]]).join("/");
	const timeText = [parts.hour, parts.minute, ...(includeSeconds ? [parts.second] : [])].join(":");
	return `${dateText} ${timeText}${parts.dayPeriod ? ` ${parts.dayPeriod}` : ""}`;
}

function envSourceTitle(source, language = "fr") {
	return envTranslate(`source.${source}`, language);
}

function envDefaultTileTitle(source, language) {
	if (source === "pollen_radar") return "Pollen";
	if (source === "water_restrictions") return "VigiEau";
	return envSourceTitle(source, language);
}

function envIntegrationTitle(entry) {
	const title = String(entry?.title || entry?.domain || "").trim();
	const domain = String(entry?.domain || "").toLowerCase();

	if (domain === "vigieau") {
		return title.replace(/^vigieau/i, "VigiEau");
	}

	if (domain === "kleenex_pollenradar") {
		return title ? `Kleenex - ${title}` : "Kleenex";
	}

	return title;
}

// ============================================================================
// DEFAULT CONFIGURATION
// ============================================================================

const ENVIRONMENTAL_DEFAULT_CONFIG = {
	type: "custom:environmental-card",
	layout: "standard",
	tile_responsive_layout: false,
	tile_colored_title: false,
	tile_title_font_size: 14,
	tile_level_font_size: 10,
	tile_title_bold: true,
	tile_level_bold: false,
	config_entry: "",
	source: "",
	language: "auto",
	color_scheme: "unified",
	color_low: "#7CB342",
	color_mild: "#388E3C",
	color_moderate: "#C69200",
	color_high: "#E65100",
	color_very_high: "#C62828",
	color_extreme: "#8E24AA",
	color_unavailable: "#9E9E9E",
	show_summary: true,
	show_summary_subtitle: true,
	show_background: true,
	show_forecast: true,
	show_measurements: true,
	show_inactive: true,
	show_schedule: true
};

// ============================================================================
// COLOR SCHEMES AND SEVERITY RESOLUTION
// ============================================================================

const ENVIRONMENTAL_UNIFIED_COLORS = {
	light: { low: "#7CB342", mild: "#388E3C", moderate: "#C69200", high: "#E65100", very_high: "#C62828", extreme: "#8E24AA", unavailable: "#9E9E9E" },
	dark: { low: "#9CCC65", mild: "#66BB6A", moderate: "#FFD54F", high: "#FFB74D", very_high: "#FF6B6B", extreme: "#CE93D8", unavailable: "#9E9E9E" }
};

function envResolvedColor(status, config, hass) {
	const severity = status?.severity || "unavailable";
	const mode = config?.color_scheme === "native" && config?.native_colors !== true ? "unified" : config?.color_scheme || "unified";
	if (mode === "native" && status?.sourceColor) return status.sourceColor;
	if (mode === "custom") return config?.[`color_${severity}`] || ENVIRONMENTAL_DEFAULT_CONFIG[`color_${severity}`] || config?.color_unavailable;
	const palette = hass?.themes?.darkMode ? ENVIRONMENTAL_UNIFIED_COLORS.dark : ENVIRONMENTAL_UNIFIED_COLORS.light;
	return palette[severity] || palette.unavailable;
}

function envApplyColorScheme(model, config, hass) {
	if (!model) return model;
	for (const period of Object.values(model.periods || {})) {
		if (period?.summary) {
			period.summary.color = envResolvedColor(period.summary, config, hass);
			if (period.summary.details) {
				period.summary.details.color = period.summary.color;
				for (const group of period.summary.details.groups || []) {
					if (group.type === "restriction_list") for (const item of group.value || []) item.color = envResolvedColor(item, config, hass);
				}
			}
		}
		for (const section of period?.sections || []) {
			for (const item of section.items || []) {
				if (item.status) item.status.color = envResolvedColor(item.status, config, hass);
				if (item.schedule) item.schedule.color = envResolvedColor({ severity: item.active ? "very_high" : "low", sourceColor: item.schedule.color }, config, hass);
				if (item.details) {
					item.details.color = item.status?.color || item.details.color;
					for (const group of item.details.groups || []) {
						if (group.layout === "kleenex") group.color = envResolvedColor(group, config, hass);
					}
				}
			}
		}
	}
	return model;
}

// ============================================================================
// DISCOVERY CACHE AND DIAGNOSTICS
// ============================================================================

const ENVIRONMENTAL_DISCOVERY_CACHE = new WeakMap();

function envLoadDiscovery(hass) {
	const connection = hass?.connection;
	if (!connection || !hass?.callWS) return Promise.resolve(new EnvironmentalDiscovery(hass));

	const cached = ENVIRONMENTAL_DISCOVERY_CACHE.get(connection);
	if (cached) return cached;

	const request = EnvironmentalDiscovery.load(hass).catch(error => {
		ENVIRONMENTAL_DISCOVERY_CACHE.delete(connection);
		throw error;
	});

	ENVIRONMENTAL_DISCOVERY_CACHE.set(connection, request);
	return request;
}

// ============================================================================
// HOME ASSISTANT DISCOVERY
// ============================================================================

class EnvironmentalDiscovery {
	constructor(hass, entities = null, devices = null, configEntries = null) {
		this.hass = hass;
		this.entities = entities || Object.values(hass?.entities || {});
		this.devices = devices || Object.values(hass?.devices || {});
		this.configEntries = configEntries || [];
		this.entitiesByConfigEntry = new Map();

		for (const entity of this.entities) {
			for (const entryId of new Set(envConfigEntryIds(entity))) {
				if (!this.entitiesByConfigEntry.has(entryId)) this.entitiesByConfigEntry.set(entryId, []);
				this.entitiesByConfigEntry.get(entryId).push(entity);
			}
		}

		const supported = new Set(Object.keys(ENVIRONMENTAL_INTEGRATIONS));
		this._compatibleEntries = this.configEntries
			.filter(entry => supported.has(String(entry?.domain || "").toLowerCase()) && this.entitiesByConfigEntry.has(entry.entry_id))
			.sort((left, right) => String(left.title || left.domain).localeCompare(String(right.title || right.domain)));
		this._compatibleEntriesById = new Map(this._compatibleEntries.map(entry => [entry.entry_id, entry]));
	}

	static async load(hass) {
		if (!hass?.callWS) return new EnvironmentalDiscovery(hass);
		const [entities, devices, configEntries] = await Promise.all([
			hass.callWS({ type: "config/entity_registry/list" }),
			hass.callWS({ type: "config/device_registry/list" }),
			hass.callWS({ type: "config_entries/get" })
		]);
		return new EnvironmentalDiscovery(hass, Array.isArray(entities) ? entities : [], Array.isArray(devices) ? devices : [], Array.isArray(configEntries) ? configEntries : []);
	}

	compatibleEntries() {
		return [...this._compatibleEntries];
	}

	entitiesForConfigEntry(configEntryId) {
		return [...(this.entitiesByConfigEntry.get(configEntryId) || [])];
	}

	capabilities(configEntryId) {
		const entities = this.entitiesForConfigEntry(configEntryId);
		const entry = this._compatibleEntriesById.get(configEntryId);
		const integration = ENVIRONMENTAL_INTEGRATIONS[String(entry?.domain || entities[0]?.platform || "").toLowerCase()];
		return integration?.detectCapabilities?.(this, entities) || ENVIRONMENTAL_EMPTY_CAPABILITIES;
	}

	sourceOptions(configEntryId) {
		const entry = this._compatibleEntriesById.get(configEntryId);
		const integration = ENVIRONMENTAL_INTEGRATIONS[String(entry?.domain || "").toLowerCase()];
		const capabilities = this.capabilities(configEntryId);
		return Object.keys(integration?.sources || {}).filter(source => capabilities[source]);
	}

	context(configEntryId, source) {
		const entry = this._compatibleEntriesById.get(configEntryId);
		const entities = this.entitiesForConfigEntry(configEntryId);
		const deviceIds = new Set(entities.map(item => item.device_id).filter(Boolean));
		const devices = this.devices.filter(item => deviceIds.has(item.id));
		const device = devices[0] || null;
		return { hass: this.hass, entry, entities, devices, device, configEntryId, source };
	}

}

// ============================================================================
// NORMALIZED ADAPTER BASE
// ============================================================================

class EnvironmentalAdapter {
	constructor(context, language) {
		this.context = context;
		this.hass = context.hass;
		this.language = language;
	}

	state(entry) { return entry?.entity_id ? this.hass?.states?.[entry.entity_id] || null : null; }

	text(entry) {
		const state = this.state(entry);
		return envNormalize([entry?.unique_id, entry?.original_name, state?.attributes?.friendly_name, entry?.entity_id].join(" "));
	}

	isForecast(entry) { return /j\s*\+\s*1/.test(this.text(entry)); }

	sourceMetadata(integration, type) {
		const device = this.context.device;
		const provider = String(device?.manufacturer || "").replace(/^Atmo France[- ]*/i, "").trim() || null;
		const location = this.location();
		return {
			integration,
			type,
			configEntryId: this.context.configEntryId,
			deviceId: device?.id || null,
			name: this.context.entry?.title || device?.name_by_user || device?.name || integration,
			location,
			provider
		};
	}

	location() {
		const states = this.context.entities.map(entry => this.state(entry)).filter(Boolean);
		const city = states.map(state => {
			const attributes = state.attributes || {};
			return attributes["Nom de la commune"] || attributes.commune || attributes.ville || attributes.city;
		}).find(Boolean);
		const zone = states.map(state => state.attributes?.["Nom de la zone"]).find(Boolean);
		const location = String(city || zone || this.context.device?.name_by_user || this.context.device?.name || "")
			.replace(/^Vigieau\s+/i, "")
			.replace(/\s+(?:AEP|Eaux? superficielles?|Eaux? souterraines?)$/i, "")
			.replace(/\s*\([^)]*\)\s*$/, "")
			.trim();
		return location || null;
	}

	updatedAt(states) {
		const values = states.map(state => state?.attributes?.["Date de mise à jour"] || state?.last_updated).filter(Boolean).map(value => Date.parse(value)).filter(Number.isFinite);
		return values.length ? new Date(Math.max(...values)).toISOString() : null;
	}
}

// ============================================================================
// ATMO FRANCE ADAPTERS
// ============================================================================

function envAtmoIdentity(entry) {
	const match = String(entry?.unique_id || "").match(/^[^-]+-(?:[0-9]{5}|2[AB][0-9]{3})-(.+?)(-J\+1)?$/i);
	if (!match) return null;
	const label = envNormalize(match[1]);
	const forecast = Boolean(match[2]);
	const pollution = { "qualite globale": "global", ozone: "ozone", pm10: "pm10", pm25: "pm25", "dioxyde d'azote": "no2", "dioxyde de soufre": "so2" };
	if (Object.prototype.hasOwnProperty.call(pollution, label)) return { source: "pollution", role: pollution[label], forecast };
	if (label === "qualite globale pollen") return { source: "pollen", kind: "global", forecast };
	const pollen = label.match(/^(niveau|concentration) (ambroisie|armoise|aulne|bouleau|gramine|olivier)$/);
	return pollen ? { source: "pollen", kind: pollen[1] === "niveau" ? "level" : "concentration", pollen: pollen[2], forecast } : null;
}
const ENVIRONMENTAL_ATMO_COLORS = ["#ddd", "#50f0e6", "#50ccaa", "#f0e641", "#ff5050", "#960032", "#872181", "#888"];

class AtmoAdapterBase extends EnvironmentalAdapter {
	isForecast(entry) { return envAtmoIdentity(entry)?.forecast === true; }
	atmoStatus(entry) {
		const state = this.state(entry);
		const pollen = this.context.source === "pollen";
		const raw = String(state?.state ?? "").trim();
		const numeric = Number(raw);
		const maximum = pollen ? 6 : 7;
		const validCode = raw !== "" && Number.isInteger(numeric) && numeric >= 0 && numeric <= maximum;
		const unavailable = !state || ["unknown", "unavailable"].includes(raw.toLowerCase()) || (validCode && numeric === 0);
		const code = validCode ? numeric : null;
		const labels = ENVIRONMENTAL_TRANSLATIONS[this.language]?.atmoLevels?.[pollen ? "pollen" : "pollution"]
			|| ENVIRONMENTAL_TRANSLATIONS.fr.atmoLevels[pollen ? "pollen" : "pollution"];
		const label = unavailable ? labels[0] : code !== null ? labels[code]
			: state?.attributes?.["Libellé"] || envTranslate("common.notAvailable", this.language);
		const sourceColor = unavailable ? ENVIRONMENTAL_ATMO_COLORS[0]
			: code !== null ? ENVIRONMENTAL_ATMO_COLORS[code]
			: state?.attributes?.["Couleur"] || ENVIRONMENTAL_ATMO_COLORS[0];
		const severityMap = pollen
			? ["unavailable", "low", "mild", "moderate", "high", "very_high", "extreme"]
			: ["unavailable", "mild", "moderate", "high", "very_high", "extreme", "extreme", "unavailable"];
		return {
			availability: unavailable ? "unavailable" : envAvailability(state, label),
			value: code !== null && code >= 1 && code <= 6 ? code : null,
			label,
			severity: unavailable ? "unavailable" : severityMap[code] || "unavailable",
			sourceColor,
			color: sourceColor,
			icon: state?.attributes?.icon || entry?.original_icon || "mdi:gauge"
		};
	}

	period(id, summaryEntry, section) {
		const states = [this.state(summaryEntry), ...section.items.flatMap(item => item.sourceEntities || []).map(entityId => this.hass?.states?.[entityId])].filter(Boolean);
		const summary = this.atmoStatus(summaryEntry);
		return {
			id,
			label: envTranslate(id === "current" ? "common.today" : "common.tomorrow", this.language),
			available: summary.availability === "available",
			summary,
			sections: [section],
			updatedAt: this.updatedAt(states)
		};
	}
}

class AtmoAirQualityAdapter extends AtmoAdapterBase {
	role(entry) { const id = envAtmoIdentity(entry); return id?.source === "pollution" ? id.role : null; }

	title(role) { return ({ pm25: "PM2.5", pm10: "PM10", ozone: "Ozone", no2: "NO₂", so2: "SO₂" })[role] || role; }

	buildPeriod(entries, id) {
		const matching = entries.filter(entry => this.isForecast(entry) === (id === "forecast1d"));
		const byRole = new Map(matching.map(entry => [this.role(entry), entry]).filter(([role]) => role));
		const summaryEntry = byRole.get("global");
		if (!summaryEntry) return null;
		const order = ["ozone", "pm10", "pm25", "no2", "so2"];
		const items = order.filter(role => byRole.has(role)).map(role => {
			const entry = byRole.get(role);
			const status = this.atmoStatus(entry);
			return { id: role, title: this.title(role), icon: status.icon, availability: status.availability, status, measurement: null, active: null, schedule: null, details: null, sourceEntities: [entry.entity_id] };
		});
		return this.period(id, summaryEntry, { id: "pollutants", title: envTranslate("sections.pollutants", this.language), icon: "mdi:molecule", items });
	}

	build() {
		const entries = this.context.entities.filter(entry => entry.entity_id?.startsWith("sensor.") && this.role(entry));
		const current = this.buildPeriod(entries, "current");
		const forecast1d = this.buildPeriod(entries, "forecast1d");
		return {
			schemaVersion: 1,
			source: this.sourceMetadata("atmofrance", "pollution"),
			capabilities: { current: Boolean(current), forecast1d: Boolean(forecast1d), details: false },
			periods: { ...(current ? { current } : {}), ...(forecast1d ? { forecast1d } : {}) }
		};
	}
}

class AtmoPollenAdapter extends AtmoAdapterBase {
	pollenIdentity(entry) { const id = envAtmoIdentity(entry); return id?.source === "pollen" ? id.pollen || null : null; }

	kind(entry) { const id = envAtmoIdentity(entry); return id?.source === "pollen" ? id.kind : null; }

	pollenTitle(id) { return id === "gramine" ? "Graminé" : id.charAt(0).toUpperCase() + id.slice(1); }

	buildPeriod(entries, id) {
		const matching = entries.filter(entry => this.isForecast(entry) === (id === "forecast1d"));
		const summaryEntry = matching.find(entry => this.kind(entry) === "global");
		if (!summaryEntry) return null;
		const groups = new Map();
		for (const entry of matching) {
			const pollen = this.pollenIdentity(entry);
			const kind = this.kind(entry);
			if (!pollen || !["level", "concentration"].includes(kind)) continue;
			const group = groups.get(pollen) || {};
			group[kind] = entry;
			groups.set(pollen, group);
		}
		const order = ["ambroisie", "armoise", "aulne", "bouleau", "gramine", "olivier"];
		const items = order.filter(name => groups.has(name)).map(name => {
			const group = groups.get(name);
			const status = group.level ? this.atmoStatus(group.level) : null;
			const concentrationState = this.state(group.concentration);
			const measurementValue = envNumber(concentrationState?.state);
			return {
				id: name,
				title: this.pollenTitle(name),
				icon: concentrationState?.attributes?.icon || status?.icon || "mdi:flower-pollen",
				availability: status?.availability || envAvailability(concentrationState),
				status,
				measurement: Number.isFinite(measurementValue) ? { value: measurementValue, unit: concentrationState?.attributes?.unit_of_measurement || "" } : null,
				active: null,
				schedule: null,
				details: null,
				sourceEntities: [group.level?.entity_id, group.concentration?.entity_id].filter(Boolean)
			};
		});
		return this.period(id, summaryEntry, { id: "pollens", title: envTranslate("sections.pollens", this.language), icon: "mdi:flower-pollen", items });
	}

	build() {
		const entries = this.context.entities.filter(entry => entry.entity_id?.startsWith("sensor.") && this.kind(entry));
		const current = this.buildPeriod(entries, "current");
		const forecast1d = this.buildPeriod(entries, "forecast1d");
		return {
			schemaVersion: 1,
			source: this.sourceMetadata("atmofrance", "pollen"),
			capabilities: { current: Boolean(current), forecast1d: Boolean(forecast1d), details: false },
			periods: { ...(current ? { current } : {}), ...(forecast1d ? { forecast1d } : {}) }
		};
	}
}

// ============================================================================
// KLEENEX POLLEN RADAR ADAPTER
// ============================================================================

const ENVIRONMENTAL_KLEENEX_LEVELS = {
	low: { value: 1, severity: "mild", color: "#008000" },
	moderate: { value: 2, severity: "moderate", color: "#F28C00" },
	high: { value: 3, severity: "high", color: "#FF1A1A" },
	"very-high": { value: 4, severity: "very_high", color: "#C00000" }
};

class KleenexPollenAdapter extends EnvironmentalAdapter {
	category(entry) {
		const key = String(entry?.translation_key || "").toLowerCase();
		return ["trees", "grass", "weeds"].includes(key) ? key : null;
	}

	categoryTitle(id) {
		return ({ trees: this.language === "fr" ? "Arbres" : "Trees", grass: this.language === "fr" ? "Graminées" : "Grass", weeds: this.language === "fr" ? "Herbacées" : "Weeds" })[id] || id;
	}

	status(level) {
		const key = String(level || "").toLowerCase();
		const definition = ENVIRONMENTAL_KLEENEX_LEVELS[key];
		const labels = ENVIRONMENTAL_TRANSLATIONS[this.language]?.kleenexLevels || ENVIRONMENTAL_TRANSLATIONS.fr.kleenexLevels;
		return definition ? { availability: "available", value: definition.value, label: labels[definition.value], severity: definition.severity, sourceColor: definition.color, color: definition.color }
			: { availability: "unavailable", value: null, label: labels[0], severity: "unavailable", sourceColor: "#ddd", color: "#ddd" };
	}

	icon(id) {
		return ({ trees: "mdi:tree-outline", grass: "mdi:grass", weeds: "mdi:flower-pollen" })[id] || "mdi:flower-pollen";
	}

	detailGroups(details) {
		return [...(details || [])]
			.sort((left, right) => {
				const leftValue = envNumber(left?.value) ?? 0;
				const rightValue = envNumber(right?.value) ?? 0;
				return rightValue - leftValue || String(left?.name || "").localeCompare(String(right?.name || ""), this.language, { sensitivity: "base" });
			})
			.map(item => {
				const status = this.status(item?.level);
				return {
					type: "text",
					label: item?.name || envTranslate("labels.details", this.language),
					value: item?.value ?? 0,
					unit: "ppm",
					statusLabel: status.label,
					severity: status.severity,
					sourceColor: status.sourceColor,
					color: status.color,
					layout: "kleenex"
				};
			});
	}

	item(entry, id, forecast = null) {
		const state = this.state(entry);
		const data = forecast || { value: envNumber(state?.state), level: state?.attributes?.level, details: state?.attributes?.details };
		const status = this.status(data?.level);
		const value = envNumber(data?.value);
		return {
			id,
			title: this.categoryTitle(id),
			icon: this.icon(id),
			availability: status.availability,
			status,
			measurement: Number.isFinite(value) ? { value, unit: state?.attributes?.unit_of_measurement || "ppm" } : null,
			active: null,
			schedule: null,
			details: { title: this.categoryTitle(id), subtitle: envTranslate("labels.details", this.language), icon: this.icon(id), color: status.color, groups: this.detailGroups(data?.details) },
			sourceEntities: [entry.entity_id]
		};
	}

	period(id, categories, forecastIndex = null) {
		const items = categories.map(({ entry, id: categoryId }) => this.item(entry, categoryId, forecastIndex === null ? null : this.state(entry)?.attributes?.forecast?.[forecastIndex])).filter(Boolean);
		if (!items.length) return null;
		const maximum = items.reduce((best, item) => (item.status?.value || 0) > (best.status?.value || 0) ? item : best, items[0]);
		const summary = { ...maximum.status, icon: "mdi:flower-pollen" };
		const forecastDate = forecastIndex === null ? null : this.state(categories[0]?.entry)?.attributes?.forecast?.[forecastIndex]?.date;
		return {
			id,
			label: id === "current" ? envTranslate("common.today", this.language) : envTranslate("common.tomorrow", this.language),
			available: summary.availability === "available",
			summary,
			sections: [{ id: "pollen_radar", title: envTranslate("sections.pollenRadar", this.language), icon: "mdi:flower-pollen", items }],
			updatedAt: forecastDate ? envDate(forecastDate) : this.updatedAt(categories.map(item => this.state(item.entry)))
		};
	}

	build() {
		const categories = this.context.entities.map(entry => ({ entry, id: this.category(entry) })).filter(item => item.id);
		const current = this.period("current", categories);
		const forecast1d = categories.some(item => this.state(item.entry)?.attributes?.forecast?.[0]) ? this.period("forecast1d", categories, 0) : null;
		const device = this.context.device;
		const source = {
			integration: "kleenex_pollenradar",
			type: "pollen_radar",
			configEntryId: this.context.configEntryId,
			deviceId: device?.id || null,
			name: "Kleenex Pollen Radar",
			location: this.context.entry?.title || null,
			provider: device?.manufacturer || "Kleenex / Scottex"
		};
		return { schemaVersion: 1, source, capabilities: { current: Boolean(current), forecast1d: Boolean(forecast1d), details: true }, periods: { ...(current ? { current } : {}), ...(forecast1d ? { forecast1d } : {}) } };
	}
}

// ============================================================================
// VIGIEAU ADAPTER
// ============================================================================

class VigieauAdapter extends EnvironmentalAdapter {
	levelIdentity(entry) {
		const key = envNormalize(entry?.translation_key).replace(/[\s-]+/g, "_");
		const uniqueId = String(entry?.unique_id || "").toLowerCase();
		if (["alert_level_numeric", "numeric_alert_level", "niveau_alerte_numerique"].includes(key) || /(?:_|-)numeric$/.test(uniqueId)) return "numeric";
		if (["alert_level", "niveau_alerte", "alert_level_text"].includes(key) || /(?:_|-)alert_level$/.test(uniqueId)) return "text";
		return null;
	}
	isNumericLevel(entry) { return this.levelIdentity(entry) === "numeric"; }
	isTextLevel(entry) { return this.levelIdentity(entry) === "text"; }
	isRestriction(entry) { return entry.entity_id?.startsWith("sensor.") && !this.isTextLevel(entry) && !this.isNumericLevel(entry) && ("currently_restricted" in (this.state(entry)?.attributes || {})); }

	friendlyTitle(state, entry) {
		const name = String(state?.attributes?.friendly_name || entry?.original_name || state?.entity_id || "").trim();
		const original = String(entry?.original_name || "").trim();
		// Keep a user-defined name, but strip the integration prefix from default labels.
		const defaultName = !original || name === original || name.includes(original);
		if (!defaultName) return name;
		return name.replace(/^.*?\bRestrictions?\s*-\s*/i, "").replace(/\s+à\s+[^,]+$/i, "").trim() || name;
	}

	usageGroups(state) {
		return Object.entries(state?.attributes || {}).filter(([key]) => key.startsWith("usage:")).map(([key, value]) => ({ type: "text", label: key.slice(6).trim(), value: String(value) }));
	}

	color(state) {
		return state?.attributes?.["Couleur"] || state?.attributes?.couleur || state?.attributes?.color || null;
	}

	severityForRestriction(state) {
		const restriction = String(state?.attributes?.restriction || state?.state || "").trim();
		if (restriction === "Aucune restriction") return "low";
		if (restriction === "Interdiction sur plage horaire") return "high";
		if (restriction === "Interdiction" || restriction === "Interdiction sauf exception") return "very_high";
		return "extreme";
	}

	statusPalette() {
		return this.hass?.themes?.darkMode ? {
			red: "#FF6B6B",
			orange: "#FFB74D",
			green: "#8BC34A",
			purple: "#CE93D8"
		} : {
			red: "#C62828",
			orange: "#B86E00",
			green: "#558B2F",
			purple: "#8E24AA"
		};
	}

	restrictionColor(state) {
		const restriction = String(state?.attributes?.restriction || state?.state || "").trim();
		const palette = this.statusPalette();
		if (restriction === "Interdiction") return palette.red;
		if (restriction === "Interdiction sur plage horaire") return palette.orange;
		if (restriction === "Interdiction sauf exception") return palette.red;
		if (restriction === "Aucune restriction") return palette.green;
		return palette.purple;
	}

	scheduleColor(state) {
		const palette = this.statusPalette();
		return state?.attributes?.currently_restricted === true ? palette.red : palette.green;
	}

	restrictionPriority(state) {
		const restriction = String(state?.attributes?.restriction || state?.state || "").trim();
		if (restriction === "Interdiction" || restriction === "Interdiction sauf exception") return 1;
		if (restriction === "Interdiction sur plage horaire") return 2;
		if (restriction === "Aucune restriction") return 4;
		return 3;
	}

	tileStatus(state) {
		const restriction = String(state?.attributes?.restriction || state?.state || "").trim();
		if (!restriction) return envTranslate("common.notAvailable", this.language);
		if (restriction.length > 80 || /[\n\r]/.test(restriction)) return state?.attributes?.currently_restricted ? envTranslate("labels.active", this.language) : envTranslate("labels.inactive", this.language);
		return restriction;
	}

	build() {
		const textLevel = this.context.entities.find(entry => this.isTextLevel(entry));
		const numericLevel = this.context.entities.find(entry => this.isNumericLevel(entry));
		const levelState = this.state(textLevel);
		const numericState = this.state(numericLevel);
		const restrictions = this.context.entities.filter(entry => this.isRestriction(entry));
		const items = restrictions.map(entry => {
			const state = this.state(entry);
			const active = state?.attributes?.currently_restricted === true;
			const schedule = state?.attributes?.next_restriction_start || state?.attributes?.next_restriction_end ? {
				nextStart: envDate(state.attributes.next_restriction_start),
				nextEnd: envDate(state.attributes.next_restriction_end),
				color: this.scheduleColor(state)
			} : null;
			const details = {
				title: this.friendlyTitle(state, entry),
				icon: state?.attributes?.icon || entry.original_icon || "mdi:water-alert",
				color: this.restrictionColor(state),
				groups: [
					...this.usageGroups(state),
					{ type: "status", label: envTranslate("labels.restriction", this.language), value: state?.attributes?.restriction || state?.state || "" },
					{ type: "boolean", label: envTranslate("labels.active", this.language), value: active },
					...(schedule?.nextEnd ? [{ type: "date", label: envTranslate("labels.nextRestrictionEnd", this.language), value: schedule.nextEnd }] : []),
					...(schedule?.nextStart ? [{ type: "date", label: envTranslate("labels.nextRestrictionStart", this.language), value: schedule.nextStart }] : [])
				]
			};
			return {
				id: entry.unique_id || entry.entity_id,
				title: this.friendlyTitle(state, entry),
				icon: state?.attributes?.icon || entry.original_icon || "mdi:water-alert",
				availability: envAvailability(state),
				priority: this.restrictionPriority(state),
				status: { value: null, label: this.tileStatus(state), severity: this.severityForRestriction(state), sourceColor: this.restrictionColor(state), color: this.restrictionColor(state) },
				measurement: null,
				active,
				schedule,
				details,
				sourceEntities: [entry.entity_id]
			};
		}).sort((left, right) => left.priority - right.priority || left.title.localeCompare(right.title));
		const summaryLabel = levelState?.state || envTranslate("common.notAvailable", this.language);
		const summaryState = numericState || levelState;
		const currentRestrictions = items.filter(item => item.active).map(item => ({
			title: item.title,
			severity: item.status?.severity || "very_high",
			sourceColor: item.status?.sourceColor || item.status?.color,
			color: item.status?.color || "var(--primary-color)",
			start: item.schedule?.nextStart || null,
			end: item.schedule?.nextEnd || null
		}));
		const summaryValue = envNumber(numericState?.state);
		const summarySeverities = ["low", "mild", "moderate", "high", "very_high", "extreme"];
		const summarySourceColor = this.color(summaryState) || this.color(levelState);
		const summary = {
			availability: envAvailability(summaryState, summaryLabel),
			value: summaryValue,
			label: summaryLabel,
			severity: Number.isFinite(summaryValue) ? summarySeverities[Math.max(0, Math.min(5, summaryValue))] : "unavailable",
			sourceColor: summarySourceColor,
			color: summarySourceColor,
			icon: summaryState?.attributes?.icon || levelState?.attributes?.icon || "mdi:water-alert",
			details: currentRestrictions.length ? {
				title: envTranslate("labels.currentWaterRestrictions", this.language),
				badge: Number.isFinite(summaryValue) ? `${envTranslate("labels.level", this.language)} ${summaryValue}` : null,
				icon: summaryState?.attributes?.icon || levelState?.attributes?.icon || "mdi:water-alert",
				color: this.color(summaryState) || this.color(levelState),
				groups: [{ type: "restriction_list", label: envTranslate("labels.restrictionsInProgress", this.language), value: currentRestrictions }]
			} : null
		};
		const current = {
			id: "current",
			label: envTranslate("common.today", this.language),
			available: summary.availability === "available",
			summary,
			sections: [{ id: "restrictions", title: envTranslate("sections.restrictions", this.language), icon: "mdi:water-alert", items }],
			updatedAt: levelState?.last_updated || null
		};
		return {
			schemaVersion: 1,
			source: this.sourceMetadata("vigieau", "water_restrictions"),
			capabilities: { current: true, forecast1d: false, details: items.some(item => item.details?.groups?.length) },
			periods: { current }
		};
	}
}

// ============================================================================
// INTEGRATION REGISTRY AND MODEL CONTRACT
// ============================================================================

const ENVIRONMENTAL_SEVERITIES = new Set(["unavailable", "low", "mild", "moderate", "high", "very_high", "extreme"]);
const ENVIRONMENTAL_EMPTY_CAPABILITIES = Object.freeze({ current: false, forecast1d: false, details: false, measurements: false, schedules: false, inactiveItems: false });

function envAtmoCapabilities(discovery, entities) {
	const ids = entities.map(envAtmoIdentity).filter(Boolean);
	const pollution = ids.some(id => id.source === "pollution" && id.role === "global" && !id.forecast);
	const pollen = ids.some(id => id.source === "pollen" && id.kind === "global" && !id.forecast);
	return { current: pollution || pollen, pollution, pollen, forecast1d: ids.some(id => id.forecast && ((id.source === "pollution" && pollution) || (id.source === "pollen" && pollen))), details: false, measurements: pollen, schedules: false, inactiveItems: false };
}
function envKleenexCapabilities(discovery, entities) {
	const categoryKeys = new Set(["trees", "grass", "weeds"]);
	const categories = entities.filter(item => categoryKeys.has(String(item.translation_key || "").toLowerCase()));
	const states = categories.map(item => discovery.hass?.states?.[item.entity_id]).filter(Boolean);
	return {
		current: categories.length > 0,
		pollen_radar: categories.length > 0,
		forecast1d: states.some(state => Array.isArray(state.attributes?.forecast) && state.attributes.forecast.length > 0),
		details: states.some(state => Array.isArray(state.attributes?.details)),
		measurements: true,
		schedules: false,
		inactiveItems: false
	};
}

function envVigieauCapabilities(discovery, entities) {
	const current = entities.some(item => item.entity_id?.startsWith("sensor."));
	return { current, water_restrictions: current, forecast1d: false, details: true, measurements: false, schedules: true, inactiveItems: true };
}

const ENVIRONMENTAL_INTEGRATIONS = Object.freeze({
	atmofrance: Object.freeze({
		name: "Atmo France",
		colorCapabilities: Object.freeze({ native: true }),
		detectCapabilities: envAtmoCapabilities,
		sources: Object.freeze({
			pollution: Object.freeze({ adapter: AtmoAirQualityAdapter }),
			pollen: Object.freeze({ adapter: AtmoPollenAdapter })
		})
	}),
	vigieau: Object.freeze({
		name: "VigiEau",
		colorCapabilities: Object.freeze({ native: false }),
		detectCapabilities: envVigieauCapabilities,
		sources: Object.freeze({ water_restrictions: Object.freeze({ adapter: VigieauAdapter }) })
	}),
	kleenex_pollenradar: Object.freeze({
		name: "Kleenex",
		colorCapabilities: Object.freeze({ native: true }),
		detectCapabilities: envKleenexCapabilities,
		sources: Object.freeze({ pollen_radar: Object.freeze({ adapter: KleenexPollenAdapter }) })
	})
});

function envNativeColorsAvailable(discovery, configEntryId) {
	const entry = discovery?.compatibleEntries().find(item => item.entry_id === configEntryId);
	return ENVIRONMENTAL_INTEGRATIONS[String(entry?.domain || "").toLowerCase()]?.colorCapabilities?.native === true;
}

function validateEnvironmentalModel(model) {
	const errors = [];
	if (!model || typeof model !== "object") return { valid: false, errors: ["model is missing"] };
	if (model.schemaVersion !== 1) errors.push("schemaVersion must be 1");
	if (!model.source?.integration) errors.push("source.integration is required");
	if (!model.source?.type) errors.push("source.type is required");
	if (!model.periods?.current) errors.push("periods.current is required");
	for (const [periodId, period] of Object.entries(model.periods || {})) {
		if (!period?.summary) errors.push(`${periodId}.summary is required`);
		else if (!ENVIRONMENTAL_SEVERITIES.has(period.summary.severity)) errors.push(`${periodId}.summary.severity is invalid`);
		if (!Array.isArray(period?.sections)) errors.push(`${periodId}.sections must be an array`);
		for (const section of period?.sections || []) {
			if (!Array.isArray(section.items)) errors.push(`${periodId}.${section.id}.items must be an array`);
			for (const item of section.items || []) {
				if (!item.id || !item.title) errors.push(`${periodId}.${section.id} contains an item without id/title`);
				if (item.status && !ENVIRONMENTAL_SEVERITIES.has(item.status.severity)) errors.push(`${periodId}.${section.id}.${item.id}.status.severity is invalid`);
				if (!Array.isArray(item.sourceEntities)) errors.push(`${periodId}.${section.id}.${item.id}.sourceEntities must be an array`);
			}
		}
	}
	return { valid: errors.length === 0, errors };
}

function environmentalBuildModel(discovery, config, language, hass) {
	if (!config?.config_entry || !config?.source) return null;
	const context = { ...discovery.context(config.config_entry, config.source), hass };
	const domain = String(context.entry?.domain || context.entities?.[0]?.platform || "").toLowerCase();
	const definition = ENVIRONMENTAL_INTEGRATIONS[domain]?.sources?.[config.source];
	if (!definition?.adapter) return null;
	const model = new definition.adapter(context, language).build();
	model.capabilities = { ...ENVIRONMENTAL_EMPTY_CAPABILITIES, ...discovery.capabilities(config.config_entry), ...model.capabilities };
	const validation = validateEnvironmentalModel(model);
	if (!validation.valid) {
		console.error(`[environmental-card] Invalid model for ${domain}/${config.source}`, validation.errors, model);
		return null;
	}
	return model;
}

// ============================================================================
// DETAILS DIALOG
// ============================================================================

class EnvironmentalCardDetailsDialog extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._params = null;
		this._closing = false;
		this._closeTimer = null;
		this._openFrame = null;
		this._onKeyDown = event => {
			if (event.key === "Escape") this.closeDialog();
		};
	}

	showDialog(params) {
		if (this._closeTimer !== null) {
			window.clearTimeout(this._closeTimer);
			this._closeTimer = null;
		}
		this._params = params || {};
		this._closing = false;
		this.hidden = false;
		this.style.pointerEvents = "auto";
		this._render();
		document.addEventListener("keydown", this._onKeyDown);
		if (this._openFrame !== null) cancelAnimationFrame(this._openFrame);
		this._openFrame = requestAnimationFrame(() => {
			this._openFrame = null;
			if (!this._closing && !this.hidden) this.shadowRoot.querySelector(".backdrop")?.classList.add("open");
		});
	}

	closeDialog() {
		if (this._closing) return;
		this._closing = true;
		if (this._openFrame !== null) {
			cancelAnimationFrame(this._openFrame);
			this._openFrame = null;
		}
		document.removeEventListener("keydown", this._onKeyDown);
		const backdrop = this.shadowRoot.querySelector(".backdrop");
		backdrop?.classList.remove("open");
		this.style.pointerEvents = "none";
		this._closeTimer = window.setTimeout(() => {
			this._closeTimer = null;
			this.hidden = true;
			this.shadowRoot.innerHTML = "";
			this._closing = false;
		}, 220);
	}

	disconnectedCallback() {
		if (this._openFrame !== null) {
			cancelAnimationFrame(this._openFrame);
			this._openFrame = null;
		}
		document.removeEventListener("keydown", this._onKeyDown);
		if (this._closeTimer !== null) {
			window.clearTimeout(this._closeTimer);
			this._closeTimer = null;
		}
	}

	_render() {
		const details = this._params?.details;
		if (!details) return;

		const language = this._params?.language || "fr";
		const closeLabel = envTranslate("labels.close", language);
		const subtitle = details.subtitle || (details.groups?.[0]?.type === "restriction_list" ? envTranslate("labels.restrictionsInProgress", language) : envTranslate("labels.restrictionDetails", language));
		const formatBoolean = value => value ? envTranslate("common.yes", language) : envTranslate("common.no", language);
		const formatRestrictionHours = item => {
			if (!item?.start || !item?.end) return "";
			const start = new Date(item.start);
			const end = new Date(item.end);
			if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) return "";
			const options = envDateTimeOptions(this._params?.hass);
			delete options.year;
			delete options.month;
			delete options.day;
			const locale = this._params?.hass?.locale?.time_format === "system" ? undefined : language;
			const formatter = new Intl.DateTimeFormat(locale, options);
			return `${formatter.format(start)} - ${formatter.format(end)}`;
		};
		const kleenexDetails = details.groups?.length > 0 && details.groups.every(group => group.layout === "kleenex");
		const formatDate = value => {
			const date = new Date(value);
			if (Number.isNaN(date.getTime())) return String(value || "");
			return envFormatDateTime(this._params?.hass, language, date, true);
		};

		this.shadowRoot.innerHTML = `<style>
		:host {
			display:contents
		}

		.backdrop {
			position:fixed;
			inset:0;
			z-index: calc(var(--ha-z-index-dialog, 9999) + 1);
			display:flex;
			align-items:center;
			justify-content:center;
			box-sizing:border-box;
			padding:16px;
			background:color-mix(in srgb,#000 48%,transparent);
			backdrop-filter:blur(6px);
			-webkit-backdrop-filter:blur(6px);
			opacity:0;
			transition:opacity .2s ease
		}

		.backdrop.open {
			opacity:1
		}

		.dialog {
			box-sizing:border-box;
			width:100%;
			max-width:720px;
			max-height:calc(100dvh - 32px);
			display:grid;
			grid-template-rows:auto minmax(0,1fr);
			overflow:hidden;
			border:1px solid var(--divider-color);
			border-radius:22px;
			color:var(--primary-text-color);
			background:var(--ha-card-background,var(--card-background-color));
			box-shadow:var(--ha-card-box-shadow,0 20px 60px rgba(0,0,0,.35));
			transform:translateY(12px) scale(.98);
			transition:transform .22s ease
		}

		.backdrop.open .dialog {
			transform:none
		}

		.header {
			display:flex;
			align-items:center;
			gap:10px;
			padding:14px 16px
		}

		.header-icon {
			width:38px;
			height:38px;
			display:grid;
			place-items:center;
			flex:none;
			border-radius:50%;
			color:var(--detail-color,var(--primary-color));
			background:color-mix(in srgb,var(--detail-color,var(--primary-color)) 18%,transparent)
		}

		.header-icon ha-icon {
			--mdc-icon-size:20px
		}

		.heading {
			display:flex;
			flex:1;
			min-width:0;
			flex-direction:column
		}

		.heading-title {
			display:flex;
			align-items:center;
			flex-wrap:wrap;
			gap:6px 9px;
			min-width:0
		}

		.heading-badge {
			display:inline-flex;
			align-items:center;
			flex:none;
			padding:2px 6px;
			border:1px solid color-mix(in srgb,var(--detail-color) 65%,transparent);
			border-radius:999px;
			color:var(--detail-color);
			background:color-mix(in srgb,var(--detail-color) 10%,transparent);
			font-size:10px;
			font-weight:600;
			white-space:nowrap
		}

		.heading strong {
			overflow:hidden;
			color:var(--primary-text-color);
			font-size:16px;
			font-weight:600;
			line-height:1.3;
			text-overflow:ellipsis;
			white-space:nowrap
		}

		.heading small {
			margin-top:1px;
			color:var(--secondary-text-color);
			font-size:12px
		}

		.close {
			width:34px;
			height:34px;
			display:grid;
			place-items:center;
			flex:none;
			margin:0;
			padding:0;
			border:1px solid var(--divider-color);
			border-radius:50%;
			color:var(--primary-text-color);
			background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);
			cursor:pointer
		}

		.close:hover {
			background:color-mix(in srgb,var(--primary-text-color) 12%,transparent)
		}

		.close:focus-visible {
			outline:2px solid var(--primary-color);
			outline-offset:2px
		}

		.close ha-icon {
			--mdc-icon-size:19px
		}

		.content {
			display:grid;
			gap:10px;
			overflow:auto;
			padding:0 16px 16px;
			overscroll-behavior:contain
		}

		.content.kleenex-grid {
			grid-template-columns:repeat(3,minmax(0,1fr))
		}

		.group {
			display:grid;
			grid-template-columns:34px minmax(0,1fr);
			gap:10px;
			padding:11px;
			border:1px solid var(--divider-color);
			border-radius:12px;
			background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)
		}

		.group.kleenex-item {
			grid-template-columns:34px minmax(0,1fr);
			align-items:center;
			gap:9px;
			padding:9px 10px;
			background:color-mix(in srgb,var(--primary-text-color) 3%,transparent)
		}

		.group.kleenex-item .group-icon {
			width:34px;
			height:34px;
			align-self:center;
			border-radius:50%;
			color:var(--group-color);
			background:color-mix(in srgb,var(--group-color) 14%,transparent)
		}

		.group.kleenex-item .copy strong {
			color:var(--primary-text-color);
			font-size:12px;
			font-weight:600;
			text-transform:none;
			letter-spacing:normal
		}

		.group.kleenex-item .copy .kleenex-measurement {
			display: inline;
			color:var(--secondary-text-color);
			font-size:9px;
			font-weight:400
		}

		.group.kleenex-item .copy span {
			margin-top:3px;
			color:var(--group-color);
			font-size:10px;
			font-weight:400;
			line-height:1.25
		}

		.group-icon {
			width:34px;
			height:16px;
			display:grid;
			place-items:center;
			align-self:start;
			margin-top:0;
			color:var(--detail-color,var(--primary-color))
		}

		.group-icon ha-icon {
			--mdc-icon-size:19px
		}

		.copy {
			min-width:0
		}

		.copy strong,.copy span {
			display:block
		}

		.copy strong {
			color:var(--secondary-text-color);
			font-size:12px;
			font-weight:500;
			line-height:1.35;
			text-transform:uppercase;
			letter-spacing:.04em
		}

		.copy span {
			margin-top:4px;
			color:var(--primary-text-color);
			font-size:14px;
			font-weight:600;
			line-height:1.45;
			white-space:pre-wrap
		}

		.restriction-list {
			display:grid;
			overflow:hidden;
			border:1px solid var(--divider-color);
			border-radius:12px;
			background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)
		}

		.restriction-row {
			display:grid;
			grid-template-columns:24px minmax(0,1fr);
			gap:9px;
			align-items:center;
			padding:9px 11px
		}

		.restriction-row .restriction-content {
			display:flex;
			flex-wrap:wrap;
			align-items:center;
			gap:4px 9px;
			min-width:0
		}

		.restriction-row+.restriction-row {
			border-top:1px solid color-mix(in srgb,var(--divider-color) 55%,transparent)
		}

		.restriction-row ha-icon {
			color:var(--restriction-color,var(--detail-color,var(--primary-color)));
			--mdc-icon-size:17px
		}

		.restriction-row .restriction-title {
			flex:0 1 auto;
			max-width:100%;
			min-width:0;
			color:var(--primary-text-color);
			font-size:13px;
			font-weight:600;
			line-height:1.35
		}

		.restriction-row .restriction-hours {
			flex:none;
			margin-left:auto;
			color:var(--secondary-text-color);
			font-size:12px;
			font-weight:400;
			font-variant-numeric:tabular-nums;
			white-space:nowrap;
			text-align:right
		}

		@media(max-width:600px) {
			.backdrop {
				align-items:center;
				padding:12px
			}
			.dialog {
				max-width:none;
				max-height:calc(100dvh - 24px);
				border-radius:22px
			}
			.header {
				padding:12px
			}
			.content {
				padding:0 12px 12px
			}

			.content.kleenex-grid {
				grid-template-columns:repeat(2,minmax(0,1fr))
			}
			.heading strong {
				font-size:15px
			}
			.group {
				padding:10px
			}

		}
		</style><div class="backdrop" role="presentation"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="environmental-dialog-title" style="--detail-color:${envEscape(envSafeColor(details.color))}"><div class="header"><div class="header-icon"><ha-icon icon="${envEscape(envSafeIcon(details.icon, "mdi:water-alert"))}"></ha-icon></div><div class="heading"><div class="heading-title"><strong id="environmental-dialog-title">${envEscape(details.title || envTranslate("labels.details", language))}</strong>${details.badge ? `<span class="heading-badge">${envEscape(details.badge)}</span>` : ""}</div><small>${envEscape(subtitle)}</small></div><button type="button" class="close" aria-label="${envEscape(closeLabel)}" title="${envEscape(closeLabel)}"><ha-icon icon="mdi:close"></ha-icon></button></div><div class="content${kleenexDetails ? " kleenex-grid" : ""}">${(details.groups || []).map(group => { if (group.type === "restriction_list") return `<div class="restriction-list">${(group.value || []).map(item => `<div class="restriction-row" style="--restriction-color:${envEscape(envSafeColor(item?.color, "var(--detail-color,var(--primary-color))"))}"><ha-icon icon="mdi:water-alert"></ha-icon><div class="restriction-content"><span class="restriction-title">${envEscape(item?.title)}</span>${formatRestrictionHours(item) ? `<span class="restriction-hours">${envEscape(formatRestrictionHours(item))}</span>` : ""}</div></div>`).join("")}</div>`; const icon = group.type === "boolean" ? (group.value ? "mdi:alert" : "mdi:check-circle") : group.type === "status" ? "mdi:cancel" : group.type === "date" ? "mdi:clock-outline" : "mdi:water"; const value = group.type === "boolean" ? formatBoolean(group.value) : group.type === "date" ? formatDate(group.value) : group.value; const displayValue = group.layout === "kleenex" ? `${envEscape(group.statusLabel)} <span class="kleenex-measurement">(${envEscape(`${group.value} ${group.unit || "ppm"}`)})</span>` : envEscape(value); return `<div class="group${group.layout === "kleenex" ? " kleenex-item" : ""}"${group.layout === "kleenex" ? ` style="--group-color:${envEscape(envSafeColor(group.color, "var(--detail-color,var(--primary-color))"))}"` : ""}><div class="group-icon"><ha-icon icon="${envEscape(envSafeIcon(group.layout === "kleenex" ? "mdi:flower-pollen" : icon))}"></ha-icon></div><div class="copy"><strong>${envEscape(group.label)}</strong><span>${displayValue}</span></div></div>`; }).join("")}</div></div></div>`;

		const backdrop = this.shadowRoot.querySelector(".backdrop");
		backdrop?.addEventListener("click", event => {
			if (event.target === backdrop) this.closeDialog();
		});

		this.shadowRoot.querySelector(".close")?.addEventListener("click", () => this.closeDialog());
	}
}

// ============================================================================
// TILE LAYOUT STANDARD-CARD DIALOG
// ============================================================================

class EnvironmentalCardStandardDialog extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._onKeyDown = event => {
			if (event.key === "Escape") this.closeDialog();
		};
	}

	showDialog({ config, hass }) {
		this.hidden = false;
		this.shadowRoot.innerHTML = `<style>
		:host {
			display:contents
		}

		.backdrop {
			position:fixed;
			inset:0;
			z-index:var(--ha-z-index-dialog,9999);
			display:flex;
			align-items:center;
			justify-content:center;
			box-sizing:border-box;
			padding:16px;
			background:color-mix(in srgb,#000 48%,transparent);
			backdrop-filter:blur(6px);
			-webkit-backdrop-filter:blur(6px)
		}

		.dialog {
			position:relative;
			box-sizing:border-box;
			width:min(640px,100%);
			max-height:calc(100dvh - 32px);
			overflow:hidden;
			border-radius:var(--ha-card-border-radius,12px)
		}

		.card-host {
			box-sizing:border-box;
			padding-top:44px;
			max-height:calc(100dvh - 32px);
			overflow:auto;
			overscroll-behavior:contain
		}

		.close {
			position:absolute;
			top:2px;
			right:0px;
			z-index:2;
			display:grid;
			place-items:center;
			width:34px;
			height:34px;
			padding:0;
			border:1px solid var(--divider-color);
			border-radius:50%;
			color:var(--primary-text-color);
			background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);
			cursor:pointer
		}

		.close:hover {
			background:color-mix(in srgb,var(--primary-text-color) 12%,transparent)
		}

		.close:focus-visible {
			outline:2px solid var(--primary-color);
			outline-offset:2px
		}

		.close ha-icon {
			--mdc-icon-size:19px
		}

		@media(max-width:600px) {
			.backdrop {
				align-items:center;
				padding-top:max(20px,env(safe-area-inset-top));
				padding-right:12px;
				padding-bottom:max(12px,env(safe-area-inset-bottom));
				padding-left:12px
			}

			.dialog,.card-host {
				max-height:calc(100dvh - max(20px,env(safe-area-inset-top)) - max(12px,env(safe-area-inset-bottom)))
			}
		}
		</style><div class="backdrop"><div class="dialog" role="dialog" aria-modal="true"><button type="button" class="close" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button><div class="card-host"></div></div></div>`;
		const card = document.createElement(ENVIRONMENTAL_CARD_TAG);
		card.setConfig({ ...config, layout: "standard" });
		card.hass = hass;
		this.shadowRoot.querySelector(".card-host")?.appendChild(card);
		const backdrop = this.shadowRoot.querySelector(".backdrop");
		backdrop?.addEventListener("click", event => {
			if (event.target === backdrop) this.closeDialog();
		});
		this.shadowRoot.querySelector(".close")?.addEventListener("click", () => this.closeDialog());
		document.addEventListener("keydown", this._onKeyDown);
	}

	closeDialog() {
		document.removeEventListener("keydown", this._onKeyDown);
		this.hidden = true;
		this.shadowRoot.innerHTML = "";
	}

	disconnectedCallback() {
		document.removeEventListener("keydown", this._onKeyDown);
	}
}

// ============================================================================
// MAIN CARD COMPONENT
// ============================================================================

class EnvironmentalCard extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._config = null;
		this._hass = null;
		this._discovery = null;
		this._loading = false;
		this._loadingFor = null;
		this._loadedFor = null;
		this._model = null;
		this._trackedEntityIds = [];
		this._stateSignature = "";
		this._localeSignature = "";
		this._connectionRetry = null;
		this._disposed = false;
		this._lifecycleVersion = 0;
		this._dialogTarget = null;
	}

	connectedCallback() {
		this._disposed = false;
		if (this._hass && this._loadedFor !== this._hass.connection) this._scheduleDiscoveryLoad();
	}

	disconnectedCallback() {
		this._disposed = true;
		this._lifecycleVersion++;
		if (this._connectionRetry !== null) {
			window.clearTimeout(this._connectionRetry);
			this._connectionRetry = null;
		}
		this._loading = false;
		this._loadingFor = null;
		const dialog = document.querySelector(ENVIRONMENTAL_CARD_DIALOG_TAG);
		if (dialog?._environmentalOwner === this) dialog.closeDialog();
	}

	static getConfigElement() { return document.createElement(ENVIRONMENTAL_CARD_EDITOR_TAG); }

	static getStubConfig() { return { ...ENVIRONMENTAL_DEFAULT_CONFIG }; }

	setConfig(config) {
		if (!config) throw new Error("Invalid configuration");
		const migratedConfig = { ...config, ...(config.source === "air_quality" ? { source: "pollution" } : {}) };
		this._config = { ...ENVIRONMENTAL_DEFAULT_CONFIG, ...migratedConfig };
		this._stateSignature = "";
		this._localeSignature = "";
		if (this._discovery) this._rebuild();
	}

	set hass(hass) {
		const previousConnection = this._hass?.connection;
		const connectionChanged = previousConnection !== hass?.connection;
		this._hass = hass;
		this.classList.toggle("dark-mode", Boolean(hass?.themes?.darkMode));

		if (connectionChanged) {
			this._loadedFor = null;
			this._stateSignature = "";
			this._localeSignature = "";
			this._scheduleDiscoveryLoad();
			return;
		}

		if (!this._discovery) {
			this._scheduleDiscoveryLoad();
			return;
		}

		const signature = this._buildStateSignature();
		const localeSignature = this._buildLocaleSignature();
		if (signature !== this._stateSignature || localeSignature !== this._localeSignature) this._rebuild();
	}

	getCardSize() { return this._config?.layout === "tile" ? 1 : 5; }

	getGridOptions() {
		if (this._config?.layout === "tile") {
			return {
				rows: 1,
				columns: 6,
				min_rows: 1,
				min_columns: 1
			};
		}

		return {
			columns: 12,
			min_columns: 1
		};
	}

	_language() { return envLanguage(this._hass, this._config?.language || "auto"); }

	_t(path) { return envTranslate(path, this._language()); }

	_scheduleDiscoveryLoad() {
		if (this._disposed) return;
		if (!this._hass?.callWS || (this._loading && this._loadingFor === this._hass.connection)) return;
		this._loadDiscovery();
	}

	_scheduleDiscoveryRetry(connection) {
		if (this._disposed || this._connectionRetry !== null) return;
		this._connectionRetry = window.setTimeout(() => {
			this._connectionRetry = null;
			if (!this._disposed && this._hass?.connection === connection && !this._loadedFor) this._loadDiscovery();
		}, 1000);
	}

	async _loadDiscovery() {
		if (this._disposed) return;
		if (!this._hass?.callWS || (this._loading && this._loadingFor === this._hass.connection) || this._loadedFor === this._hass.connection) return;

		const connection = this._hass.connection;
		const lifecycleVersion = this._lifecycleVersion;
		this._loading = true;
		this._loadingFor = connection;

		try {
			const discovery = await envLoadDiscovery(this._hass);
			if (this._disposed || lifecycleVersion !== this._lifecycleVersion || this._hass?.connection !== connection) return;
			this._discovery = discovery;
			this._loadedFor = connection;
			this._rebuild();
		} catch (error) {
			if (this._disposed || lifecycleVersion !== this._lifecycleVersion) return;
			console.error("[environmental-card] Unable to load Home Assistant registries", error);
			if (this._hass?.connection === connection) this._scheduleDiscoveryRetry(connection);
		} finally {
			if (lifecycleVersion === this._lifecycleVersion && this._loadingFor === connection) {
				this._loading = false;
				this._loadingFor = null;
			}
		}
	}

	_collectTrackedEntityIds() {
		if (!this._model) return [];

		const ids = new Set();
		for (const period of Object.values(this._model.periods || {})) {
			for (const section of period?.sections || []) {
				for (const item of section.items || []) {
					for (const entityId of item.sourceEntities || []) ids.add(entityId);
				}
			}
		}

		const context = this._discovery?.context(this._config?.config_entry, this._config?.source);
		for (const entity of context?.entities || []) ids.add(entity.entity_id);
		return [...ids].sort();
	}

	_buildStateSignature() {
		if (!this._hass || !this._trackedEntityIds.length) return "";
		return this._trackedEntityIds.map(entityId => {
			const state = this._hass.states?.[entityId];
			return `${entityId}:${state?.state ?? "missing"}:${state?.last_updated ?? ""}`;
		}).join("|");
	}

	_buildLocaleSignature() {
		return JSON.stringify({
			language: this._language(),
			darkMode: Boolean(this._hass?.themes?.darkMode),
			timeFormat: this._hass?.locale?.time_format,
			dateFormat: this._hass?.locale?.date_format,
			timeZone: this._hass?.config?.time_zone
		});
	}

	_rebuild() {
		if (!this._config || !this._hass || !this._discovery) return;
		const colorConfig = { ...this._config, native_colors: envNativeColorsAvailable(this._discovery, this._config.config_entry) };
		this._model = envApplyColorScheme(environmentalBuildModel(this._discovery, this._config, this._language(), this._hass), colorConfig, this._hass);
		this._trackedEntityIds = this._collectTrackedEntityIds();
		this._stateSignature = this._buildStateSignature();
		this._localeSignature = this._buildLocaleSignature();
		this._render();
		this._refreshDetailsDialog();
	}

	_formatDateTime(value) {
		if (!value) return "";
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return "";
		const options = envDateTimeOptions(this._hass, false);
		delete options.year;
		delete options.month;
		delete options.day;
		options.weekday = "short";
		return new Intl.DateTimeFormat(this._hass?.locale?.time_format === "system" ? undefined : this._language(), options).format(date);
	}

	_formatMeasurement(measurement) {
		if (!measurement || !Number.isFinite(measurement.value)) return "";
		return `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 2 }).format(measurement.value)}${measurement.unit ? ` ${measurement.unit}` : ""}`;
	}

	_scheduleText(item) {
		if (!this._config.show_schedule || !item.schedule) return "";
		if (item.active && item.schedule.nextEnd) return `${this._t("labels.nextEnd")} ${this._formatDateTime(item.schedule.nextEnd)}`;
		if (!item.active && item.schedule.nextStart) return `${this._t("labels.nextStart")} ${this._formatDateTime(item.schedule.nextStart)}`;
		return "";
	}

	_periods() {
		if (!this._model) return [];
		return [this._model.periods.current, this._config.show_forecast !== false ? this._model.periods.forecast1d : null].filter(Boolean);
	}

	_summaryMaximum() {
		if (this._model?.source?.type === "water_restrictions") return 5;
		if (this._model?.source?.type === "pollen_radar") return 4;
		return 6;
	}

	_alertLevelTooltip(value, maximum) {
		return this._t("labels.alertLevelOf")
			.replace("{level}", String(value))
			.replace("{maximum}", String(maximum));
	}

	_summaryIcon(summary) {
		const type = this._model?.source?.type;
		if (type === "pollution") return "mdi:grain";
		if (type === "pollen" || type === "pollen_radar") return "mdi:flower-pollen";
		return summary?.icon || "mdi:gauge";
	}

	_sourceSubtitle() {
		const source = this._model?.source;
		if (!source) return "";

		const sourceName = source.integration === "vigieau"
			? String(source.name || "").trim().replace(/^vigieau/i, "VigiEau")
			: String(source.name || "").trim();
		const city = String(source.location || "").trim();
		const integrationName = city && envNormalize(sourceName).endsWith(envNormalize(city))
			? sourceName.slice(0, sourceName.length - city.length).replace(/[\s.·–—-]+$/, "").trim()
			: sourceName;
		return [integrationName || sourceName, city].filter(Boolean).join(" · ");
	}

	_summarySubtitle() {
		return this._config.show_summary_subtitle === false ? "" : this._sourceSubtitle();
	}

	_summaryHeading() {
		const type = this._model?.source?.type;
		return this._t(type === "pollution" ? "labels.globalPollution"
			: type === "water_restrictions" ? "labels.globalWater" : "labels.globalPollen");
	}

	_renderAtmoSummary(periods) {
		const today = periods[0]?.summary;
		if (!today) return "";

		const tomorrow = periods.find(period => period.id === "forecast1d")?.summary;
		const maximum = this._summaryMaximum();
		const numeric = summary => Number.isFinite(summary?.value) && summary.value >= 1 && summary.value <= maximum;
		const percent = summary => `${Math.max(0, Math.min(100, summary.value / maximum * 100))}%`;
		const color = today.color || "var(--primary-color)";
		const heading = this._summaryHeading();
		const subtitle = this._summarySubtitle();
		const alertTooltip = numeric(today) ? this._alertLevelTooltip(today.value, maximum) : "";
		const showForecast = numeric(today) && numeric(tomorrow) && today.value !== tomorrow.value;
		const forecastColor = tomorrow?.color || "var(--secondary-text-color)";
		const forecastTooltip = showForecast
			? `${this._t("common.tomorrow")}: ${tomorrow.label} (${tomorrow.value}/${maximum})`
			: "";
		const arrow = showForecast
			? `<span class="forecast-arrow" style="left:clamp(5px,${percent(tomorrow)},calc(100% - 5px));--forecast-color:${envEscape(envSafeColor(forecastColor))}" title="${envEscape(forecastTooltip)}" role="img" aria-label="${envEscape(forecastTooltip)}"></span>`
			: "";
		const track = numeric(today)
			? `<div class="atmo-progress-wrap"><div class="summary-progress atmo-progress" title="${envEscape(alertTooltip)}" role="progressbar" aria-label="${envEscape(this._t("common.today"))}: ${envEscape(today.label)}" aria-valuemin="1" aria-valuemax="${maximum}" aria-valuenow="${today.value}"><i style="width:${percent(today)}"></i></div>${arrow}</div>`
			: "";

		return `<div class="summary-row"><div class="summary-panel atmo-summary" style="--status-color:${envEscape(envSafeColor(color))}"><div class="summary-heading"><span class="summary-icon"><ha-icon icon="${envEscape(envSafeIcon(this._summaryIcon(today)))}"></ha-icon></span><span class="summary-copy"><strong>${envEscape(heading)}</strong>${subtitle ? `<small>${envEscape(subtitle)}</small>` : ""}</span><span class="summary-badge" title="${envEscape(alertTooltip)}">${envEscape(today.label)}</span></div>${track}</div></div>`;
	}

	_renderSummary(periods) {
		if (this._config.show_summary === false) return "";
		if (this._model.source.type !== "water_restrictions") return this._renderAtmoSummary(periods);

		const maximum = this._summaryMaximum();
		return `<div class="summary-row">${periods.map(period => {
			const summary = period.summary;
			const color = summary.color || "var(--primary-color)";
			const value = Number.isFinite(summary.value) ? summary.value : null;
			const specialAtmo = this._model.source.type !== "water_restrictions" && value === null;
			const progress = value === null ? 0 : Math.max(0, Math.min(100, value / maximum * 100));
			const level = value === null ? summary.label : `${summary.label} ${this._t("labels.level")} ${value}`;
			const vigieauTitle = this._summaryHeading();
			const subtitle = this._summarySubtitle();
			const vigieauBadge = value === null ? summary.label : `${this._t("labels.level")} ${value}`;
			const alertTooltip = value === null ? "" : this._alertLevelTooltip(value, maximum);
			const details = summary.details ? ` data-summary-period="${envEscape(period.id)}"` : "";
			return `<div class="summary-panel atmo-summary${summary.details ? " clickable" : ""}" style="--status-color:${envEscape(envSafeColor(color))};--summary-progress:${progress}%"${details}><div class="summary-heading"><span class="summary-icon"><ha-icon icon="${envEscape(envSafeIcon(this._summaryIcon(summary)))}"></ha-icon></span><span class="summary-copy"><strong>${envEscape(vigieauTitle)}</strong>${subtitle ? `<small>${envEscape(subtitle)}</small>` : ""}</span><span class="summary-badge" title="${envEscape(alertTooltip)}">${envEscape(vigieauBadge)}</span></div>${specialAtmo ? "" : `<div class="atmo-progress-wrap"><div class="summary-progress atmo-progress" title="${envEscape(alertTooltip)}" role="progressbar" aria-label="${envEscape(level)}" aria-valuemin="0" aria-valuemax="${maximum}" aria-valuenow="${value ?? 0}"><i></i></div></div>`}</div>`;
		}).join("")}</div>`;
	}

	_renderItem(item, period) {
		if (this._model.source.type === "water_restrictions" && this._config.show_inactive === false && item.active === false) return "";

		const status = item.status?.label || this._t(`common.${item.availability}`);
		const measurement = ["pollen", "pollen_radar"].includes(this._model.source.type) && this._config.show_measurements !== false ? this._formatMeasurement(item.measurement) : "";
		const statusLine = measurement ? `${envEscape(status)} <span class="measurement-inline">(${envEscape(measurement)})</span>` : envEscape(status);
		const schedule = this._scheduleText(item);
		const scheduleColor = item.schedule?.color || "var(--secondary-text-color)";
		const details = item.details ? ` data-details-period="${envEscape(period.id)}" data-details-item="${envEscape(item.id)}"` : "";
		const fallbackColor = this._model.source.type === "water_restrictions" && item.active === false ? "var(--secondary-text-color)" : "var(--primary-color)";
		const color = item.status?.color || fallbackColor;

		return `<button type="button" class="item ${item.details ? "clickable" : ""} ${item.active === false ? "inactive" : ""}" style="--item-color:${envEscape(envSafeColor(color))}"${details}><span class="item-icon"><ha-icon icon="${envEscape(envSafeIcon(item.icon))}"></ha-icon></span><span class="item-copy"><strong>${envEscape(item.title)}</strong><small>${statusLine}</small>${schedule ? `<em style="--schedule-color:${envEscape(envSafeColor(scheduleColor))}">${envEscape(schedule)}</em>` : ""}</span></button>`;
	}

	_renderSections(periods) {
		const primary = periods[0];
		if (!primary) return "";
		return primary.sections.map(section => {
			if (periods.length === 1) {
				const integration = this._model.source.integration;
				const gridClass = integration === "vigieau" ? "items-vigieau" : "items-atmo-kleenex";
				return `<section><div class="items ${gridClass}">${section.items.map(item => this._renderItem(item, primary)).join("")}</div></section>`;
			}
			const forecast = periods.find(period => period.id === "forecast1d");
			const forecastSection = forecast?.sections.find(candidate => candidate.id === section.id);
			const currentItems = section.items;
			const forecastItems = forecastSection?.items || [];
			const ids = [...new Set([...currentItems.map(item => item.id), ...forecastItems.map(item => item.id)])];
			const rows = ids.map(id => {
				const currentItem = currentItems.find(item => item.id === id);
				const forecastItem = forecastItems.find(item => item.id === id);
				return `<div class="forecast-pair">${currentItem ? this._renderItem(currentItem, primary) : `<div class="forecast-missing">${envEscape(this._t("common.notAvailable"))}</div>`}${forecastItem ? this._renderItem(forecastItem, forecast) : `<div class="forecast-missing">${envEscape(this._t("common.notAvailable"))}</div>`}</div>`;
			}).join("");
			return `<section><div class="forecast-comparison"><div class="forecast-headings"><span>${envEscape(this._t("common.today"))}</span><span>${envEscape(this._t("common.tomorrow"))}</span></div>${rows}</div></section>`;
		}).join("");
	}

	_showSummaryDetails(periodId) {
		const details = this._model?.periods?.[periodId]?.summary?.details;
		if (!details) return;
		this._openDetailsDialog({ ...details, subtitle: this._sourceSubtitle() }, { periodId });
	}

	_refreshDetailsDialog() {
		const dialog = document.querySelector(ENVIRONMENTAL_CARD_DIALOG_TAG);
		if (!dialog || dialog._environmentalOwner !== this || dialog.hidden || dialog._closing) return;
		const target = this._dialogTarget;
		const period = this._model?.periods?.[target?.periodId];
		const details = target?.itemId
			? period?.sections?.flatMap(section => section.items).find(item => item.id === target.itemId)?.details
			: period?.summary?.details;
		if (!details) {
			dialog.closeDialog();
			this._dialogTarget = null;
			return;
		}
		const displayDetails = target?.itemId ? details : { ...details, subtitle: this._sourceSubtitle() };
		dialog._params = { details: displayDetails, hass: this._hass, language: this._language() };
		dialog._render();
	}

	_openDetailsDialog(details, target) {
		let dialog = document.querySelector(ENVIRONMENTAL_CARD_DIALOG_TAG);
		if (!dialog) {
			dialog = document.createElement(ENVIRONMENTAL_CARD_DIALOG_TAG);
			document.body.appendChild(dialog);
		}
		this._dialogTarget = target;
		dialog._environmentalOwner = this;
		dialog.showDialog({ details, hass: this._hass, language: this._language() });
	}

	_showDetails(periodId, itemId) {
		const period = this._model?.periods?.[periodId];
		const item = period?.sections?.flatMap(section => section.items).find(candidate => candidate.id === itemId);
		if (!item?.details) return;
		this._openDetailsDialog(item.details, { periodId, itemId });
	}

	_bindEvents() {
		this.shadowRoot.querySelectorAll("[data-details-period][data-details-item]").forEach(button => button.addEventListener("click", () => this._showDetails(button.dataset.detailsPeriod, button.dataset.detailsItem)));
		this.shadowRoot.querySelectorAll("[data-summary-period]").forEach(panel => panel.addEventListener("click", () => this._showSummaryDetails(panel.dataset.summaryPeriod)));
	}

	_tileTitle() {
		return String(this._config?.tile_title || "").trim() || envDefaultTileTitle(this._model?.source?.type, this._language());
	}

	_openStandardDialog() {
		let dialog = document.querySelector(ENVIRONMENTAL_CARD_STANDARD_DIALOG_TAG);
		if (!dialog) {
			dialog = document.createElement(ENVIRONMENTAL_CARD_STANDARD_DIALOG_TAG);
			document.body.appendChild(dialog);
		}
		dialog.showDialog({ config: this._config, hass: this._hass });
	}

	_tileFontSize(key, fallback, min, max) {
		const value = Number(this._config?.[key]);
		return Number.isInteger(value) && value >= min && value <= max ? value : fallback;
	}

	_renderTile() {
		const summary = this._model?.periods?.current?.summary;
		if (!summary) return "";
		const color = summary.color || "var(--primary-color)";
		const tileIcon = this._summaryIcon(summary);
		const tileStatus = this._model.source.type === "water_restrictions" && Number.isFinite(summary.value)
			? `${this._t("labels.level")} ${summary.value}`
			: summary.label;
		return `<ha-card class="tile-card${this._config.tile_responsive_layout === true ? " tile-responsive" : ""}${this._config.tile_colored_title === true ? " colored-title" : ""}" style="--tile-color:${envEscape(envSafeColor(color))};--tile-title-font-size:${this._tileFontSize("tile_title_font_size", 14, 10, 24)}px;--tile-level-font-size:${this._tileFontSize("tile_level_font_size", 10, 8, 20)}px;--tile-title-weight:${this._config.tile_title_bold === false ? 400 : 700};--tile-level-weight:${this._config.tile_level_bold === true ? 700 : 400}"><button type="button" class="tile-button" aria-label="${envEscape(this._tileTitle())}: ${envEscape(tileStatus)}"><span class="tile-icon"><ha-icon icon="${envEscape(envSafeIcon(tileIcon))}"></ha-icon></span><span class="tile-copy"><strong>${envEscape(this._tileTitle())}</strong><small>${envEscape(tileStatus)}</small></span></button></ha-card>`;
	}

	_render() {
		if (!this.shadowRoot || !this._config) { return; }
		if (!this._config.config_entry || !this._config.source) { this.shadowRoot.innerHTML = `<ha-card><div class="message">${envEscape(this._t("card.noSource"))}</div></ha-card>`; return; }
		if (!this._hass || (this._loading && !this._model)) { this.shadowRoot.innerHTML = `<ha-card><div class="message">${envEscape(this._t("card.loading"))}</div></ha-card>`; return; }
		if (!this._model?.periods?.current) { this.shadowRoot.innerHTML = `<ha-card><div class="message">${envEscape(this._t("card.noData"))}</div></ha-card>`; return; }
		if (this._config.layout === "tile") {
			this.shadowRoot.innerHTML = `<style>${this._styles()}</style>${this._renderTile()}`;
			this.shadowRoot.querySelector(".tile-button")?.addEventListener("click", () => this._openStandardDialog());
			return;
		}
		const periods = this._periods();
		const summary = periods[0]?.summary;
		const heroColor = summary?.color || "var(--primary-color)";
		this.shadowRoot.innerHTML = `<style>${this._styles()}</style><ha-card class="${this._config.show_background === false ? "no-background" : ""}"><div class="shell ${this._config.show_background === false ? "no-background" : ""}" style="--hero-color:${envEscape(envSafeColor(heroColor))}">${this._renderSummary(periods)}${this._renderSections(periods)}</div></ha-card>`;
		this._bindEvents();
	}

	_styles() {
		return `
		:host {
			display:block;
			font-family:var(--ha-card-header-font-family,inherit)
		}

		ha-card {
			overflow:hidden
		}

		.tile-card {
			overflow:hidden;
			min-height:54px;
			container-type:inline-size
		}

		.tile-button {
			display:grid;
			grid-template-columns:38px minmax(0,1fr);
			align-items:center;
			gap:10px;
			box-sizing:border-box;
			width:100%;
			min-height:54px;
			padding:7px 10px;
			border:0;
			color:var(--primary-text-color);
			background:transparent;
			font:inherit;
			text-align:left;
			cursor:pointer
		}

		.tile-button:hover {
			background:color-mix(in srgb,var(--tile-color) 7%,transparent)
		}

		.tile-button:focus-visible {
			outline:2px solid var(--tile-color);
			outline-offset:-2px
		}

		.tile-icon {
			display:grid;
			place-items:center;
			width:38px;
			height:38px;
			border-radius:50%;
			color:var(--tile-color);
			background:color-mix(in srgb,var(--tile-color) 16%,transparent)
		}

		.tile-icon ha-icon {
			--mdc-icon-size:22px
		}

		.tile-copy {
			display:block;
			min-width:0
		}

		.tile-copy strong,.tile-copy small {
			display:block;
			overflow:hidden;
			text-overflow:ellipsis;
			white-space:nowrap
		}

		.tile-copy strong {
			font-size:var(--tile-title-font-size,14px);
			font-weight:var(--tile-title-weight,700)
		}
		.tile-card.colored-title .tile-copy strong {
			color:var(--tile-color)
		}

		.tile-copy small {
			margin-top:2px;
			color:var(--tile-color);
			font-size:var(--tile-level-font-size,10px);
			font-weight:var(--tile-level-weight,400)
		}

		@container (min-width:240px) {
			.tile-responsive .tile-button {
				grid-template-columns:38px minmax(0,1fr) auto
			}
			.tile-responsive .tile-copy {
				display:contents
			}
			.tile-responsive .tile-copy strong {
				min-width:0
			}
			.tile-responsive .tile-copy small {
				margin-top:0;
				text-align:right
			}
		}

		.shell {
			padding:14px
		}

		ha-card.no-background {
			background:transparent;
			border:none;
			box-shadow:none;
		}

		.shell.no-background {
			padding:0
		}

		.message {
			padding:24px;
			text-align:center;
			color:var(--secondary-text-color)
		}

		.summary-row {
			display:grid;
			grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
			gap:7px;
			margin:0 0 12px
		}

		.summary-panel {
			display:grid;
			gap:8px;
			min-width:0;
			padding:9px 10px;
			border:1px solid color-mix(in srgb,var(--divider-color) 72%,transparent);
			border-radius:12px;
			background:color-mix(in srgb,var(--primary-text-color) 3%,transparent)
		}

		.summary-panel.clickable {
			cursor:pointer
		}

		.summary-panel.clickable:hover {
			border-color:var(--status-color);
			background:color-mix(in srgb,var(--status-color) 6%,transparent)
		}

		.summary-heading {
			display:grid;
			grid-template-columns:34px minmax(0,1fr) auto;
			align-items:center;
			gap:9px;
			min-width:0
		}

		.summary-icon {
			display:grid;
			place-items:center;
			width:34px;
			height:34px;
			border-radius:50%;
			color:var(--status-color);
			background:color-mix(in srgb,var(--status-color) 17%,transparent)
		}

		.summary-icon ha-icon {
			--mdc-icon-size:20px
		}

		.summary-copy {
			display:block;
			min-width:0
		}

		.summary-copy small {
			display:block;
			overflow:hidden;
			margin-top:2px;
			color:var(--secondary-text-color);
			font-size:11px;
			font-weight:400;
			text-overflow:ellipsis;
			white-space:nowrap
		}

		.summary-heading strong {
			overflow:hidden;
			color:var(--primary-text-color);
			font-size:13px;
			font-weight:700;
			text-overflow:ellipsis;
			white-space:nowrap
		}

		.summary-badge {
			padding:2px 6px;
			border:1px solid color-mix(in srgb,var(--status-color) 65%,transparent);
			border-radius:999px;
			color:var(--status-color);
			background:color-mix(in srgb,var(--status-color) 10%,transparent);
			font-size:9px;
			font-weight:600
		}

		.summary-progress {
			height:7px;
			overflow:hidden;
			border:1px solid color-mix(in srgb,var(--divider-color) 80%,transparent);
			border-radius:999px;
			background:color-mix(in srgb,var(--primary-text-color) 9%,transparent)
		}

		.summary-progress i {
			display:block;
			width:var(--summary-progress);
			height:100%;
			border-radius:inherit;
			background:var(--status-color);
			transition:width .25s ease
		}

		.atmo-summary {
			gap:9px
		}

		.atmo-progress-wrap {
			position:relative;
			padding-top:12px
		}

		.atmo-progress {
			overflow:hidden
		}

		.forecast-arrow {
			position:absolute;
			top:0;
			width:0;
			height:0;
			border-left:5px solid transparent;
			border-right:5px solid transparent;
			border-top:8px solid var(--forecast-color);
			transform:translateX(-50%);
			cursor:help
		}

		section {
			margin:0;
			padding:0;
		}

		section+section {
			margin-top:12px
		}

		.items {
			display:grid;
			gap:7px
		}

		.items-atmo-kleenex {
			grid-template-columns:repeat(3,minmax(0,1fr))
		}

		.items-vigieau {
			grid-template-columns:repeat(2,minmax(0,1fr))
		}

		@media(max-width:600px) {
			.items-atmo-kleenex {
				grid-template-columns:repeat(2,minmax(0,1fr))
			}

			.items-vigieau {
				grid-template-columns:minmax(0,1fr)
			}
		}

		.item {
			display:grid;
			grid-template-columns:34px minmax(0,1fr);
			align-items:center;
			gap:9px;
			min-width:0;
			padding:9px 10px;
			border:1px solid color-mix(in srgb,var(--divider-color) 72%,transparent);
			border-radius:12px;
			color:var(--primary-text-color);
			background:color-mix(in srgb,var(--primary-text-color) 3%,transparent);
			font:inherit;
			text-align:left;
			cursor:default;
			transition:border-color .15s ease,background-color .15s ease,transform .15s ease
		}

		.item.clickable {
			cursor:pointer
		}

		.item.clickable:hover {
			border-color:color-mix(in srgb,var(--item-color) 45%,var(--divider-color));
			background:color-mix(in srgb,var(--item-color) 6%,transparent)
		}

		.item.clickable:active {
			transform:scale(.99)
		}

		.item.clickable:focus-visible {
			outline:2px solid var(--item-color);
			outline-offset:2px
		}

		.item-icon {
			display:grid;
			place-items:center;
			width:34px;
			height:34px;
			border-radius:50%;
			color:var(--item-color);
			background:color-mix(in srgb,var(--item-color) 14%,transparent)
		}

		.item-icon ha-icon {
			--mdc-icon-size:19px
		}

		.item-copy,.item-copy strong,.item-copy small,.item-copy em {
			display:block;
			min-width:0
		}

		.item-copy strong {
			display:-webkit-box;
			overflow:hidden;
			color:var(--primary-text-color);
			font-size:12px;
			font-weight:600;
			line-height:1.3;
			-webkit-box-orient:vertical;
			-webkit-line-clamp:2
		}

		.item-copy small {
			margin-top:3px;
			color:var(--item-color);
			font-size:10px;
			line-height:1.25
		}

		.item-copy em {
			margin-top:2px;
			color:var(--schedule-color,var(--secondary-text-color));
			font-size:9px;
			font-style:normal;
			line-height:1.25
		}

		.measurement-inline {
			color:var(--secondary-text-color);
			font-size:9px;
			font-weight:400
		}


		.forecast-comparison {
			display:grid;
			gap:7px;
			min-width:0
		}

		.forecast-headings,.forecast-pair {
			display:grid;
			grid-template-columns:repeat(2,minmax(0,1fr));
			gap:7px;
			min-width:0
		}

		.forecast-headings span {
			display:flex;
			align-items:center;
			justify-content:center;
			box-sizing:border-box;
			min-height:32px;
			padding:6px 10px;
			border-radius:8px;
			background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);
			color:var(--secondary-text-color);
			font-size:12px;
			font-weight:600;
			text-align:center
		}

		.forecast-pair {
			align-items:stretch
		}

		.forecast-pair .item {
			box-sizing:border-box;
			width:100%;
			height:100%
		}

		.forecast-missing {
			display:grid;
			align-items:center;
			min-height:54px;
			padding:9px 10px;
			border:1px solid var(--divider-color);
			border-radius:12px;
			color:var(--secondary-text-color);
			font-size:11px
		}

		@media(max-width:430px) {
			.forecast-headings,.forecast-pair { gap:5px }
			.forecast-headings span { padding:0 6px;font-size:11px }
		}

		@media(max-width:430px) {
			.shell {
				padding:12px
			}
			.summary-row {
				margin-bottom:10px
			}
		}
		`;
	}
}

// ============================================================================
// VISUAL CONFIGURATION EDITOR
// ============================================================================

class EnvironmentalCardEditor extends HTMLElement {
	constructor() {
		super();
		this._config = null;
		this._hass = null;
		this._discovery = null;
		this._loading = false;
		this._loadingFor = null;
		this._loadedFor = null;
		this._pendingChangeFrame = null;
		this._receivedConfiguredSelection = false;
		this._defaultSelectionTimer = null;
		this._disposed = false;
		this._lifecycleVersion = 0;
	}

	connectedCallback() {
		this._disposed = false;
		if (this._hass && this._loadedFor !== this._hass.connection) this._load();
	}

	setConfig(config) {
		const nextConfig = { ...config, ...(config?.source === "air_quality" ? { source: "pollution" } : {}) };
		if (nextConfig.config_entry || nextConfig.source) {
			this._receivedConfiguredSelection = true;
			if (this._defaultSelectionTimer !== null) {
				window.clearTimeout(this._defaultSelectionTimer);
				this._defaultSelectionTimer = null;
			}
		}
		const configChanged = this._configSignature(nextConfig) !== this._configSignature(this._config);
		this._config = nextConfig;
		if (configChanged) this._render();
	}
	set hass(hass) {
		const previousLanguage = this._hass ? this._language() : null;
		const connectionChanged = this._hass?.connection !== hass?.connection;
		this._hass = hass;
		if (connectionChanged) this._loadedFor = null;
		this._load();
		if (previousLanguage !== this._language()) this._render();
	}

	_configSignature(config) {
		if (!config) return "";
		return JSON.stringify(Object.keys(config).sort().map(key => [key, config[key]]));
	}

	_language() { return envLanguage(this._hass, this._config?.language || "auto"); }

	_t(path) { return envTranslate(path, this._language()); }

	async _load() {
		if (this._disposed) return;
		if (!this._hass?.callWS || (this._loading && this._loadingFor === this._hass.connection) || this._loadedFor === this._hass.connection) return;

		const connection = this._hass.connection;
		const lifecycleVersion = this._lifecycleVersion;
		this._loading = true;
		this._loadingFor = connection;

		try {
			const discovery = await envLoadDiscovery(this._hass);
			if (this._disposed || lifecycleVersion !== this._lifecycleVersion || this._hass?.connection !== connection) return;
			this._discovery = discovery;
			this._loadedFor = connection;
			this._scheduleDefaultSelection();
			this._render();
		} catch (error) {
			if (!this._disposed && lifecycleVersion === this._lifecycleVersion && this._hass?.connection === connection) console.error("[environmental-card][editor] Unable to load registries", error);
		} finally {
			if (lifecycleVersion === this._lifecycleVersion && this._loadingFor === connection) {
				this._loading = false;
				this._loadingFor = null;
			}
		}
	}

	_entries() { return this._discovery?.compatibleEntries() || []; }

	_sources() { return this._config?.config_entry ? this._discovery?.sourceOptions(this._config.config_entry) || [] : []; }

	_scheduleDefaultSelection() {
		if (this._disposed || this._receivedConfiguredSelection || this._defaultSelectionTimer !== null) return;

		this._defaultSelectionTimer = window.setTimeout(() => {
			this._defaultSelectionTimer = null;
			if (!this._disposed) this._applyDefaultSelection();
		}, 250);
	}

	_applyDefaultSelection() {
		if (this._receivedConfiguredSelection) return;

		const entries = this._entries();
		const config = { ...this._config };
		let changed = false;

		if (!config.config_entry) {
			const firstEntry = entries[0];
			if (firstEntry) {
				config.config_entry = firstEntry.entry_id;
				changed = true;
			}
		}

		if (!config.source && config.config_entry) {
			const sources = this._discovery.sourceOptions(config.config_entry);
			if (sources[0]) {
				config.source = sources[0];
				changed = true;
			}
		}

		if (changed) this._emit(config, true);
	}

	disconnectedCallback() {
		this._disposed = true;
		this._lifecycleVersion++;
		if (this._pendingChangeFrame !== null) {
			cancelAnimationFrame(this._pendingChangeFrame);
			this._pendingChangeFrame = null;
		}
		this._pendingChanges = null;
		this._loading = false;
		this._loadingFor = null;
		if (this._defaultSelectionTimer !== null) {
			window.clearTimeout(this._defaultSelectionTimer);
			this._defaultSelectionTimer = null;
		}
	}

	_section(id, icon, title, content, open = false) {
		const isOpen = this._openSections?.has(id) ?? open;
		return `<details class="section" data-section="${envEscape(id)}"${isOpen ? " open" : ""}><summary><span><ha-icon icon="${envEscape(envSafeIcon(icon))}"></ha-icon>${envEscape(title)}</span><ha-icon class="section-arrow" icon="mdi:chevron-down"></ha-icon></summary><div class="content">${content}</div></details>`;
	}

	_selector(key, label, type) {
		if (type === "integration" || type === "source") {
			return `<ha-selector data-config="${envEscape(key)}" data-selector-type="${envEscape(type)}" data-label="${envEscape(label)}"></ha-selector>`;
		}
		const options = type === "integration"
			? this._entries().map(entry => ({ value: entry.entry_id, label: envIntegrationTitle(entry) }))
			: type === "source"
				? this._sources().map(source => ({ value: source, label: envSourceTitle(source, this._language()) }))
				: type === "language"
					? [{ value: "auto", label: this._t("common.automatic") }, { value: "fr", label: "Français" }, { value: "en", label: "English" }]
					: type === "layout"
						? [{ value: "standard", label: this._t("common.standard") }, { value: "tile", label: this._t("common.tile") }]
					: type === "color_scheme"
						? [{ value: "unified", label: this._t("common.unified") }, ...(envNativeColorsAvailable(this._discovery, this._config?.config_entry) ? [{ value: "native", label: this._t("common.native") }] : []), { value: "custom", label: this._t("common.custom") }]
						: null;
		const selectedValue = key === "color_scheme" && this._config.color_scheme === "native" && !envNativeColorsAvailable(this._discovery, this._config?.config_entry) ? "unified" : this._config[key];
		const current = key === "columns"
			? String(this._config.columns && this._config.columns !== "auto" ? this._config.columns : "2")
			: String(selectedValue ?? ENVIRONMENTAL_DEFAULT_CONFIG[key] ?? "");
		if (type === "boolean") {
			return `<label class="switch"><span>${envEscape(label)}</span><ha-switch data-config="${envEscape(key)}" ${current === "true" ? "checked" : ""}></ha-switch></label>`;
		}
		if (options) {
			return `<label class="field"><span>${envEscape(label)}</span><select data-config="${envEscape(key)}">${options.map(option => `<option value="${envEscape(option.value)}"${String(option.value) === current ? " selected" : ""}>${envEscape(option.label)}</option>`).join("")}</select></label>`;
		}
		const inputType = type === "color" ? "color" : "text";
		return `<label class="field"><span>${envEscape(label)}</span><input type="${inputType}" data-config="${envEscape(key)}" value="${envEscape(current)}"></label>`;
	}

	_switch(key, label) {
		return this._selector(key, label, "boolean");
	}

	_displayGroup(label, icon, content) {
		return `<div class="display-group"><div class="display-group-heading"><ha-icon icon="${envEscape(envSafeIcon(icon))}"></ha-icon><span>${envEscape(label)}</span></div><div class="display-group-fields">${content}</div></div>`;
	}

	_render() {
		if (!this._config) return;
		this._captureOpenSections();
		const entries = this._entries();
		const sources = this._sources();
		const capabilities = this._config.config_entry ? this._discovery?.capabilities(this._config.config_entry) || {} : {};
		const sourceSection = entries.length ? `${this._selector("config_entry", this._t("editor.integration"), "integration")}${this._selector("source", this._t("editor.dataType"), "source")}` : `<p>${envEscape(this._t("editor.noCompatible"))}</p>`;
		const tileTitle = this._config.layout === "tile"
			? `<label class="field"><span>${envEscape(this._t("editor.tileTitle"))}</span><input type="text" data-config="tile_title" value="${envEscape(this._config.tile_title || "")}" placeholder="${envEscape(envDefaultTileTitle(this._config.source, this._language()))}"></label>`
			: "";
		const tileResponsiveLayout = this._config.layout === "tile" ? this._switch("tile_responsive_layout", this._t("editor.tileResponsiveLayout")) : "";
		const tileColoredTitle = this._config.layout === "tile" ? this._switch("tile_colored_title", this._t("editor.tileColoredTitle")) : "";
		const tileFontField = (key, label, fallback, min, max) => `<label class="field"><span>${envEscape(this._t(`editor.${label}`))}</span><input type="number" min="${min}" max="${max}" step="1" data-config="${key}" value="${envEscape(this._config[key] ?? fallback)}"></label>`;
		const general = `${this._selector("layout", this._t("editor.layout"), "layout")}${this._selector("language", this._t("editor.language"), "language")}`;
		const customColors = this._config.color_scheme === "custom" ? `<div class="custom-colors">${[
			["color_low", "colorLow"], ["color_mild", "colorMild"], ["color_moderate", "colorModerate"], ["color_high", "colorHigh"],
			["color_very_high", "colorVeryHigh"], ["color_extreme", "colorExtreme"], ["color_unavailable", "colorUnavailable"]
		].map(([key, label]) => this._selector(key, this._t(`editor.${label}`), "color")).join("")}</div>` : "";
		const appearance = `${this._selector("color_scheme", this._t("editor.colorScheme"), "color_scheme")}${customColors}<div class="appearance-grid">${this._switch("show_summary_subtitle", this._t("editor.showSummarySubtitle"))}${this._switch("show_background", this._t("editor.showBackground"))}</div>`;
		const tileCustomization = this._config.layout === "tile"
			? `${tileTitle}<div class="appearance-grid">${tileResponsiveLayout}${tileColoredTitle}${tileFontField("tile_title_font_size", "tileTitleFontSize", 14, 10, 24)}${tileFontField("tile_level_font_size", "tileLevelFontSize", 10, 8, 20)}${this._switch("tile_title_bold", this._t("editor.tileTitleBold"))}${this._switch("tile_level_bold", this._t("editor.tileLevelBold"))}</div>`
			: "";
		let restrictions = "";
		if (capabilities.current && (capabilities.schedules || capabilities.inactiveItems)) restrictions += this._switch("show_summary", this._t("editor.showSummary"));
		if (capabilities.inactiveItems) restrictions += this._switch("show_inactive", this._t("editor.showInactive"));
		if (capabilities.schedules) restrictions += this._switch("show_schedule", this._t("editor.showSchedule"));
		let data = "";
		if (capabilities.forecast1d) data += this._switch("show_forecast", this._t("editor.showForecast"));
		if (capabilities.measurements) data += this._switch("show_measurements", this._t("editor.showMeasurements"));
		const display = `${this._displayGroup(this._t("editor.general"), "mdi:tune-variant", general)}${this._displayGroup(this._t("editor.appearance"), "mdi:palette-outline", appearance)}${tileCustomization ? this._displayGroup(this._t("editor.tileCustomization"), "mdi:view-dashboard-outline", tileCustomization) : ""}${restrictions ? this._displayGroup(this._t("editor.restrictions"), "mdi:water-alert", restrictions) : ""}${data ? this._displayGroup(this._t("editor.data"), "mdi:chart-box-outline", data) : ""}`;
		const selected = entries.find(entry => entry.entry_id === this._config.config_entry);
		const entityCount = this._config.config_entry ? this._discovery?.entitiesForConfigEntry(this._config.config_entry)?.length || 0 : 0;
		const capabilityRows = [
			`✓ ${envEscape(this._t("editor.current"))}`,
			`${capabilities.forecast1d ? "✓" : "✕"} ${envEscape(this._t("editor.forecast"))}`,
			...(capabilities.details ? [`✓ ${envEscape(this._t("editor.details"))}`] : [])
		];
		const information = selected ? `<dl><dt>${this._t("editor.integration")}</dt><dd>${envEscape(envIntegrationTitle(selected))}</dd><dt>${this._t("editor.entitiesFound")}</dt><dd>${entityCount}</dd><dt>${this._t("editor.capabilities")}</dt><dd>${capabilityRows.join("<br>")}</dd></dl>` : "";
		this.innerHTML = `<style>
		.editor {
			display:grid;
			gap:12px;
			padding:8px 0
		}

		.section {
			overflow:hidden;
			border:1px solid var(--divider-color);
			border-radius:var(--ha-card-border-radius,12px);
			background:var(--ha-card-background,var(--card-background-color))
		}

		summary {
			display:flex;
			align-items:center;
			justify-content:space-between;
			gap:12px;
			padding:15px;
			color:var(--primary-text-color);
			font-size:15px;
			font-weight:600;
			cursor:pointer;
			list-style:none
		}

		summary::-webkit-details-marker {
			display:none
		}

		summary span {
			display:flex;
			align-items:center;
			gap:9px
		}

		summary ha-icon {
			color:var(--secondary-text-color);
			--mdc-icon-size:20px
		}

		.section-arrow {
			transition:transform .18s ease
		}

		.section[open] .section-arrow {
			transform:rotate(180deg)
		}

		.content {
			display:grid;
			gap:8px;
			padding:12px;
			border-top:1px solid var(--divider-color)
		}

		.display-group {
			min-width:0
		}

		.display-group + .display-group {
			padding-top:16px;
			border-top:1px solid var(--divider-color)
		}

		.display-group-heading {
			display:flex;
			align-items:center;
			gap:8px;
			margin-bottom:9px;
			color:var(--secondary-text-color);
			font-size:12px;
			font-weight:600;
			letter-spacing:.02em
		}

		.display-group-heading ha-icon {
			--mdc-icon-size:17px
		}

		.display-group-fields {
			display:grid;
			gap:8px;
			min-width:0
		}

		.custom-colors {
			display:grid;
			grid-template-columns:repeat(2,minmax(0,1fr));
			gap:8px 10px
		}

		.custom-colors input[type="color"] {
			padding:3px 5px;
			cursor:pointer
		}

		.appearance-grid {
			display:grid;
			grid-template-columns:repeat(2,minmax(0,1fr));
			gap:8px 16px;
			min-width:0
		}

		.appearance-grid .switch {
			min-width:0;
			gap:8px
		}

		.appearance-grid .switch span {
			min-width:0;
			overflow-wrap:anywhere
		}

		ha-selector {
			display:block;
			width:100%
		}

		.field {
			display:grid;
			gap:4px;
			min-width:0;
			color:var(--secondary-text-color);
			font-size:12px
		}

		.field select,.field input {
			box-sizing:border-box;
			width:100%;
			height:36px;
			min-height:36px;
			padding:6px 10px;
			border:1px solid var(--divider-color);
			border-radius:8px;
			color:var(--primary-text-color);
			background:var(--ha-card-background,var(--card-background-color));
			font:inherit;
			font-size:13px
		}

		.field select:focus-visible,.field input:focus-visible,.switch ha-switch:focus-visible {
			outline:2px solid var(--primary-color);
			outline-offset:2px
		}

		.switch {
			display:flex;
			align-items:center;
			justify-content:space-between;
			gap:12px;
			min-height:40px;
			color:var(--primary-text-color);
			font-size:13px;
			cursor:pointer
		}

		.switch ha-switch {
			flex:none;
			margin:0;
			cursor:pointer
		}

		.content p {
			margin:0;
			color:var(--secondary-text-color);
			font-size:13px
		}

		dl {
			display:grid;
			grid-template-columns:auto minmax(0,1fr);
			gap:8px 12px;
			margin:0;
			font-size:12px
		}

		dt {
			color:var(--secondary-text-color)
		}

		dd {
			margin:0;
			color:var(--primary-text-color)
		}
		</style><div class="editor">${this._section("source", "mdi:database-search-outline", this._t("editor.source"), sourceSection, true)}${this._section("display", "mdi:view-dashboard-edit-outline", this._t("editor.display"), display)}${information ? this._section("information", "mdi:information-outline", this._t("editor.information"), information) : ""}</div>`;
		this._bind();
	}

	_captureOpenSections() {
		const sections = this.querySelectorAll("details.section[data-section]");
		if (!sections.length) return;
		this._openSections = new Set([...sections].filter(section => section.open).map(section => section.dataset.section));
	}

	_bind() {
		this.querySelectorAll("details.section[data-section]").forEach(section => {
			section.addEventListener("toggle", () => {
				this._openSections = this._openSections || new Set();
				if (section.open) this._openSections.add(section.dataset.section);
				else this._openSections.delete(section.dataset.section);
			});
		});

		this.querySelectorAll("ha-selector[data-config]").forEach(element => {
			this._configureSourceSelector(element);
			element.addEventListener("value-changed", event => this._queueSelectorChange(element, event));
		});

		this.querySelectorAll("ha-switch[data-config]").forEach(element => {
			element.addEventListener("change", event => this._queueSelectorChange(element, event));
		});

		this.querySelectorAll("input[data-config], select[data-config]").forEach(element => {
			const eventName = element.type === "text" ? "input" : "change";
			element.addEventListener(eventName, event => this._queueSelectorChange(element, event));
		});
	}

	_configureSourceSelector(element) {
		const key = element.dataset.config;
		const options = key === "config_entry"
			? this._entries().map(entry => ({ value: entry.entry_id, label: envIntegrationTitle(entry) }))
			: this._sources().map(source => ({ value: source, label: envSourceTitle(source, this._language()) }));
		element.hass = this._hass;
		element.label = element.dataset.label;
		element.selector = { select: { mode: "dropdown", options } };
		element.value = this._config[key] || "";
	}

	_queueSelectorChange(element, event) {
		if (this._disposed) return;
		const value = element.tagName?.toLowerCase() === "ha-selector"
			? event.detail?.value
			: element.tagName?.toLowerCase() === "ha-switch" ? element.checked : element.value;
		if (value === undefined || value === (this._config?.[element.dataset.config] ?? ENVIRONMENTAL_DEFAULT_CONFIG[element.dataset.config])) return;
		if (!this._pendingChanges) this._pendingChanges = new Map();
		this._pendingChanges.set(element.dataset.config, value);
		if (this._pendingChangeFrame !== null) return;
		this._pendingChangeFrame = requestAnimationFrame(() => {
			this._pendingChangeFrame = null;
			if (this._disposed) return;
			const changes = this._pendingChanges;
			this._pendingChanges = null;
			for (const [key, nextValue] of changes || []) this._applyChange(key, nextValue);
		});
	}

	_applyChange(key, value) {
		if (key === "tile_title") value = String(value).trim();
		if (key === "tile_title_font_size" || key === "tile_level_font_size") {
			const fallback = ENVIRONMENTAL_DEFAULT_CONFIG[key];
			const min = key === "tile_title_font_size" ? 10 : 8;
			const max = key === "tile_title_font_size" ? 24 : 20;
			const number = Number(value);
			value = String(value).trim() === "" || !Number.isFinite(number) ? fallback : Math.max(min, Math.min(max, Math.round(number)));
		}
		const config = { ...this._config, [key]: value };

		if (key === "config_entry") {
			this._receivedConfiguredSelection = true;
			const sources = value ? this._discovery.sourceOptions(value) : [];
			config.source = sources[0] || "";
		} else if (key === "source") {
			this._receivedConfiguredSelection = true;
		}

		if (!envNativeColorsAvailable(this._discovery, config.config_entry) && config.color_scheme === "native") delete config.color_scheme;
		const defaultValue = ENVIRONMENTAL_DEFAULT_CONFIG[key];
		if (value === "" || value === defaultValue) delete config[key];

		const requiresRender = ["config_entry", "source", "language", "show_summary", "show_summary_subtitle", "show_background", "show_inactive", "show_schedule", "show_forecast", "layout", "color_scheme", "color_low", "color_mild", "color_moderate", "color_high", "color_very_high", "color_extreme", "color_unavailable", "tile_title_font_size", "tile_level_font_size"].includes(key);
		this._emit(config, requiresRender);
	}

	_normalize(config) {
		const normalized = { ...config, type: config.type || ENVIRONMENTAL_DEFAULT_CONFIG.type };
		if (typeof normalized.tile_title === "string") normalized.tile_title = normalized.tile_title.trim();
		for (const [key, min, max] of [["tile_title_font_size", 10, 24], ["tile_level_font_size", 8, 20]]) {
			if (!(key in normalized)) continue;
			const number = Number(normalized[key]);
			normalized[key] = normalized[key] === "" || !Number.isFinite(number) ? ENVIRONMENTAL_DEFAULT_CONFIG[key] : Math.max(min, Math.min(max, Math.round(number)));
		}
		for (const [key, value] of Object.entries(normalized)) {
			if (key === "type") continue;
			if (value === "" || value === ENVIRONMENTAL_DEFAULT_CONFIG[key]) delete normalized[key];
		}
		return normalized;
	}

	_emit(config, rerender = true) {
		this._config = this._normalize(config);
		this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: { ...this._config } }, bubbles: true, composed: true }));
		if (rerender) this._render();
	}
}

// ============================================================================
// CUSTOM ELEMENT REGISTRATION AND CARD CATALOG ENTRY
// ============================================================================

if (!customElements.get(ENVIRONMENTAL_CARD_DIALOG_TAG)) customElements.define(ENVIRONMENTAL_CARD_DIALOG_TAG, EnvironmentalCardDetailsDialog);
if (!customElements.get(ENVIRONMENTAL_CARD_STANDARD_DIALOG_TAG)) customElements.define(ENVIRONMENTAL_CARD_STANDARD_DIALOG_TAG, EnvironmentalCardStandardDialog);
if (!customElements.get(ENVIRONMENTAL_CARD_TAG)) customElements.define(ENVIRONMENTAL_CARD_TAG, EnvironmentalCard);
if (!customElements.get(ENVIRONMENTAL_CARD_EDITOR_TAG)) customElements.define(ENVIRONMENTAL_CARD_EDITOR_TAG, EnvironmentalCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
	type: ENVIRONMENTAL_CARD_TAG,
	name: "Environmental Card",
	description: "Unified Home Assistant card for Atmo France, Kleenex Pollen Radar and VigiEau water restrictions.",
	preview: true,
	documentationURL: "https://github.com/KroFR/environmental-ha-card",
});

console.info( `%c 🌿 ENVIRONMENTAL CARD %c v${ENVIRONMENTAL_CARD_VERSION} `, "color: white; background: #2E7D32; font-weight: 700;", "color: #2E7D32; background: white; font-weight: 700;" );
