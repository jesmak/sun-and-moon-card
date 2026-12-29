/**
 * The card's drawings. The sky has the same colours in every theme, dark at night and blue by day, so what is drawn on it
 * has fixed colours too.
 */
import { nothing, svg } from "lit";
import type { SVGTemplateResult } from "lit";

import type { Face, Phase } from "./astronomy";
import { YEAR_STEP } from "./sky";
import type { BodyName, Point, YearDay } from "./sky";

const SUN = "#ffc65c";
const MOON = "#d5deef";
/** Under the sky's own colours, and behind the times and the numbers on it. */
const GROUND = "#16213a";
const NIGHT = "#0b1122";
const FAINT = "#a9b7cf";

const RAD = Math.PI / 180;

type Bodies = Record<BodyName, boolean>;

const round = (value: number) => Math.round(value * 10) / 10;

// ---- The moon ----

/** The moon's dark plains, each an ellipse in shares of its radius. */
const PLAINS = [
    [-0.32, -0.42, 0.3, 0.24],
    [0.16, -0.36, 0.2, 0.17],
    [0.36, -0.12, 0.23, 0.17],
    [0.7, -0.26, 0.1, 0.13],
    [-0.55, 0.02, 0.26, 0.4],
    [-0.18, 0.34, 0.22, 0.16],
    [0.55, 0.12, 0.13, 0.18],
];

/** The moon around the drawing's origin, lit from where it is lit in the sky. `id` is its own on the card. */
function moonDisc(radius: number, face: Face, id: string): SVGTemplateResult {
    const bulge = round(radius * Math.abs(1 - 2 * face.lit));
    const lit = `M0,${-radius}A${radius},${radius} 0 0 1 0,${radius}A${bulge},${radius} 0 0 ${face.lit < 0.5 ? 0 : 1} 0,${-radius}`;
    // The path is lit on its right, and the limb is counted anticlockwise from the top.
    const turned = round(-90 - face.limb);
    return svg`<circle r=${radius} fill="#2b3857"></circle>
        <clipPath id=${id}><path d=${lit} transform="rotate(${turned})"></path></clipPath>
        <g clip-path="url(#${id})">
            <circle r=${radius} fill="#efe9d6"></circle>
            <g transform="rotate(${round(-face.north)})" fill="#b9b3a4" opacity="0.55">${PLAINS.map(
                ([x, y, width, height]) =>
                    svg`<ellipse cx=${x * radius} cy=${y * radius} rx=${width * radius} ry=${height * radius}></ellipse>`,
            )}</g>
        </g>
        <circle r=${radius} fill="none" stroke="#8fa0bd" stroke-opacity="0.35"></circle>`;
}

/** The moon at a place on a drawing, dimmed below the horizon. The circle under it keeps the lines behind it from showing through. */
function moonAt(x: number, y: number, face: Face, id: string, opacity: number): SVGTemplateResult {
    return svg`<g transform="translate(${x},${y})">
        <circle r=${DISC} fill=${GROUND}></circle>
        <g opacity=${opacity}>${moonDisc(DISC, face, id)}</g>
    </g>`;
}

/** The moon as a picture of its own. */
export function moonPicture(size: number, face: Face, id: string): SVGTemplateResult {
    return svg`<svg class="moon" width=${size} height=${size} viewBox="${-size / 2} ${-size / 2} ${size} ${size}" aria-hidden="true">
        ${moonDisc(size / 2 - 0.5, face, id)}
    </svg>`;
}

/** A main phase as it is drawn in a calendar: lit from the right as it grows, and from the left south of the equator. */
export function phaseFace(quarter: Phase["quarter"], south: boolean): Face {
    const right = (quarter === 3) === south;
    return { lit: [0, 0.5, 1, 0.5][quarter], limb: right ? 270 : 90, north: south ? 180 : 0 };
}

// ---- The sky ----

/** The sky's colour by the sun's height. */
const SKY: Array<[number, [number, number, number]]> = [
    [-18, [9, 14, 28]],
    [-12, [15, 24, 50]],
    [-6, [31, 45, 92]],
    [-0.5, [92, 84, 130]],
    [2, [70, 118, 176]],
    [12, [66, 134, 204]],
    [50, [84, 156, 226]],
];

