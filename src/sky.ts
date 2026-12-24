/**
 * What the card tells of the sky over a home: each calendar day's sun and moon, when either next rises or sets, the
 * phases by their names, and a year's days for its chart. What is slow to work out is kept, as the card asks for it again
 * every minute.
 */
import { age, crossings, moon, moonFace, moonHeight, nextPhases, seen, sun, sunHeight, twilightHeight } from "./astronomy";
import type { Crossing, Face, Phase, Place, Seen } from "./astronomy";
import { DAY, HOUR, dayNumber } from "./zone";
import type { Zone } from "./zone";

export type BodyName = "sun" | "moon";
export type Light = "day" | "twilight" | "night";

/** The eight phases in their order, by the names Home Assistant has for them. */
export const PHASES = [
    "new_moon",
    "waxing_crescent",
    "first_quarter",
    "waxing_gibbous",
    "full_moon",
    "waning_gibbous",
    "last_quarter",
    "waning_crescent",
] as const;
export type PhaseName = (typeof PHASES)[number];

/** A calendar day's sun, by the hours on both sides of its highest point. A sunset after midnight is still that day's. */
export interface SunDay {
    dawn?: number;
    rise?: number;
    set?: number;
    dusk?: number;
    /** Its greatest height. */
    top: number;
    /** How long it is up. All of a day in the midnight sun, nothing in the polar night. */
    length: number;
    /** Whether it is up, or its twilight lasts, at the day's darkest moment. */
    nightless: boolean;
    twilit: boolean;
}

/** A calendar day's risings and settings, for the charts that run from midnight to midnight. */
export interface DayTurns {
    sun: Crossing[];
    twilight: Crossing[];
    moon: Crossing[];
}

/** A point of a day's chart: a moment and both heights. */
export interface Point {
    time: number;
    sun: Seen;
    moon: Seen;
}

/** A day of the year's chart: when it is light and when the twilights last, as shares of the day from its midnight. */
export interface YearDay {
    day: number;
    light: Array<[number, number]>;
    twilight: Array<[number, number]>;
}

/** When something is up between two times, from its turns there and whether it is up at first. */
export function upSpans(turns: Crossing[], upFirst: boolean, start: number, end: number): Array<[number, number]> {
    const spans: Array<[number, number]> = [];
    let from = upFirst ? start : undefined;
    for (const { time, up } of turns) {
        if (up) from = time;
        else if (from !== undefined) {
            spans.push([from, time]);
            from = undefined;
        }
    }
    return from === undefined ? spans : [...spans, [from, end]];
}

/** The parts of a day's chart. */
const POINTS = 144;
/** The days a bar of the year's chart stands for. */
export const YEAR_STEP = 3;
/** How far ahead the next rising or setting is looked for: through a polar night, and through the moon's fortnights. */
const AHEAD: Record<BodyName, number> = { sun: 200, moon: 30 };
/** The most days kept. */
const KEPT = 400;

export class Sky {
    private readonly heights: Record<BodyName | "twilight", (time: number) => number>;
    private readonly kept = new Map<string, unknown>();
    private readonly nexts = new Map<string, { from: number; time?: number }>();
    private ahead?: { from: number; phases: Phase[] };

    public constructor(
        public readonly place: Place,
        public readonly zone: Zone,
    ) {
        this.heights = { sun: sunHeight(place), twilight: twilightHeight(place), moon: moonHeight(place) };
    }

    private once<T>(key: string, make: () => T): T {
        if (!this.kept.has(key)) {
            if (this.kept.size >= KEPT) this.kept.clear();
            this.kept.set(key, make());
        }
        return this.kept.get(key) as T;
    }

    public seen(body: BodyName, time: number): Seen {
        return seen(body === "sun" ? sun : moon, time, this.place);
    }

    public isUp(body: BodyName, time: number): boolean {
        return this.heights[body](time) >= 0;
    }

    public light(time: number): Light {
        return this.isUp("sun", time) ? "day" : this.heights.twilight(time) >= 0 ? "twilight" : "night";
    }

    public face(time: number): Face {
        return moonFace(time, this.place);
    }

