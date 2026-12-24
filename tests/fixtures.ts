import type { Place } from "../src/astronomy";
import type { HomeAssistant } from "../src/hass";

export interface Town extends Place {
    zone: string;
}

export const TAMPERE: Town = { latitude: 61.5, longitude: 23.79, elevation: 100, zone: "Europe/Helsinki" };
export const UTSJOKI: Town = { latitude: 69.91, longitude: 27.03, elevation: 100, zone: "Europe/Helsinki" };
export const HELSINKI: Town = { latitude: 60.17, longitude: 24.94, elevation: 0, zone: "Europe/Helsinki" };
export const SYDNEY: Town = { latitude: -33.87, longitude: 151.21, elevation: 20, zone: "Australia/Sydney" };
export const QUITO: Town = { latitude: -0.18, longitude: -78.47, elevation: 2850, zone: "America/Guayaquil" };

/** Home Assistant in a town, with the clock of the town's own time zone. */
export function mockHass(town: Town = TAMPERE, language = "en-GB"): HomeAssistant {
    return {
        language,
        locale: { language, time_zone: "server", time_format: "language" },
        config: { latitude: town.latitude, longitude: town.longitude, elevation: town.elevation, time_zone: town.zone },
        themes: { darkMode: true },
    } as HomeAssistant;
}
