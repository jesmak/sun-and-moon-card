import { describe, expect, it } from "vitest";

import { moonFace, nextPhases } from "../src/astronomy";
import { Sky, upSpans } from "../src/sky";
import { DAY, HOUR, Zone, dayNumber } from "../src/zone";
import { HELSINKI, QUITO, SYDNEY, TAMPERE, UTSJOKI } from "./fixtures";
import type { Town } from "./fixtures";

const sky = (town: Town) => new Sky(town, new Zone(town.zone));
const day = (date: string) => Date.parse(date) / DAY;

/** The seconds between a moment and a clock's time on a day. */
function off(town: Town, date: string, time: number | undefined, clock: string): number {
    const [hours, minutes, seconds = 0] = clock.split(":").map(Number);
    return Math.abs(time! - new Zone(town.zone).at(day(date)) - (hours * 3600 + minutes * 60 + seconds) * 1000) / 1000;
}

describe("the sun", () => {
    // What astral, the library Home Assistant's own times come from, gives for the same places.
    it.each<[string, Town, string, Array<string | undefined>]>([
        ["Tampere", TAMPERE, "2026-12-24", ["08:36:08", "09:39:16", "15:09:31", "16:12:40"]],
        ["Tampere", TAMPERE, "2027-03-20", ["05:40:43", "06:24:42", "18:41:27", "19:25:42"]],
        ["Tampere", TAMPERE, "2027-06-21", [undefined, "03:36:08", "23:17:04", undefined]],
        ["Utsjoki", UTSJOKI, "2026-12-24", ["09:56:29", undefined, undefined, "14:26:24"]],
        ["Sydney", SYDNEY, "2026-12-24", ["05:11:51", "05:41:28", "20:07:30", "20:37:08"]],
        ["Quito", QUITO, "2027-06-21", ["05:42:06", "06:06:35", "18:24:48", "18:49:17"]],
    ])("rises, sets and lights %s when Home Assistant says it does", (_, town, date, times) => {
        const { dawn, rise, set, dusk } = sky(town).sunDay(day(date));
        for (const [index, time] of [dawn, rise, set, dusk].entries()) {
            const expected = times[index];
            if (expected === undefined) expect(time).toBeUndefined();
            else expect(off(town, date, time, expected)).toBeLessThan(10);
        }
    });

    it("stays up through a midnight sun and down through a polar night", () => {
        expect(sky(UTSJOKI).sunDay(day("2027-06-21"))).toMatchObject({ nightless: true, length: DAY });
        expect(sky(UTSJOKI).sunDay(day("2026-12-24"))).toMatchObject({ nightless: false, length: 0, twilit: false });
        expect(sky(TAMPERE).sunDay(day("2027-06-21"))).toMatchObject({ nightless: false, twilit: true });
        const noon = Date.parse("2026-12-24T10:00Z");
        const next = sky(UTSJOKI).next("sun", true, noon)!;
        expect(new Date(next).toISOString().slice(0, 7)).toBe("2027-01");
    });

    it("has its next setting once the last one has passed", () => {
        const tampere = sky(TAMPERE);
        const set = tampere.next("sun", false, Date.parse("2026-12-24T10:00Z"))!;
        expect(tampere.next("sun", false, set - 1000)).toBe(set);
        expect((tampere.next("sun", false, set + 1000)! - set) / HOUR).toBeCloseTo(24, 0);
    });
});