    /** When a body next rises, or sets. */
    public next(body: BodyName, up: boolean, time: number): number | undefined {
        const key = `${body} ${up}`;
        const last = this.nexts.get(key);
        if (last && last.from <= time && (last.time === undefined ? time - last.from < DAY : last.time > time)) return last.time;
        let found: number | undefined;
        for (let day = 0; day < AHEAD[body] && found === undefined; day++) {
            const from = time + day * DAY;
            found = crossings(this.heights[body], from, from + DAY).find((crossing) => crossing.up === up)?.time;
        }
        this.nexts.set(key, { from: time, time: found });
        return found;
    }

    public turns(day: number): DayTurns {
        return this.once(`turns ${day}`, () => {
            const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
            const of = (name: BodyName | "twilight") => crossings(this.heights[name], start, end);
            return { sun: of("sun"), twilight: of("twilight"), moon: of("moon") };
        });
    }

    public sunDay(day: number): SunDay {
        return this.once(`sun ${day}`, () => {
            const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
            let noon = start;
            let top = -90;
            for (let time = start; time < end; time += HOUR / 15) {
                const { height } = this.seen("sun", time);
                if (height > top) [noon, top] = [time, height];
            }
            const around = (name: "sun" | "twilight") => {
                const height = this.heights[name];
                return {
                    from: crossings(height, noon - DAY / 2, noon)
                        .filter(({ up }) => up)
                        .at(-1)?.time,
                    to: crossings(height, noon, noon + DAY / 2).find(({ up }) => !up)?.time,
                    day: height(noon) >= 0,
                };
            };
            const [light, twilight] = [around("sun"), around("twilight")];
            const lasts = light.day ? (light.to ?? noon + DAY / 2) - (light.from ?? noon - DAY / 2) : 0;
            return {
                dawn: twilight.from,
                rise: light.from,
                set: light.to,
                dusk: twilight.to,
                top,
                length: lasts,
                nightless: light.day && light.from === undefined && light.to === undefined,
                twilit: twilight.day && twilight.from === undefined && twilight.to === undefined,
            };
        });
    }

    /** Both bodies through a calendar day, from its midnight to the next. */
    public points(day: number): Point[] {
        return this.once(`points ${day}`, () => {
            const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
            return Array.from({ length: POINTS + 1 }, (_, index) => {
                const time = start + ((end - start) * index) / POINTS;
                return { time, sun: this.seen("sun", time), moon: this.seen("moon", time) };
            });
        });
    }

    /** The sun's way over the horizon on the year's longest and shortest day. */
    public solstices(year: number): Point[][] {
        return [this.points(dayNumber(year, 5, 21)), this.points(dayNumber(year, 11, 21))];
    }

    /** The next four main phases, one of each. */
    public phases(time: number): Phase[] {
        if (!this.ahead || this.ahead.from > time || (this.ahead.phases[0]?.time ?? 0) <= time) {
            this.ahead = { from: time, phases: nextPhases(time) };
        }
        return this.ahead.phases;
    }

    /**
     * The phase by its name. One of the four main phases names the calendar day it falls on and the 12 hours on both sides
     * of it, and what is between them has the other four.
     */
    public phase(time: number): PhaseName {
        const day = this.zone.day(time);
        const from = Math.min(this.zone.at(day), time - DAY / 2);
        const to = Math.max(this.zone.at(day + 1), time + DAY / 2);
        const main = this.once(`main ${Math.floor(from / HOUR)}`, () => nextPhases(Math.floor(from / HOUR) * HOUR)).find(
            (phase) => phase.time >= from && phase.time < to,
        );
        return PHASES[main ? main.quarter * 2 : Math.floor(age(time) / 90) * 2 + 1];
    }

    /** The days of a year, every third of them. */
    public year(year: number): YearDay[] {
        return this.once(`year ${year}`, () => {
            const days: YearDay[] = [];
            for (let day = dayNumber(year, 0, 1); day < dayNumber(year + 1, 0, 1); day += YEAR_STEP) {
                const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
                const spans = (name: "sun" | "twilight") => {
                    const height = this.heights[name];
                    const up = upSpans(crossings(height, start, end, HOUR / 2), height(start) >= 0, start, end);
                    return up.map((span) => span.map((time) => (time - start) / (end - start)) as [number, number]);
                };
                days.push({ day, light: spans("sun"), twilight: spans("twilight") });
            }
            return days;
        });
    }
}
