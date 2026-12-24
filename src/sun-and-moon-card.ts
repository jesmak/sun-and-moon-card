/**
 * A dashboard card for the sun and the moon: their ways through the day as a chart or as bars, the sky from above, the
 * day's length, the moon as it stands in the sky and its next phases. Each part can be left out, and the card's height
 * follows from the parts there are (src/size.ts). The line layout is a single row that opens the whole card over it.
 *
 * Everything is worked out in the browser from the home's place (src/astronomy.ts), so the card needs no entities. What
 * it makes of that is in src/sky.ts, and the words for it in src/words.ts.
 */
import { LitElement, html, nothing } from "lit";
import type { CSSResultGroup, PropertyValues, SVGTemplateResult, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { Face } from "./astronomy";
import { CARD_VERSION, TICK_MS } from "./const";
import { compass, dayBar, dayChart, moonPicture, phaseFace, yearChart } from "./draw";
import "./editor";
import { Viewer } from "./format";
import type { HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import {
    lineRest,
    lookDialog,
    lookHeader,
    lookLine,
    lookMessage,
    lookPills,
    lookPlot,
    lookTip,
    measureLine,
    placeDialog,
    problem,
} from "./look";
import type { LineFit, LinePart } from "./look";
import { COMPASS, sizeOf, turnsToYear, untitled } from "./size";
import type { PartName, Size } from "./size";
import { PHASES, Sky, YEAR_STEP, upSpans } from "./sky";
import type { BodyName, Light, PhaseName } from "./sky";
import { styles } from "./styles";
import { checkOptions, has, iconModeOf, optionsOf } from "./types";
import type { Options, SunAndMoonCardConfig } from "./types";
import { Words } from "./words";
import type { Facts } from "./words";
import { HOUR, dayNumber } from "./zone";

console.info(
    `%c  SUN-AND-MOON-CARD \n%c  ${CARD_VERSION}    `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray",
);

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

const registry = window as unknown as { customCards?: CardRegistration[] };
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
    type: "sun-and-moon-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/sun-and-moon-card",
    preview: true,
});

/** The least width of each layout in a sections view's columns. The full one's texts need a whole section. */
const MIN_COLUMNS: Record<Options["layout"], number> = { full: 12, line: 9 };

/** Under this card width the padding is 12 px, as on every card. */
const NARROW_PX = 400;
/** Under this inner width a line says "Sets 15:09" for "Sun sets at 15:09", whose time would be cut. */
const TIGHT_LINE_PX = 270;
/** The bars' pictures and the gap after them. */
const BAR_PICTURE_PX = 28;
/** The compass takes at most this share of the card beside the tiles, and a little less on a narrow card. */
const COMPASS_SHARE = { wide: 0.5, narrow: 0.46 };

const LIGHT_ICONS: Record<Light, string> = { day: "mdi:weather-sunny", twilight: "mdi:weather-sunset", night: "mdi:weather-night" };

const PHASE_ICONS: Record<PhaseName, string> = {
    new_moon: "mdi:moon-new",
    waxing_crescent: "mdi:moon-waxing-crescent",
    first_quarter: "mdi:moon-first-quarter",
    waxing_gibbous: "mdi:moon-waxing-gibbous",
    full_moon: "mdi:moon-full",
    waning_gibbous: "mdi:moon-waning-gibbous",
    last_quarter: "mdi:moon-last-quarter",
    waning_crescent: "mdi:moon-waning-crescent",
};

/** The moon's icon. South of the equator it is lit from the other side, so there a growing moon looks like a waning one. */
const phaseIcon = (phase: PhaseName, south: boolean): string =>
    PHASE_ICONS[south ? PHASES[(PHASES.length - PHASES.indexOf(phase)) % PHASES.length] : phase];

/** The drawings a pointer reads. */
type Plot = "chart" | "sun" | "moon";

/** What one arrow key moves by on a day's drawing and on the year's, as shares of their widths. */
const KEY_STEP = { day: 1 / 48, year: 1 / 52 };