describe("the moon", () => {
    // The US Naval Observatory's times, to its minute.
    it.each<[string, Town, string, Array<[boolean, string]>]>([
        [
            "Helsinki",
            HELSINKI,
            "2026-12-24",
            [
                [false, "10:44"],
                [true, "14:52"],
            ],
        ],
        [
            "Helsinki",
            HELSINKI,
            "2027-01-15",
            [
                [false, "00:31"],
                [true, "10:22"],
            ],
        ],
        [
            "Sydney",
            SYDNEY,
            "2027-01-15",
            [
                [true, "12:34"],
                [false, "23:53"],
            ],
        ],
        [
            "Sydney",
            SYDNEY,
            "2027-06-21",
            [
                [false, "08:37"],
                [true, "18:45"],
            ],
        ],
        [
            "Quito",
            QUITO,
            "2027-03-20",
            [
                [false, "04:38"],
                [true, "17:05"],
            ],
        ],
    ])("rises and sets in %s when the almanac says it does", (_, town, date, times) => {
        const turns = sky(town).turns(day(date)).moon;
        expect(turns.map(({ up }) => up)).toEqual(times.map(([up]) => up));
        for (const [index, { time }] of turns.entries()) expect(off(town, date, time, times[index][1])).toBeLessThan(90);
    });

    it("reaches its main phases when the almanac says it does", () => {
        const phases = nextPhases(Date.parse("2027-01-01T00:00Z"));
        expect(phases.map(({ quarter }) => quarter)).toEqual([0, 1, 2, 3]);
        for (const [index, time] of ["2027-01-07T20:24Z", "2027-01-15T20:34Z", "2027-01-22T12:17Z", "2027-01-29T10:55Z"].entries()) {
            expect(Math.abs(phases[index].time - Date.parse(time))).toBeLessThan(3 * 60_000);
        }
    });

    it("is lit from the other side south of the equator", () => {
        const evening = Date.parse("2027-01-12T17:00Z");
        const [north, south] = [moonFace(evening, HELSINKI), moonFace(Date.parse("2027-01-12T10:00Z"), SYDNEY)];
        expect(north.lit).toBeCloseTo(0.2, 1);
        // The limb is counted anticlockwise from the top, so the right is past 180.
        expect(Math.sin((north.limb * Math.PI) / 180)).toBeLessThan(0);
        expect(Math.sin((south.limb * Math.PI) / 180)).toBeGreaterThan(0);
    });

    it("has a main phase's name for the whole of its day and half a day around it, and another between them", () => {
        const at = (time: string) => sky(TAMPERE).phase(Date.parse(time));
        // The full moon is on 22 January at 14.17 in Tampere.
        expect(at("2027-01-21T22:30Z")).toBe("full_moon");
        expect(at("2027-01-22T21:30Z")).toBe("full_moon");
        expect(at("2027-01-21T21:30Z")).toBe("waxing_gibbous");
        expect(at("2027-01-22T23:00Z")).toBe("full_moon");
        expect(at("2027-01-23T06:00Z")).toBe("waning_gibbous");
        // In Quito it is at 7.17, so the evening before is within the 12 hours.
        expect(sky(QUITO).phase(Date.parse("2027-01-22T00:30Z"))).toBe("full_moon");
        expect(sky(QUITO).phase(Date.parse("2027-01-22T00:00Z"))).toBe("waxing_gibbous");
    });
});

describe("a day of a time zone", () => {
    it.each([
        ["America/Santiago", "2027-09-05"],
        ["America/Havana", "2027-03-14"],
    ])("starts when the clock is changed, where %s skips its midnight", (name, date) => {
        const zone = new Zone(name);
        const start = zone.at(day(date));
        expect([zone.day(start - 1), zone.day(start)]).toEqual([day(date) - 1, day(date)]);
        expect(zone.at(day(date) + 1) - start).toBe(23 * HOUR);
    });

    it("is as long as its clock makes it", () => {
        const zone = new Zone("Europe/Helsinki");
        const length = (date: string) => (zone.at(day(date) + 1) - zone.at(day(date))) / HOUR;
        expect([length("2027-03-27"), length("2027-03-28"), length("2027-10-31")]).toEqual([24, 23, 25]);
        expect(zone.day(Date.parse("2027-03-27T21:59Z"))).toBe(day("2027-03-27"));
        expect(zone.day(Date.parse("2027-03-27T22:00Z"))).toBe(day("2027-03-28"));
        expect(new Date(zone.at(day("2027-03-28"), 12)).toISOString()).toBe("2027-03-28T09:00:00.000Z");
        expect(zone.year(Date.parse("2026-12-31T22:00Z"))).toBe(2027);
    });
});

describe("the year", () => {
    it("has every third day's light, as parts of the day", () => {
        const days = sky(UTSJOKI).year(2027);
        expect(days).toHaveLength(122);
        const midsummer = days.find((entry) => entry.day >= dayNumber(2027, 5, 21))!;
        expect(midsummer.light).toEqual([[0, 1]]);
        expect(days[0].light).toEqual([]);
        expect(days[0].twilight).toHaveLength(1);
    });

    it("counts what is up over midnight as two spans of a day", () => {
        expect(
            upSpans(
                [
                    { time: 2, up: false },
                    { time: 8, up: true },
                ],
                true,
                0,
                10,
            ),
        ).toEqual([
            [0, 2],
            [8, 10],
        ]);
        expect(upSpans([], true, 0, 10)).toEqual([[0, 10]]);
        expect(upSpans([], false, 0, 10)).toEqual([]);
    });
});
