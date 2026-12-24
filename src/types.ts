import type { LovelaceCardConfig } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import type { BodyName } from "./sky";

export const LAYOUTS = ["full", "line"] as const;
export const BODIES = ["both", "sun", "moon"] as const;
export const ICON_MODES = ["auto", "custom"] as const;
export const DAY_STYLES = ["chart", "bar"] as const;
export const MOON_SIZES = ["large", "small"] as const;
/** The rows the chart of the day can have. */
export const CHART_ROWS = [1, 2, 3] as const;

/** The parts that can be left out, in the order the card shows them. */
export const PARTS = ["show_day", "show_compass", "show_sun", "show_moon", "show_phases"] as const;
export type PartOption = (typeof PARTS)[number];

export interface SunAndMoonCardConfig extends LovelaceCardConfig {
    layout?: (typeof LAYOUTS)[number];
    /** Whether the card tells of both bodies or of one. */
    bodies?: (typeof BODIES)[number];
    show_header?: boolean;
    /** Replaces the default title. One of only spaces is no title, and the next rising or setting takes its place. */
    title?: string;
    icon_mode?: (typeof ICON_MODES)[number];
    /** The user's own icon, with `icon_mode: custom`. */
    icon?: string;
    /** Whether the icon takes the colour of the day, the twilight and the night. */
    icon_color?: boolean;
    /** The sun's and the moon's way through the day, as a chart or as bars. */
    show_day?: boolean;
    /** The sky as seen from above, with the compass directions around it. */
    show_compass?: boolean;
    show_sun?: boolean;
    show_moon?: boolean;
    /** The dates of the next four main phases. */
    show_phases?: boolean;
    day_style?: (typeof DAY_STYLES)[number];
    chart_rows?: (typeof CHART_ROWS)[number];
    /** The button that turns the chart to the whole year's daylight. */
    show_year?: boolean;
    moon_size?: (typeof MOON_SIZES)[number];
}

/** The options' defaults, which the card and the editor both go by. */
export const DEFAULTS = {
    layout: "full",
    bodies: "both",
    show_header: true,
    icon_color: true,
    show_day: true,
    show_compass: false,
    show_sun: true,
    show_moon: true,
    show_phases: true,
    day_style: "chart",
    chart_rows: 3,
    show_year: true,
    moon_size: "large",
} as const;

/** The options with their defaults filled in. */
export type Options = SunAndMoonCardConfig & { [K in keyof typeof DEFAULTS]-?: NonNullable<SunAndMoonCardConfig[K]> };

/** An option left empty in YAML is as one left out. */
export function optionsOf(config: SunAndMoonCardConfig): Options {
    const given = Object.fromEntries(Object.entries(config).filter(([, value]) => value !== undefined && value !== null));
    // The type is first, as the editor writes the options in this order.
    return { type: config.type, ...DEFAULTS, ...given } as Options;
}

export function iconModeOf(config: SunAndMoonCardConfig): (typeof ICON_MODES)[number] {
    return config.icon_mode ?? (config.icon ? "custom" : "auto");
}

export function has(options: Options, body: BodyName): boolean {
    return options.bodies === "both" || options.bodies === body;
}

/** The parts a card of these bodies has. */
export function partsFor(bodies: SunAndMoonCardConfig["bodies"]): PartOption[] {
    return PARTS.filter((part) =>
        bodies === "sun" ? part !== "show_moon" && part !== "show_phases" : bodies !== "moon" || part !== "show_sun",
    );
}

const CHOICES: Array<[string, readonly unknown[]]> = [
    ["layout", LAYOUTS],
    ["bodies", BODIES],
    ["icon_mode", ICON_MODES],
    ["day_style", DAY_STYLES],
    ["chart_rows", CHART_ROWS],
    ["moon_size", MOON_SIZES],
    ...["show_header", "icon_color", ...PARTS, "show_year"].map((name): [string, readonly unknown[]] => [name, [true, false]]),
];

/** Refuses an option whose value the card can't use, so that a mistyped one can't quietly mean the default. */
export function checkOptions(config: SunAndMoonCardConfig | undefined): void {
    const language = browserLanguage();
    if (!config || typeof config !== "object") throw new Error(translate(language, "error.configuration"));
    for (const [name, values] of CHOICES) {
        const value = config[name];
        if (value !== undefined && value !== null && !values.includes(value)) {
            const allowed = new Intl.ListFormat(language, { type: "disjunction" }).format(values.map(String));
            throw new Error(translate(language, "error.option").replace("{option}", name).replace("{values}", allowed));
        }
    }
}
