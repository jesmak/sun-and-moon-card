/**
 * The card's parts and its height, which follow from its options alone, not from its width and not from the sky. Each
 * part has a height of its own, their sum is rounded up to a sections view's rows, and what that leaves over goes to the
 * chart, or without one between the parts.
 */
import { has } from "./types";
import type { Options } from "./types";

/** A sections view's row and the gap between two, in pixels. */
const ROW = 56;
const ROW_GAP = 8;

const PART_GAP = 8;
/** The most a gap grows by, when no part takes what the rows leave over. */
const MOST_GAP = 12;
/** The least room above and under the parts, the border counted in, and what is kept of it when that saves a row. */
const ROOM = 34;
const SQUEEZE = 8;

/** The chart's plot by its rows, at its least. */
const PLOT: Record<Options["chart_rows"], number> = { 1: 56, 2: 104, 3: 160 };
const PILLS = 26;
/** The plot's border and the axis under it. */
const AXIS = 20;

export const COMPASS = 196;

export type PartName = "header" | "chart" | "bars" | "compass" | "tiles" | "sun" | "moon" | "large_moon" | "phases";

interface CardPart {
    name: PartName;
    height: number;
}

/** Whether the title is empty or only spaces, which leaves the header a single line. */
export const untitled = (options: Options): boolean => options.title !== undefined && !String(options.title).trim();

/** Whether the chart has the pills that turn it to the year. */
export const turnsToYear = (options: Options): boolean => options.show_year && has(options, "sun");

/** The parts of the whole card, in order. */
function partsOf(options: Options): CardPart[] {
    const sun = options.show_sun && has(options, "sun");
    const moon = options.show_moon && has(options, "moon");
    const large = moon && options.moon_size === "large";
    const small = moon && !large;
    const parts: CardPart[] = [];
    const add = (name: PartName, height: number) => parts.push({ name, height });
    if (options.show_header) add("header", untitled(options) ? 32 : 46);
    if (options.show_day && options.day_style === "chart") {
        add("chart", (turnsToYear(options) ? PILLS + PART_GAP : 0) + PLOT[options.chart_rows] + AXIS);
    }
    if (options.show_day && options.day_style === "bar") add("bars", options.bodies === "both" ? 80 : 36);
    // Beside the compass there is room for the tiles, so they take none of their own.
    if (options.show_compass) add("compass", COMPASS);
    else if (sun && small) add("tiles", 93);
    else if (sun) add("sun", 59);
    else if (small) add("moon", 59);
    if (large) add("large_moon", 88);
    if (options.show_phases && has(options, "moon")) add("phases", 26);
    return parts;
}

export interface Size {
    parts: CardPart[];
    rows: number;
    /** The card's height in pixels, which is its rows with the gaps between them. */
    height: number;
    gap: number;
    /** The plot's height inside its border. */
    plot: number;
}

export function sizeOf(options: Options): Size {
    const parts = partsOf(options);
    const need = ROOM + parts.reduce((sum, { height }) => sum + height, 0) + PART_GAP * Math.max(parts.length - 1, 0);
    const rows = options.layout === "line" ? 1 : Math.max(1, Math.ceil((need - SQUEEZE + ROW_GAP) / (ROW + ROW_GAP)));
    const height = rows * (ROW + ROW_GAP) - ROW_GAP;
    const spare = Math.max(0, height - need);
    const grows = parts.some(({ name }) => name === "chart");
    return {
        parts,
        rows,
        height,
        gap: PART_GAP + (grows || parts.length < 2 ? 0 : Math.min(MOST_GAP, spare / (parts.length - 1))),
        plot: PLOT[options.chart_rows] + (grows ? spare : 0),
    };
}