function skyColour(height: number): string {
    const after = SKY.findIndex(([limit]) => height <= limit);
    if (after <= 0) return `rgb(${(after === 0 ? SKY[0] : SKY[SKY.length - 1])[1].join()})`;
    const [[low, from], [high, to]] = [SKY[after - 1], SKY[after]];
    const share = (height - low) / (high - low);
    return `rgb(${from.map((value, index) => Math.round(value + (to[index] - value) * share)).join()})`;
}

/** The day's sky from left to right, as a gradient to fill with. */
function skyGradient(points: Point[], id: string): SVGTemplateResult {
    const last = points.length - 1;
    return svg`<linearGradient id=${id}>${points
        .filter((_, index) => index % 2 === 0)
        .map(
            (point, index) =>
                svg`<stop offset=${round((index * 2 * 1000) / last) / 1000} stop-color=${skyColour(point.sun.height)}></stop>`,
        )}</linearGradient>`;
}

/** A plate's height, and the radius of the sun and the moon on the drawings. */
const PLATE = 15;
const DISC = 8;

/** A plate's width for a time in the drawings' 10.5 px text. */
const plateWidth = (text: string) => Math.round(text.length * 5.3 + 6);

function plate(x: number, y: number, text: string, colour: string): SVGTemplateResult {
    const width = plateWidth(text);
    return svg`<g transform="translate(${round(x)},${round(y)})">
        <rect x=${-width / 2} y=${-PLATE / 2} width=${width} height=${PLATE} rx="3" fill=${GROUND} fill-opacity="0.85"></rect>
        <text text-anchor="middle" y="3.8" fill=${colour}>${text}</text>
    </g>`;
}

/** Where to centre texts of these widths so that they stay inside a width and don't lie on each other. */
export function spread(places: number[], widths: number[], width: number): number[] {
    const inside = (place: number, own: number) => Math.min(Math.max(place, own / 2 + 1), width - own / 2 - 1);
    const at = places.map((place, index) => inside(place, widths[index]));
    for (let index = 1; index < at.length; index++) {
        const apart = (widths[index - 1] + widths[index]) / 2 + 2;
        const over = apart - (at[index] - at[index - 1]);
        if (over <= 0) continue;
        at[index - 1] = inside(at[index - 1] - over / 2, widths[index - 1]);
        at[index] = inside(at[index - 1] + apart, widths[index]);
        at[index - 1] = at[index] - apart;
    }
    return at;
}

/**
 * Moves texts off a disc that would cover one of them, to its left and its right in their order, by as little as it takes.
 * They stay as they are where they don't fit beside it.
 */
export function clear(places: number[], widths: number[], width: number, disc: number, radius: number): number[] {
    if (!places.some((place, index) => Math.abs(place - disc) < widths[index] / 2 + radius)) return places;
    let best = { places, moved: Infinity };
    for (let left = 0; left <= places.length; left++) {
        const at = [...places];
        let edge = disc - radius;
        for (let index = left - 1; index >= 0; index--) {
            at[index] = Math.min(places[index], edge - widths[index] / 2);
            edge = at[index] - widths[index] / 2 - 2;
        }
        const first = edge;
        edge = disc + radius;
        for (let index = left; index < places.length; index++) {
            at[index] = Math.max(places[index], edge + widths[index] / 2);
            edge = at[index] + widths[index] / 2 + 2;
        }
        const moved = at.reduce((sum, place, index) => sum + Math.abs(place - places[index]), 0);
        // The edges are a gap beyond the outermost texts, or at the disc on a side without any.
        const fits = (left === 0 || first >= -2) && (left === places.length || edge <= width + 2);
        if (fits && moved < best.moved) best = { places: at, moved };
    }
    return best.places;
}

export interface DayDrawing {
    points: Point[];
    now: { time: number; sun: number; moon: number; face: Face };
    /** The times written at the horizon. */
    times: Record<BodyName, Array<{ time: number; text: string }>>;
    bodies: Bodies;
    /** A moment pointed at. */
    pointed?: number;
}

/** How far under the horizon the chart reaches in degrees, and how much room its times need there. */
const UNDER = 18;
const UNDER_PX = 21;

