/** Times, dates and numbers as the viewer reads them. */
import type { HomeAssistant } from "./hass";
import { Zone } from "./zone";

const formats = new Map<string, Intl.DateTimeFormat | Intl.NumberFormat>();

/** A formatter made once and kept, as making one costs far more than using it. */
function kept<T extends Intl.DateTimeFormat | Intl.NumberFormat>(key: string, make: () => T): T {
    let format = formats.get(key) as T | undefined;
    if (!format) {
        format = make();
        formats.set(key, format);
    }
    return format;
}

/** The viewer's language, time zone and clock. */
export class Viewer {
    public readonly zone: Zone;
    /** Whether the clock has 12 hours. */
    public readonly half: boolean;

    public constructor(
        public readonly language: string,
        hass: HomeAssistant,
    ) {
        this.zone = new Zone(hass.locale?.time_zone === "server" ? hass.config?.time_zone : undefined);
        const choice = hass.locale?.time_format;
        // "system" follows the browser's own locale, as Home Assistant itself does, not the language Home Assistant is in.
        const own = () => new Intl.DateTimeFormat(choice === "system" ? undefined : language, { hour: "numeric" }).resolvedOptions().hour12;
        this.half = choice === "12" || (choice !== "24" && own() === true);
    }

    private date(time: number, options: Intl.DateTimeFormatOptions): string {
        const all = { ...options, timeZone: this.zone.name };
        return kept(`${this.language} ${JSON.stringify(all)}`, () => new Intl.DateTimeFormat(this.language, all)).format(time);
    }

    /** "14.21" in Finnish, "2:21 PM" in English. The seconds are left out, as in Home Assistant's own times. */
    public clock(time: number | undefined): string {
        return time === undefined ? "–" : this.date(time, { hour: "numeric", minute: "2-digit", hourCycle: this.half ? "h12" : "h23" });
    }

    /** An hour on a chart's scale, "12" or "12 PM". A day's last hour is 24, or midnight again. */
    public hour(hour: number): string {
        if (!this.half) return String(hour);
        const format = kept(
            `hour ${this.language}`,
            () => new Intl.DateTimeFormat(this.language, { hour: "numeric", hourCycle: "h12", timeZone: "UTC" }),
        );
        return format.format(Date.UTC(2000, 0, 1, hour));
    }

    /** A date without its year, such as "7.1." */
    public day(time: number): string {
        return this.date(time, { day: "numeric", month: "numeric" });
    }

    public weekday(time: number): string {
        return this.date(time, { weekday: "short" });
    }

    /** The short names of the months, from January. */
    public months(): string[] {
        const format = kept(`month ${this.language}`, () => new Intl.DateTimeFormat(this.language, { month: "short", timeZone: "UTC" }));
        return Array.from({ length: 12 }, (_, month) => format.format(Date.UTC(2000, month, 15)));
    }

    /** A whole number, such as degrees. */
    public number(value: number): string {
        const whole = Math.round(value);
        // A rounded −0.3 is −0, which is written with its sign.
        return kept(`number ${this.language}`, () => new Intl.NumberFormat(this.language)).format(whole === 0 ? 0 : whole);
    }

    /** "46 %" in Finnish, "46%" in English. */
    public percent(share: number): string {
        const options = { style: "percent", maximumFractionDigits: 0 } as const;
        return kept(`percent ${this.language}`, () => new Intl.NumberFormat(this.language, options)).format(share);
    }
}