@customElement("sun-and-moon-card")
export class SunAndMoonCard extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config?: Options;
    /** Whether the chart shows the year. */
    @state() private yearly = false;
    /** What a pointer or the arrow keys are at: a drawing, and how far along it. */
    @state() private pointed?: { plot: Plot; share: number };
    /** The room inside the card's padding, as last measured. */
    @state() private width = 0;
    @state() private narrow = false;
    @state() private fit: LineFit = { rest: "words", label: true };
    private sky?: Sky;
    private viewer?: Viewer;
    private now = Date.now();
    private ticker?: ReturnType<typeof setInterval>;
    /** The whole card a line has open in its dialog. */
    private inner?: SunAndMoonCard;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measure());
    /** The ha-card the observer follows. The host is inline, so its own box never changes size for an observer. */
    private observed?: Element;

    public static getConfigElement(): HTMLElement {
        return document.createElement("sun-and-moon-card-editor");
    }

    public static getStubConfig(): Record<string, unknown> {
        return {};
    }

    public setConfig(config: SunAndMoonCardConfig): void {
        checkOptions(config);
        this.config = optionsOf(config);
    }

    public getCardSize(): number {
        return this.config ? Math.ceil(sizeOf(this.config).height / 50) : 1;
    }

    /** The rows follow from the options, so the layout tab can't change them. */
    public getGridOptions(): Record<string, number> {
        const config = this.config ?? optionsOf({ type: "" });
        const { rows } = sizeOf(config);
        return { columns: 12, min_columns: MIN_COLUMNS[config.layout], max_columns: 12, rows, min_rows: rows, max_rows: rows };
    }

    // ---- The card's life ----

    public connectedCallback(): void {
        super.connectedCallback();
        this.ticker = setInterval(this.tick, TICK_MS);
        document.addEventListener("visibilitychange", this.tick);
        // The line's texts are measured in the font, which can arrive after the card.
        void document.fonts?.ready.then(() => this.requestUpdate());
        this.requestUpdate();
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        clearInterval(this.ticker);
        document.removeEventListener("visibilitychange", this.tick);
        this.resizes?.disconnect();
        this.observed = undefined;
        this.stopFollowing();
        // Off the page a dialog keeps its open attribute, and would come back open but no longer placed over the card.
        this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]")?.close();
    }

    /** A page out of sight slows its timers down, so the card catches up when it is seen again. */
    private readonly tick = (): void => {
        if (document.visibilityState !== "hidden") this.requestUpdate();
    };

    /** Home Assistant hands the card every state change in the house, and none of them moves the sun. */
    protected shouldUpdate(changed: PropertyValues): boolean {
        const previous = changed.get("hass") as HomeAssistant | undefined;
        if (!previous || changed.size > 1 || !this.observed) return true;
        return (["locale", "language", "config", "themes"] as const).some((key) => previous[key] !== this.hass?.[key]);
    }

    protected willUpdate(changed: PropertyValues): void {
        this.now = Date.now();
        const { hass } = this;
        if (!hass) return;
        const previous = changed.get("hass") as HomeAssistant | undefined;
        if (
            this.viewer &&
            (!changed.has("hass") ||
                (previous?.locale === hass.locale && previous?.config === hass.config && previous?.language === hass.language))
        ) {
            return;
        }
        this.viewer = new Viewer(hass.locale?.language ?? hass.language ?? browserLanguage(), hass);
        const { latitude, longitude, elevation } = hass.config ?? {};
        this.sky =
            typeof latitude === "number" && typeof longitude === "number"
                ? new Sky({ latitude, longitude, elevation: elevation ?? 0 }, this.viewer.zone)
                : undefined;
    }

    protected updated(changed: PropertyValues): void {
        const card = this.renderRoot.querySelector("ha-card") ?? undefined;
        if (card !== this.observed) {
            this.resizes?.disconnect();
            if (card) this.resizes?.observe(card, { box: "border-box" });
            this.observed = card;
        }
        if (this.inner && changed.has("hass")) this.inner.hass = this.hass;
        this.measure();
    }

    /** Reads the card's room, and how much of a line's texts fits. A change draws the card again. */
    private measure(): void {
        const card = this.observed as HTMLElement | undefined;
        if (!card?.clientWidth) return;
        const narrow = card.offsetWidth < NARROW_PX;
        this.narrow = narrow;
        this.width = card.clientWidth - 2 * (narrow ? 12 : 16);
        if (this.config?.layout === "line") {
            const fit = measureLine(this.renderRoot, this.fit);
            if (fit.rest !== this.fit.rest) this.fit = fit;
        }
    }

    // ---- The card ----

    protected render(): TemplateResult | typeof nothing {
        const { config, hass, sky, viewer } = this;
        if (!config || !hass || !viewer) return nothing;
        const size = sizeOf(config);
        const line = config.layout === "line";
        const words = sky && new Words(viewer, sky, this.now);
        const message = !words
            ? problem("unavailable", translate(viewer.language, "common.no_place"), { beside: size.rows === 1 })
            : !line && size.parts.length === 0
              ? problem("setup", translate(viewer.language, "common.nothing_shown"), { beside: true })
              : undefined;
        const classes = [
            line ? "look-line line" : "",
            this.narrow ? "narrow" : "",
            hass.themes?.darkMode ? "dark" : "",
            `look-fit-${this.fit.rest}`,
        ];
        return html`<ha-card class=${classes.filter(Boolean).join(" ")} style="height: ${size.height}px; gap: ${line ? 10 : size.gap}px">
            ${message && !line && config.show_header ? this.bareHeader() : nothing}
            ${message ?? (line ? this.line(words!) : size.parts.map(({ name }) => this.draw(name, size, words!)))}
        </ha-card>`;
    }

    private draw(name: PartName, size: Size, words: Words): TemplateResult {
        const config = this.config!;
        const around = { day: config.show_day, compass: config.show_compass, phases: config.show_phases };
        switch (name) {
            case "header":
                return this.header(words);
            case "chart":
                return this.chart(size, words);
            case "bars":
                return html`<div class="bars">
                    ${has(config, "sun") ? this.bar("sun", html`<ha-icon icon="mdi:white-balance-sunny"></ha-icon>`, words) : nothing}
                    ${has(config, "moon") ? this.bar("moon", moonPicture(18, this.sky!.face(this.now), "bar-moon-face"), words) : nothing}
                </div>`;
            case "compass":
                return this.compass(words);
            case "tiles":
                return html`<div class="two">${this.tile("sun", words.sun(around))}${this.tile("moon", words.moon(around))}</div>`;
            case "sun":
            case "moon":
                return this.wideTile(name, name === "sun" ? words.sun(around) : words.moon(around));
            case "large_moon":
                return this.largeMoon(words);
            case "phases":
                return this.phases(words);
        }
    }

    // ---- The header ----

    /** The title, or nothing on a card that has none. */
    private titleText(): string {
        const { title, bodies } = this.config!;
        return title === undefined ? translate(this.viewer!.language, `title.${bodies}`) : String(title).trim();
    }

    /** The icon and the title alone, over a problem. */
    private bareHeader(): TemplateResult | typeof nothing {
        const [disc, title] = [this.disc(), this.titleText()];
        if (disc === nothing && !title) return nothing;
        return html`<div class="look-header bare">
            ${disc}
            <div class="look-title" title=${title}>${title}</div>
        </div>`;
    }

    /** The body the header and the line tell of: the sun, or the moon on a card of the moon alone. */
    private subject(): BodyName {
        return has(this.config!, "sun") ? "sun" : "moon";
    }

    /** The colour of the header's state: the day, the twilight and the night, or the moon's own. */
    private tone(): string {
        return !this.sky ? "" : this.subject() === "moon" ? "moon" : this.sky.light(this.now);
    }

    private disc(): TemplateResult | typeof nothing {
        const config = this.config!;
        const custom = iconModeOf(config) === "custom";
        if (custom && !config.icon) return nothing;
        const picture = custom
            ? html`<ha-icon icon=${config.icon!}></ha-icon>`
            : this.subject() === "moon" && this.sky
              ? moonPicture(20, this.sky.face(this.now), "header-moon")
              : html`<ha-icon icon=${LIGHT_ICONS[this.sky?.light(this.now) ?? (this.subject() === "sun" ? "day" : "night")]}></ha-icon>`;
        return html`<span class="look-disc ${config.icon_color && this.sky ? `tone ${this.tone()}` : ""}">${picture}</span>`;
    }

    private header(words: Words): TemplateResult {
        const config = this.config!;
        const subject = this.subject();
        const next = words.countdown(subject);
        const status =
            subject === "sun" ? `light.${this.sky!.light(this.now)}` : `moon.${this.sky!.isUp("moon", this.now) ? "up" : "down"}`;
        const alone = untitled(config);
        const main = alone ? words.event(subject) : this.titleText();
        // The next event alone needs a narrow card's whole width, and the icon tells of the state too.
        const pill = alone && this.narrow ? nothing : html`<span class="status tone ${this.tone()}">${words.text(status)}</span>`;
        return html`<div class=${alone ? "untitled" : ""}>
            <div class="look-header">
                ${this.disc()}
                <div class="look-title" title=${main}>${main}</div>
                ${pill}
            </div>
            ${alone ? nothing : html`<div class="look-sub" title=${next}>${next}</div>`}
        </div>`;
    }

    // ---- The day and the year ----

    private readonly times = (body: BodyName, day: number) =>
        this.sky!.turns(day)[body].map(({ time }) => ({ time, text: this.viewer!.clock(time) }));

    private chart({ plot }: Size, words: Words): TemplateResult {
        const config = this.config!;
        const [sky, viewer] = [this.sky!, this.viewer!];
        const turns = turnsToYear(config);
        const yearly = turns && this.yearly;
        const width = Math.max(0, this.width - 2);
        const day = sky.zone.day(this.now);
        const face = () => sky.face(this.now);
        const pointed = this.pointed?.plot === "chart" ? this.pointed.share : undefined;
        const pick = (value: boolean) => () => {
            this.yearly = value;
            this.pointed = undefined;
        };
        const pill = (value: boolean, key: string) =>
            html`<button
                type="button"
                class="look-pill ${yearly === value ? "on" : ""}"
                aria-pressed=${yearly === value ? "true" : "false"}
                @click=${pick(value)}
            >
                ${words.text(key)}
            </button>`;
        let drawing: SVGTemplateResult | typeof nothing = nothing;
        if (width && yearly) {
            const hour = (this.now - sky.zone.at(day)) / HOUR;
            const hours = [6, 12, 18].map((value) => viewer.hour(value));
            const at = pointed === undefined ? undefined : this.yearDay(pointed);
            drawing = yearChart(sky.year(sky.zone.year(this.now)), { day, hour }, hours, width, plot, at);
        } else if (width) {
            const points = sky.points(day);
            drawing = dayChart(
                {
                    points,
                    now: { time: this.now, sun: sky.seen("sun", this.now).height, moon: sky.seen("moon", this.now).height, face: face() },
                    times: { sun: this.times("sun", day), moon: this.times("moon", day) },
                    bodies: { sun: has(config, "sun"), moon: has(config, "moon") },
                    pointed: pointed === undefined ? undefined : this.dayTime(pointed),
                },
                width,
                plot,
            );
        }
        return html`<div>
            ${turns ? html`<div class="look-pills">${pill(false, "chart.day")}${pill(true, "chart.year")}</div>` : nothing}
            ${this.readable(
                "chart",
                words.text(yearly ? "chart.year_label" : "chart.day_label"),
                html`<div class="look-plot" style="height: ${plot + 2}px">${drawing}</div>`,
                words,
            )}
            <div class="axis" aria-hidden="true">${yearly ? this.monthAxis() : this.hourAxis(day)}</div>
        </div>`;
    }

    private hourAxis(day: number): TemplateResult[] {
        const { zone } = this.sky!;
        const [start, end] = [zone.at(day), zone.at(day + 1)];
        // The hours of a 12-hour clock are longer to write.
        const step = this.narrow && this.viewer!.half ? 6 : 4;
        return Array.from({ length: 24 / step + 1 }, (_, index) => index * step).map((hour) => {
            // On the day the clock is changed an hour isn't at its usual place.
            const share = ((zone.at(day, hour) - start) / (end - start)) * 100;
            return html`<span class=${hour === 0 ? "first" : hour === 24 ? "last" : ""} style="left: ${share}%"
                >${this.viewer!.hour(hour)}</span
            >`;
        });
    }

    private monthAxis(): Array<TemplateResult | typeof nothing> {
        return this.viewer!.months().map((name, month) =>
            month % 2 === 0 ? html`<span style="left: ${((month + 0.5) / 12) * 100}%">${name}</span>` : nothing,
        );
    }

    private bar(body: BodyName, picture: TemplateResult | SVGTemplateResult, words: Words): TemplateResult {
        const sky = this.sky!;
        const day = sky.zone.day(this.now);
        const points = sky.points(day);
        const turns = sky.turns(day);
        const [start, end] = [points[0].time, points[points.length - 1].time];
        const up = body === "moon" ? upSpans(turns.moon, sky.isUp("moon", start), start, end) : [];
        const twilight = body === "sun" ? turns.twilight.map(({ time }) => ({ time, text: this.viewer!.clock(time), minor: true })) : [];
        const width = this.width - BAR_PICTURE_PX;
        const pointed = this.pointed?.plot === body ? this.dayTime(this.pointed.share) : undefined;
        return html`${picture}${this.readable(
            body,
            words.text(`title.${body}`),
            width > 0 ? dayBar(body, points, up, [...this.times(body, day), ...twilight], this.now, width, pointed) : nothing,
            words,
        )}`;
    }

    // ---- Reading a drawing ----

    /** A drawing whose values show in a tooltip for a pointer, a finger and the arrow keys. */
    private readable(plot: Plot, name: string, drawing: unknown, words: Words): TemplateResult {
        const share = this.pointed?.plot === plot ? this.pointed.share : undefined;
        const lines = share === undefined ? [] : this.read(plot, share, words);
        const point = (event: PointerEvent) => {
            const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
            if (box.width) this.pointed = { plot, share: Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) };
        };
        const clear = () => (this.pointed = undefined);
        const leave = (event: PointerEvent) => {
            // A finger lifted leaves its values to be read, until the drawing loses its focus. One that scrolls the page is
            // cancelled instead.
            if (event.pointerType !== "touch") clear();
        };
        const key = (event: KeyboardEvent) => {
            const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
            if (!by) return;
            event.preventDefault();
            const yearly = plot === "chart" && this.yearly && turnsToYear(this.config!);
            const from = share ?? this.shareNow(yearly);
            this.pointed = { plot, share: Math.min(Math.max(from + by * (yearly ? KEY_STEP.year : KEY_STEP.day), 0), 1) };
        };
        return html`<div
            class="readable ${plot}"
            tabindex="0"
            role="img"
            aria-label=${[name, ...lines].join(", ")}
            @pointerdown=${point}
            @pointermove=${point}
            @pointerleave=${leave}
            @pointercancel=${clear}
            @blur=${clear}
            @keydown=${key}
        >
            ${drawing}
            ${
                share === undefined
                    ? nothing
                    : html`<div class="look-tip" style="left: ${share * 100}%; transform: translateX(${-share * 100}%)">
                          ${lines.map((line, index) => (index ? html`<div>${line}</div>` : html`<b>${line}</b>`))}
                      </div>`
            }
        </div>`;
    }

    private shareNow(yearly: boolean): number {
        const { zone } = this.sky!;
        const day = zone.day(this.now);
        if (!yearly) return (this.now - zone.at(day)) / (zone.at(day + 1) - zone.at(day));
        const year = zone.year(this.now);
        return (day - dayNumber(year, 0, 1)) / this.yearDays();
    }

    /** The days the year's chart is as wide as. Its last column may reach past the year's end. */
    private yearDays(): number {
        return this.sky!.year(this.sky!.zone.year(this.now)).length * YEAR_STEP;
    }

    private dayTime(share: number): number {
        const { zone } = this.sky!;
        const day = zone.day(this.now);
        return zone.at(day) + share * (zone.at(day + 1) - zone.at(day));
    }

    private yearDay(share: number): number {
        const year = this.sky!.zone.year(this.now);
        return Math.min(dayNumber(year, 0, 1) + Math.floor(share * this.yearDays()), dayNumber(year, 11, 31));
    }

    /** What a drawing tells at a point: its moment and where the bodies are, or a day of the year and how long it is light. */
    private read(plot: Plot, share: number, words: Words): string[] {
        const config = this.config!;
        if (plot === "chart" && this.yearly && turnsToYear(config)) {
            const day = this.yearDay(share);
            const [length, daylight] = [words.dayLength(day), words.daylight(day)];
            return [this.viewer!.day(this.sky!.zone.at(day, 12)), daylight, length];
        }
        const time = this.dayTime(share);
        const bodies = (["sun", "moon"] as const).filter((body) => (plot === "chart" ? has(config, body) : plot === body));
        return [this.viewer!.clock(time), ...bodies.map((body) => words.where(body, time))];
    }

    // ---- The compass, the tiles and the moon ----

    private compass(words: Words): TemplateResult {
        const config = this.config!;
        const sky = this.sky!;
        const around = { day: config.show_day, compass: true, phases: config.show_phases };
        const bodies = { sun: has(config, "sun"), moon: has(config, "moon") };
        const tiles = [
            ...(bodies.sun && config.show_sun ? ["sun" as const] : []),
            ...(bodies.moon && config.show_moon && config.moon_size === "small" ? ["moon" as const] : []),
        ];
        const share = this.narrow ? COMPASS_SHARE.narrow : COMPASS_SHARE.wide;
        const size = tiles.length ? Math.min(COMPASS, Math.floor(this.width * share)) : COMPASS;
        const name = [
            words.text("chart.compass_label"),
            ...(["sun", "moon"] as const).filter((body) => bodies[body]).map((body) => words.where(body, this.now)),
        ];
        return html`<div class="overhead ${tiles.length ? "" : "alone"}">
            <div role="img" aria-label=${name.join(", ")} title=${name.slice(1).join("\n")}>
                ${
                    size > 40
                        ? compass(
                              {
                                  points: sky.points(sky.zone.day(this.now)),
                                  solstices: bodies.sun ? sky.solstices(sky.zone.year(this.now)) : [],
                                  now: { sun: sky.seen("sun", this.now), moon: sky.seen("moon", this.now), face: sky.face(this.now) },
                                  bodies,
                                  letters: words.text("direction.letters").split(" "),
                              },
                              size,
                          )
                        : nothing
                }
            </div>
            ${
                tiles.length
                    ? html`<div class="side">
                          ${tiles.map((body) => this.tile(body, body === "sun" ? words.sun(around) : words.moon(around), tiles.length === 1))}
                      </div>`
                    : nothing
            }
        </div>`;
    }

    private tileHead(body: BodyName, name: string): TemplateResult {
        return html`<div class="head">
            ${body === "sun" ? html`<ha-icon icon="mdi:white-balance-sunny"></ha-icon>` : moonPicture(20, this.sky!.face(this.now), "tile-moon")}
            <b title=${name}>${name}</b>
        </div>`;
    }

    private tile(body: BodyName, { name, lines, more }: Facts, whole = false): TemplateResult {
        return html`<div class="tile">${this.tileHead(body, name)}${[...lines, ...(whole ? [more] : [])].map(textLine)}</div>`;
    }

    private wideTile(body: BodyName, { name, lines }: Facts): TemplateResult {
        return html`<div class="tile wide">${this.tileHead(body, name)}${lines.map(textLine)}</div>`;
    }

    private largeMoon(words: Words): TemplateResult {
        const sky = this.sky!;
        const face: Face = sky.face(this.now);
        const up = sky.isUp("moon", this.now);
        const name = words.phase(sky.phase(this.now));
        const lit = words.lit(face.lit);
        return html`<div class="tile large">
            ${moonPicture(72, face, "large-moon")}
            <div class="about">
                <div class="name" title=${name}>${name}</div>
                ${textLine(up ? `${lit}, ${words.at(sky.seen("moon", this.now))}` : lit)}${textLine(words.turn("moon", !up))}
            </div>
        </div>`;
    }

    /** Whether the home is south of the equator. */
    private get south(): boolean {
        return this.sky!.place.latitude < 0;
    }

    private phases(words: Words): TemplateResult {
        return html`<div class="phases">
            ${this.sky!.phases(this.now).map(({ quarter, time }) => {
                const name = words.phase(PHASES[quarter * 2]);
                return html`<div title=${name}>
                    ${moonPicture(26, phaseFace(quarter, this.south), `phase-${quarter}`)}
                    <span aria-label="${name} ${this.viewer!.day(time)}">${this.viewer!.day(time)}</span>
                </div>`;
            })}
        </div>`;
    }

    // ---- The line and the whole card it opens ----

    private line(words: Words): TemplateResult {
        const sky = this.sky!;
        const phase = sky.phase(this.now);
        const alone = this.subject() === "moon";
        const event = alone ? words.phase(phase) : words.event("sun");
        const tight = !alone && this.width > 0 && this.width < TIGHT_LINE_PX;
        const main = tight ? words.turn("sun", !sky.isUp("sun", this.now)) : event;
        const moonUp = sky.isUp("moon", this.now);
        const rest: LinePart[] = alone
            ? [{ long: words.turn("moon", !moonUp) }]
            : has(this.config!, "moon")
              ? [{ icon: phaseIcon(phase, this.south), title: words.phase(phase) }, { long: words.phase(phase) }]
              : [{ long: words.dayLength(sky.zone.day(this.now)) }];
        return html`<button class="cover" aria-haspopup="dialog" aria-label=${event} title=${event} @click=${this.openWhole}></button>
            ${this.disc()}
            <span class="look-line-main">${main}</span>
            ${lineRest(rest, this.fit)}
            <dialog class="look-dialog" @click=${this.dialogClicked} @close=${this.dialogClosed}></dialog>`;
    }

    private readonly openWhole = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog");
        if (!dialog || dialog.open || !this.config) return;
        const inner = document.createElement("sun-and-moon-card") as SunAndMoonCard;
        inner.toggleAttribute("in-dialog", true);
        inner.setConfig({ ...this.config, layout: "full" });
        inner.hass = this.hass;
        this.inner = inner;
        dialog.replaceChildren(inner);
        dialog.showModal();
        this.place();
        window.addEventListener("resize", this.place);
        window.addEventListener("scroll", this.place, true);
        void inner.updateComplete.then(this.place);
    };

    /** Over the card, where it stays through scrolls and resizes. */
    private readonly place = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]");
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (dialog && card) placeDialog(dialog, card);
    };

    private stopFollowing(): void {
        window.removeEventListener("resize", this.place);
        window.removeEventListener("scroll", this.place, true);
    }

    private readonly dialogClosed = (): void => {
        this.stopFollowing();
        this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
        this.inner = undefined;
        this.renderRoot.querySelector<HTMLElement>(".cover")?.focus();
    };

    /** A tap on the backdrop, outside the dialog's box, closes it. */
    private readonly dialogClicked = (event: MouseEvent): void => {
        const dialog = event.currentTarget as HTMLDialogElement;
        const box = dialog.getBoundingClientRect();
        const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
        if (event.target === dialog && outside) dialog.close();
    };

    static get styles(): CSSResultGroup {
        return [lookHeader, lookPills, lookPlot, lookTip, lookMessage, lookLine, lookDialog, styles];
    }
}

const textLine = (text: string): TemplateResult => html`<p title=${text}>${text}</p>`;

declare global {
    interface HTMLElementTagNameMap {
        "sun-and-moon-card": SunAndMoonCard;
    }
}