/** Both bodies' heights through a day over the day's own sky, with the horizon as a line. */
export function dayChart({ points, now, times, bodies, pointed }: DayDrawing, width: number, height: number): SVGTemplateResult {
    const [start, end] = [points[0].time, points[points.length - 1].time];
    const highest = points.reduce(
        (top, point) => Math.max(top, bodies.sun ? point.sun.height : 0, bodies.moon ? point.moon.height : 0),
        20,
    );
    const top = highest * 1.18;
    const low = -Math.max(UNDER, (top * UNDER_PX) / (height - UNDER_PX));
    const x = (time: number) => ((time - start) / (end - start)) * width;
    const y = (degrees: number) => ((top - degrees) / (top - low)) * height;
    const horizon = round(y(0));
    const path = (body: BodyName) =>
        points
            .map((point, index) => `${index ? "L" : "M"}${round(x(point.time))},${round(y(Math.max(point[body].height, low - 20)))}`)
            .join("");
    const paths = { sun: path("sun"), moon: path("moon") };
    const arc = (body: BodyName, under: boolean) =>
        bodies[body]
            ? svg`<path class=${under ? "arc under" : "arc"} d=${paths[body]} stroke=${body === "sun" ? SUN : MOON}></path>`
            : nothing;
    const nowAt = round(x(now.time));
    const labels = (body: BodyName, at: number, colour: string) => {
        const texts = bodies[body] ? times[body] : [];
        const widths = texts.map(({ text }) => plateWidth(text));
        const wanted = spread(
            texts.map(({ time }) => x(time)),
            widths,
            width,
        );
        // The sun and the moon are drawn over the times, so those they would cover move beside them.
        const covering = (["sun", "moon"] as const).some(
            (other) => bodies[other] && now[other] > low && Math.abs(y(now[other]) - at) < PLATE / 2 + DISC,
        );
        const places = covering ? clear(wanted, widths, width, nowAt, DISC + 1) : wanted;
        return texts.map(({ text }, index) => plate(places[index], at, text, colour));
    };
    return svg`<svg viewBox="0 0 ${width} ${height}" width=${width} height=${height} aria-hidden="true">
        <defs>
            ${skyGradient(points, "sky")}
            <clipPath id="above"><rect width=${width} height=${horizon}></rect></clipPath>
            <clipPath id="below"><rect y=${horizon} width=${width} height=${height - horizon}></rect></clipPath>
        </defs>
        <rect width=${width} height=${height} fill=${GROUND}></rect>
        <rect width=${width} height=${height} fill="url(#sky)" opacity="0.62"></rect>
        <rect y=${horizon} width=${width} height=${height - horizon} fill="#0c1424" opacity="0.5"></rect>
        <g clip-path="url(#above)">
            ${bodies.sun ? svg`<path d="${paths.sun}L${width},${horizon}L0,${horizon}Z" fill=${SUN} opacity="0.22"></path>` : nothing}
            ${arc("moon", false)}${arc("sun", false)}
        </g>
        <g clip-path="url(#below)" opacity="0.45">${arc("moon", true)}${arc("sun", true)}</g>
        <line x2=${width} y1=${horizon} y2=${horizon} stroke="#8fa0bd" stroke-opacity="0.55"></line>
        <line x1=${nowAt} x2=${nowAt} y2=${height} stroke="#e8eef8" stroke-opacity="0.5" stroke-dasharray="3 3"></line>
        ${[30, 60]
            .filter((degrees) => degrees < top - 6 && horizon - y(degrees) > 18)
            .map(
                (degrees) =>
                    svg`<line x2=${width} y1=${y(degrees)} y2=${y(degrees)} stroke="#fff" stroke-opacity="0.1"></line>${plate(15, y(degrees), `${degrees}°`, FAINT)}`,
            )}
        ${labels("moon", horizon - 12, MOON)}${labels("sun", horizon + 12, SUN)}
        ${bodies.moon && now.moon > low ? moonAt(nowAt, round(y(now.moon)), now.face, "chart-moon", now.moon < 0 ? 0.5 : 1) : nothing}
        ${
            bodies.sun && now.sun > low
                ? svg`<g transform="translate(${nowAt},${round(y(now.sun))})">
                      <circle r="7" fill=${GROUND}></circle>
                      <circle class=${now.sun < 0 ? "" : "shining"} r="7" fill=${SUN} opacity=${now.sun < 0 ? 0.5 : 1}></circle>
                  </g>`
                : nothing
        }
        ${pointed === undefined ? nothing : cursor(x(pointed), height)}
    </svg>`;
}

