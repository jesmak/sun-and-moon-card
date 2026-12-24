/** The little of Home Assistant a card needs, so the unmaintained custom-card-helpers isn't a dependency. */

export interface HomeAssistant {
    language?: string;
    /**
     * `time_zone` is the user's choice between the browser's zone and the server's, `time_format` their choice of a 12- or
     * 24-hour clock, or the language's own, or the system's.
     */
    locale?: { language?: string; time_zone?: "local" | "server"; time_format?: "language" | "system" | "12" | "24" };
    /** The home's place, with its elevation in metres. */
    config?: { latitude?: number; longitude?: number; elevation?: number; time_zone?: string };
    themes?: { darkMode?: boolean };
}

export interface LovelaceCardConfig {
    type: string;
    [key: string]: unknown;
}
