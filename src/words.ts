/** What the card says of the sky, in the viewer's words. */
import type { Seen } from "./astronomy";
import type { Viewer } from "./format";
import { translate } from "./localize/localize";
import type { BodyName, PhaseName, Sky } from "./sky";
import { HOUR } from "./zone";

const DIRECTIONS = ["n", "ne", "e", "se", "s", "sw", "w", "nw"];

/** A thing of the sun's or the moon's in a tile: its name and its lines, the last of them only where there is room. */
export interface Facts {
    name: string;
    lines: string[];
    more: string;
}

/** What else the card shows, which decides what the tiles needn't repeat. */
export interface Around {
    day: boolean;
    compass: boolean;
    phases: boolean;
}

export class Words {
    public constructor(
        private readonly viewer: Viewer,
        private readonly sky: Sky,
        private readonly now: number,
    ) {}

    /** A text of the card's own, with each `{name}` in it replaced, so a translation can put the value where it reads right. */
    public readonly text = (key: string, values: Record<string, string> = {}): string =>
        translate(this.viewer.language, key).replace(/\{(\w+)\}/g, (match, name: string) => values[name] ?? match);

    public span(milliseconds: number): string {
        const total = Math.round(milliseconds / 60_000);
        const [hours, minutes] = [Math.floor(total / 60), total % 60];
        const values = { hours: String(hours), minutes: String(minutes) };
        return this.text(hours === 0 ? "duration.minutes" : minutes === 0 ? "duration.hours" : "duration.both", values);
    }

    /** How many calendar days ahead a moment is. */
    private daysTo(time: number): number {
        return this.sky.zone.day(time) - this.sky.zone.day(this.now);
    }

    /** A coming moment in short: its time today, with its weekday within a week, and its date alone after that. */
    public soon(time: number | undefined): string {
        if (time === undefined) return "–";
        const days = this.daysTo(time);
        if (days > 6) return this.viewer.day(time);
        return days === 0 ? this.viewer.clock(time) : `${this.viewer.weekday(time)} ${this.viewer.clock(time)}`;
    }

    /** The next rising or setting as a sentence. */
    public event(body: BodyName): string {
        return this.sentence(body, this.next(body));
    }

    /** The same with how soon it is, which tells the day too, when that is within one. */
    public countdown(body: BodyName): string {
        const time = this.next(body);
        if (time === undefined || time - this.now >= 24 * HOUR) return this.sentence(body, time);
        // Counted from minute to minute, as the clock shows both without their seconds.
        const minute = (moment: number) => Math.floor(moment / 60_000) * 60_000;
        return this.text("event.soon", { event: this.sentence(body, time, "today"), span: this.span(minute(time) - minute(this.now)) });
    }

    private next(body: BodyName): number | undefined {
        return this.sky.next(body, !this.sky.isUp(body, this.now), this.now);
    }

    private sentence(body: BodyName, time: number | undefined, when?: string): string {
        const key = `event.${body}_${this.sky.isUp(body, this.now) ? "sets" : "rises"}`;
        if (time === undefined) return this.text(key, { when: "–" });
        const days = this.daysTo(time);
        const values = { time: this.viewer.clock(time), day: this.viewer.weekday(time), date: this.viewer.day(time) };
        return this.text(key, { when: this.text(`when.${when ?? (days === 0 ? "today" : days > 6 ? "date" : "day")}`, values) });
    }

    /** The next rising or setting without the body's name. */
    public turn(body: BodyName, up: boolean): string {
        return this.text(up ? "event.rises" : "event.sets", { when: this.soon(this.sky.next(body, up, this.now)) });
    }

    public at({ height, direction }: Seen): string {
        return this.text("place.at", {
            height: this.viewer.number(Math.max(height, 0)),
            direction: this.text(`direction.${DIRECTIONS[Math.round(direction / 45) % 8]}`),
        });
    }

    /** Where a body is at a moment, by its name. */
    public where(body: BodyName, time: number): string {
        return this.sky.isUp(body, time)
            ? this.text(`place.${body}`, { at: this.at(this.sky.seen(body, time)) })
            : this.text(`place.${body}_down`);
    }

    private whereNow(body: BodyName): string {
        return this.sky.isUp(body, this.now)
            ? this.text("place.now", { at: this.at(this.sky.seen(body, this.now)) })
            : this.text("place.now_down");
    }

    public phase(name: PhaseName): string {
        return this.text(`phase.${name}`);
    }

    /** How long the sun is up on a day, or why it never sets or rises. */
    public dayLength(day: number): string {
        const { length, nightless } = this.sky.sunDay(day);
        return nightless ? this.text("sun.midnight_sun") : length === 0 ? this.text("sun.polar_night") : this.span(length);
    }

    /** From sunrise to sunset. */
    public daylight(day: number): string {
        const { rise, set, length, nightless } = this.sky.sunDay(day);
        if (nightless || length === 0) return this.text(nightless ? "sun.never_sets" : "sun.never_rises");
        // On the first and the last day of a midnight sun it only rises or only sets.
        if (rise === undefined || set === undefined) {
            const when = this.text("when.today", { time: this.viewer.clock(rise ?? set) });
            return this.text(set === undefined ? "event.rises" : "event.sets", { when });
        }
        return `${this.viewer.clock(rise)}–${this.viewer.clock(set)}`;
    }

    /** From dawn to dusk, or the one of them there is on the first and the last day of the nights that stay light. */
    private twilight(day: number): string {
        const { dawn, dusk, nightless, twilit } = this.sky.sunDay(day);
        if (twilit && !nightless) return this.text("sun.twilight_all_night");
        if (nightless || (dawn === undefined && dusk === undefined)) return this.text("sun.no_twilight");
        const key = dusk === undefined ? "twilight_from" : dawn === undefined ? "twilight_to" : "twilight";
        return this.text(`sun.${key}`, { from: this.viewer.clock(dawn), to: this.viewer.clock(dusk) });
    }

    public sun(around: Around): Facts {
        const day = this.sky.zone.day(this.now);
        const { top, length } = this.sky.sunDay(day);
        const minutes = Math.round((length - this.sky.sunDay(day - 1).length) / 60_000);
        const change = this.text(`sun.${minutes === 0 ? "same" : minutes > 0 ? "longer" : "shorter"}`, {
            minutes: String(Math.abs(minutes)),
        });
        const highest = this.text("sun.highest", { height: this.viewer.number(top) });
        return {
            name: this.dayLength(day),
            lines: [around.day ? change : this.daylight(day), around.compass ? this.whereNow("sun") : highest, this.twilight(day)],
            more: around.compass ? highest : around.day ? this.daylight(day) : change,
        };
    }

    public lit(share: number): string {
        return this.text("moon.lit", { percent: this.viewer.percent(share) });
    }

    public moon(around: Around): Facts {
        const up = this.sky.isUp("moon", this.now);
        const lit = this.lit(this.sky.face(this.now).lit);
        const main = this.sky.phases(this.now).find(({ quarter }) => quarter % 2 === 0);
        const next = main ? `${this.phase(main.quarter === 0 ? "new_moon" : "full_moon")} ${this.viewer.day(main.time)}` : "";
        return {
            name: this.phase(this.sky.phase(this.now)),
            lines: [this.turn("moon", !up), this.turn("moon", up), around.compass ? this.whereNow("moon") : around.phases ? lit : next],
            more: around.compass || !around.phases ? lit : next,
        };
    }
}