const cursor = (x: number, height: number) =>
    svg`<line x1=${round(x)} x2=${round(x)} y2=${height} stroke="#fff" stroke-opacity="0.8"></line>`;

/** The year's daylight, a column for every third day from its midnight at the top to the next one at the bottom. */
export function yearChart(
    days: YearDay[],
    now: { day: number; hour: number },
    hours: string[],
    width: number,
    height: number,
    pointed?: number,
): SVGTemplateResult {
    const [first, length] = [days[0].day, days.length * YEAR_STEP];
    const x = (day: number) => ((day - first) / length) * width;
    const column = width / days.length + 0.6;
    const spans = (of: (day: YearDay) => Array<[number, number]>, colour: string) =>
        svg`<path fill=${colour} d=${days
            .flatMap((day) =>
                of(day).map(
                    ([from, to]) =>
                        `M${round(x(day.day))},${round(from * height)}h${round(column)}v${round((to - from) * height)}h${-round(column)}z`,
                ),
            )
            .join("")}></path>`;
    const at = round(x(now.day + 0.5));
    return svg`<svg viewBox="0 0 ${width} ${height}" width=${width} height=${height} aria-hidden="true">
        <g shape-rendering="crispEdges">
            <rect width=${width} height=${height} fill=${NIGHT}></rect>
            ${spans((day) => day.twilight, "#39447a")}${spans((day) => day.light, "#4a83bd")}
        </g>
        ${[6, 12, 18].map((hour, index) => {
            const y = (hour / 24) * height;
            const own = plateWidth(hours[index]);
            // In January the day's own line would cross the hours, so they are at the other end.
            const place = at < own + 12 ? width - 4 - own / 2 : 4 + own / 2;
            return svg`<line x2=${width} y1=${y} y2=${y} stroke="#fff" stroke-opacity="0.13"></line>${plate(place, y, hours[index], FAINT)}`;
        })}
        <line x1=${at} x2=${at} y2=${height} stroke="#e8eef8" stroke-opacity="0.6" stroke-dasharray="3 3"></line>
        <circle cx=${at} cy=${round((now.hour / 24) * height)} r="5" fill=${SUN} stroke=${GROUND}></circle>
        ${pointed === undefined ? nothing : cursor(x(pointed + 0.5), height)}
    </svg>`;
}

// ---- The bars ----

const BAR = 20;

/** A day as a bar: the sky's colours for the sun, and light where the moon is up. Its times go under it. */
export function dayBar(
    body: BodyName,
    points: Point[],
    up: Array<[number, number]>,
    times: Array<{ time: number; text: string; minor?: boolean }>,
    now: number,
    width: number,
    pointed?: number,
): SVGTemplateResult {
    const [start, end] = [points[0].time, points[points.length - 1].time];
    const x = (time: number) => round(((time - start) / (end - start)) * width);
    const main = times.filter(({ minor }) => !minor);
    const places = spread(
        main.map(({ time }) => x(time)),
        main.map(({ text }) => plateWidth(text)),
        width,
    );
    // Dawn and dusk are written only where the times of rising and setting leave them room.
    const inside = (time: number, text: string) => Math.min(Math.max(x(time), plateWidth(text) / 2), width - plateWidth(text) / 2);
    const minor = times
        .filter((entry) => entry.minor)
        .map((entry) => ({ ...entry, at: inside(entry.time, entry.text) }))
        .filter(({ at, text }) => places.every((place) => Math.abs(place - at) > plateWidth(text)));
    return svg`<svg class="bar" viewBox="0 0 ${width} ${BAR + 16}" width=${width} height=${BAR + 16} aria-hidden="true">
        <defs>
            ${body === "sun" ? skyGradient(points, "bar-sky") : nothing}
            <clipPath id="bar-${body}"><rect width=${width} height=${BAR} rx="7"></rect></clipPath>
        </defs>
        <g clip-path="url(#bar-${body})">
            <rect width=${width} height=${BAR} fill=${body === "sun" ? "url(#bar-sky)" : NIGHT}></rect>
            ${
                body === "moon"
                    ? up.map(
                          ([from, to]) =>
                              svg`<rect x=${x(from)} width=${round(x(to) - x(from))} height=${BAR} fill=${MOON} opacity="0.42"></rect>`,
                      )
                    : nothing
            }
            ${main.map(({ time }) => svg`<line x1=${x(time)} x2=${x(time)} y2=${BAR} stroke=${GROUND} stroke-width="1.5"></line>`)}
        </g>
        <rect x="0.5" y="0.5" width=${width - 1} height=${BAR - 1} rx="7" fill="none" stroke="#8fa0bd" stroke-opacity="0.35"></rect>
        <line x1=${x(now)} x2=${x(now)} y1="-3" y2=${BAR + 3} class="now"></line>
        <line x1=${x(now)} x2=${x(now)} y1="1" y2=${BAR - 1} stroke="#fff" stroke-width="2"></line>
        ${pointed === undefined ? nothing : cursor(x(pointed), BAR)}
        ${main.map(({ text }, index) => svg`<text class="time" x=${places[index]} y=${BAR + 13} text-anchor="middle">${text}</text>`)}
        ${minor.map(({ text, at }) => svg`<text class="time minor" x=${at} y=${BAR + 13} text-anchor="middle">${text}</text>`)}
    </svg>`;
}

