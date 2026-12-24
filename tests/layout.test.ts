import { describe, expect, it } from "vitest";

import { clear, spread } from "../src/draw";
import { sizeOf } from "../src/size";
import { BODIES, CHART_ROWS, DAY_STYLES, MOON_SIZES, optionsOf } from "../src/types";
import type { SunAndMoonCardConfig } from "../src/types";

const size = (config: Partial<SunAndMoonCardConfig> = {}) => sizeOf(optionsOf({ type: "", ...config }));

/** Every combination of the options the height follows from. */
function* combinations(): Generator<Partial<SunAndMoonCardConfig>> {
    for (const bodies of BODIES)
        for (const day_style of DAY_STYLES)
            for (const chart_rows of CHART_ROWS)
                for (const moon_size of MOON_SIZES)
                    for (const title of [undefined, " "])
                        for (let shown = 0; shown < 128; shown++) {
                            const [show_header, show_day, show_year, show_compass, show_sun, show_moon, show_phases] = [
                                0, 1, 2, 3, 4, 5, 6,
                            ].map((bit) => Boolean(shown & (1 << bit)));
                            yield {
                                ...{ bodies, day_style, chart_rows, moon_size, title },
                                ...{ show_header, show_day, show_year, show_compass, show_sun, show_moon, show_phases },
                            };
                        }
}

describe("the card's height", () => {
    it("is eight rows by default and one as a line", () => {
        expect(size()).toMatchObject({ rows: 8, height: 504 });
        expect(size({ layout: "line" })).toMatchObject({ rows: 1, height: 56 });
    });

    it("holds the parts with room around them, whatever is shown", () => {
        for (const config of combinations()) {
            const { parts, rows, height, gap, plot } = size(config);
            expect(height).toBe(rows * 64 - 8);
            const drawn = parts.reduce((sum, part) => sum + part.height, 0) + gap * Math.max(parts.length - 1, 0);
            const taller = parts.some(({ name }) => name === "chart") ? plot - { 1: 56, 2: 104, 3: 160 }[config.chart_rows!] : 0;
            expect(taller).toBeGreaterThanOrEqual(0);
            if (parts.length) expect(height - 2 - drawn - taller).toBeGreaterThanOrEqual(24);
        }
    });

    it("leaves out what the other body's card would have", () => {
        const names = (config: Partial<SunAndMoonCardConfig>) => size(config).parts.map(({ name }) => name);
        expect(names({ bodies: "sun" })).toEqual(["header", "chart", "sun"]);
        expect(names({ bodies: "moon" })).toEqual(["header", "chart", "large_moon", "phases"]);
        expect(names({ moon_size: "small" })).toEqual(["header", "chart", "tiles", "phases"]);
        expect(names({ moon_size: "small", show_compass: true, day_style: "bar" })).toEqual(["header", "bars", "compass", "phases"]);
    });
});

describe("the times on a chart", () => {
    it("are moved apart and kept inside", () => {
        expect(spread([50, 60], [30, 30], 200)).toEqual([39, 71]);
        expect(spread([2, 199], [30, 30], 200)).toEqual([16, 184]);
        expect(spread([5, 10], [30, 30], 200)).toEqual([16, 48]);
    });

    it("move beside the sun or the moon, and the next one with them", () => {
        expect(clear([50, 150], [30, 30], 200, 100, 9)).toEqual([50, 150]);
        expect(clear([95, 130], [30, 30], 200, 100, 9)).toEqual([76, 130]);
        expect(clear([60, 105], [30, 30], 200, 100, 9)).toEqual([60, 124]);
        // No room on the right, so both go to the left.
        expect(clear([150, 184], [30, 30], 200, 185, 9)).toEqual([129, 161]);
        // No room on either side.
        expect(clear([20], [30], 40, 20, 9)).toEqual([20]);
    });
});