// ---- The compass ----

export interface CompassDrawing {
    points: Point[];
    /** The sun's ways on the longest and the shortest day. */
    solstices: Point[][];
    now: { sun: Point["sun"]; moon: Point["moon"]; face: Face };
    bodies: Bodies;
    /** The letters of the four directions, from the north by the east. */
    letters: string[];
}

/** The sky from straight above: the horizon is its edge with the north at the top, and overhead is its middle. */
export function compass({ points, solstices, now, bodies, letters }: CompassDrawing, size: number): SVGTemplateResult {
    const radius = size / 2 - 15;
    const place = ({ height, direction }: { height: number; direction: number }) => {
        const out = ((90 - Math.max(height, 0)) / 90) * radius;
        return [round(out * Math.sin(direction * RAD)), round(-out * Math.cos(direction * RAD))];
    };
    const path = (way: Point[], body: BodyName) => {
        let drawn = "";
        let on = false;
        for (const point of way) {
            const up = point[body].height >= 0;
            if (up) drawn += `${on ? "L" : "M"}${place(point[body]).join()}`;
            on = up;
        }
        return drawn;
    };
    const [sunX, sunY] = place(now.sun);
    const [moonX, moonY] = place(now.moon);
    return svg`<svg width=${size} height=${size} viewBox="${-size / 2} ${-size / 2} ${size} ${size}" aria-hidden="true">
        <circle r=${radius} fill=${GROUND}></circle>
        <circle r=${radius} fill=${skyColour(now.sun.height)} fill-opacity="0.5" stroke="#8fa0bd" stroke-opacity="0.5"></circle>
        ${[30, 60].map((height) => svg`<circle r=${((90 - height) / 90) * radius} fill="none" stroke="#fff" stroke-opacity="0.12"></circle>`)}
        <path d="M${-radius},0H${radius}M0,${-radius}V${radius}" stroke="#fff" stroke-opacity="0.1"></path>
        ${bodies.sun ? solstices.map((way) => svg`<path class="arc solstice" d=${path(way, "sun")} stroke=${SUN}></path>`) : nothing}
        ${bodies.moon ? svg`<path class="arc" d=${path(points, "moon")} stroke=${MOON} stroke-opacity="0.75"></path>` : nothing}
        ${bodies.sun ? svg`<path class="arc" d=${path(points, "sun")} stroke=${SUN}></path>` : nothing}
        ${[
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0],
        ].map(
            ([x, y], index) =>
                svg`<text class="letter" x=${x * (radius + 9)} y=${y * (radius + 9) + 3.8} text-anchor="middle">${letters[index]}</text>`,
        )}
        ${bodies.moon ? moonAt(moonX, moonY, now.face, "compass-moon", now.moon.height < 0 ? 0.4 : 1) : nothing}
        ${
            bodies.sun
                ? svg`<circle cx=${sunX} cy=${sunY} r="7" fill=${now.sun.height < 0 ? GROUND : SUN} stroke=${SUN} stroke-width="1.5"></circle>`
                : nothing
        }
    </svg>`;
}
