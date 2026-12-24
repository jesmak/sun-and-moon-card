/**
 * Where the sun and the moon are, after Jean Meeus' Astronomical Algorithms (chapters 13, 25, 47 and 48), the moon by its
 * main terms. That is within two minutes of the almanac for its rising, setting and phases. Angles are in degrees and
 * times in milliseconds since 1970.
 */

const RAD = Math.PI / 180;
const HOUR = 3_600_000;
const EARTH_RADIUS_KM = 6378.14;

const sin = (angle: number) => Math.sin(angle * RAD);
const cos = (angle: number) => Math.cos(angle * RAD);
const tan = (angle: number) => Math.tan(angle * RAD);
const asin = (value: number) => Math.asin(value) / RAD;
const atan2 = (y: number, x: number) => Math.atan2(y, x) / RAD;
const turn = (angle: number) => ((angle % 360) + 360) % 360;

/** Where on Earth the sky is seen from. The elevation is in metres. */
export interface Place {
    latitude: number;
    longitude: number;
    elevation: number;
}

/** A body on the sky's own map: its longitude and latitude along the ecliptic, and its distance in kilometres. */
interface Position {
    longitude: number;
    latitude: number;
    distance: number;
}

/** A body as seen from a place. */
export interface Seen {
    /** Its height above the horizon as it looks, lifted by the air. */
    height: number;
    /** Its height without the air, which the times of rising and setting are calculated by. */
    trueHeight: number;
    /** Its compass direction, 0 in the north and 90 in the east. */
    direction: number;
    rightAscension: number;
    declination: number;
    /** How much nearer the horizon it looks from the ground than from the Earth's centre, at the horizon. */
    parallax: number;
    /** How far its own north is turned from straight up. */
    tilt: number;
}

export type Body = (time: number) => Position;

/** The moon's longitude and distance: multiples of its elongation, the sun's and its own anomaly and its node, a sine and a cosine. */
const LONGITUDE_TERMS = [
    [0, 0, 1, 0, 6288774, -20905355],
    [2, 0, -1, 0, 1274027, -3699111],
    [2, 0, 0, 0, 658314, -2955968],
    [0, 0, 2, 0, 213618, -569925],
    [0, 1, 0, 0, -185116, 48888],
    [0, 0, 0, 2, -114332, -3149],
    [2, 0, -2, 0, 58793, 246158],
    [2, -1, -1, 0, 57066, -152138],
    [2, 0, 1, 0, 53322, -170733],
    [2, -1, 0, 0, 45758, -204586],
    [0, 1, -1, 0, -40923, -129620],
    [1, 0, 0, 0, -34720, 108743],
    [0, 1, 1, 0, -30383, 104755],
    [2, 0, 0, -2, 15327, 10321],
    [0, 0, 1, 2, -12528, 0],
    [0, 0, 1, -2, 10980, 79661],
    [4, 0, -1, 0, 10675, -34782],
    [0, 0, 3, 0, 10034, -23210],
    [4, 0, -2, 0, 8548, -21636],
    [2, 1, -1, 0, -7888, 24208],
    [2, 1, 0, 0, -6766, 30824],
    [1, 0, -1, 0, -5163, -8379],
    [1, 1, 0, 0, 4987, -16675],
    [2, -1, 1, 0, 4036, -12831],
    [2, 0, 2, 0, 3994, -10445],
    [4, 0, 0, 0, 3861, -11650],
    [2, 0, -3, 0, 3665, 14403],
];

/** The moon's latitude: the same multiples and a sine. */
const LATITUDE_TERMS = [
    [0, 0, 0, 1, 5128122],
    [0, 0, 1, 1, 280602],
    [0, 0, 1, -1, 277693],
    [2, 0, 0, -1, 173237],
    [2, 0, -1, 1, 55413],
    [2, 0, -1, -1, 46271],
    [2, 0, 0, 1, 32573],
    [0, 0, 2, 1, 17198],
    [2, 0, 1, -1, 9266],
    [0, 0, 2, -1, 8822],
    [2, -1, 0, -1, 8216],
    [2, 0, -2, -1, 4324],
    [2, 0, 1, 1, 4200],
];

/** Days since noon on 1 January 2000. */
const days = (time: number) => time / (24 * HOUR) - 10957.5;

/** Centuries since then, on the even clock of the planets, which is 69 seconds ahead of ours. */
const centuries = (time: number) => (days(time) + 69.2 / 86400) / 36525;

/** The slow swing of the Earth's axis, which moves both bodies alike. */
const swing = (T: number) => 125.04 - 1934.136 * T;

export function sun(time: number): Position {
    const T = centuries(time);
    const anomaly = 357.52911 + 35999.05029 * T;
    const eccentricity = 0.016708634 - 0.000042037 * T;
    const centre = (1.914602 - 0.004817 * T) * sin(anomaly) + (0.019993 - 0.000101 * T) * sin(2 * anomaly) + 0.000289 * sin(3 * anomaly);
    return {
        longitude: turn(280.46646 + 36000.76983 * T + centre - 0.00569 - 0.00478 * sin(swing(T))),
        latitude: 0,
        distance: (149598022.9 * (1 - eccentricity ** 2)) / (1 + eccentricity * cos(anomaly + centre)),
    };
}

export function moon(time: number): Position {
    const T = centuries(time);
    const mean = 218.3164477 + 481267.88123421 * T;
    const elongation = 297.8501921 + 445267.1114034 * T;
    const sunAnomaly = 357.5291092 + 35999.0502909 * T;
    const anomaly = 134.9633964 + 477198.8675055 * T;
    const node = 93.272095 + 483202.0175233 * T;
    const fading = 1 - 0.002516 * T;
    const venus = 119.75 + 131.849 * T;
    let longitude = 3958 * sin(venus) + 1962 * sin(mean - node) + 318 * sin(53.09 + 479264.29 * T);
    let latitude =
        -2235 * sin(mean) +
        382 * sin(313.45 + 481266.484 * T) +
        175 * (sin(venus - node) + sin(venus + node)) +
        127 * sin(mean - anomaly) -
        115 * sin(mean + anomaly);
    let distance = 0;
    for (const [d, m, n, f, sine, cosine] of LONGITUDE_TERMS) {
        const angle = d * elongation + m * sunAnomaly + n * anomaly + f * node;
        const weight = m ? fading : 1;
        longitude += sine * weight * sin(angle);
        distance += cosine * weight * cos(angle);
    }
    for (const [d, m, n, f, sine] of LATITUDE_TERMS) {
        latitude += sine * (m ? fading : 1) * sin(d * elongation + m * sunAnomaly + n * anomaly + f * node);
    }
    return {
        longitude: turn(mean + longitude / 1e6 - 0.00478 * sin(swing(T))),
        latitude: latitude / 1e6,
        distance: 385000.56 + distance / 1000,
    };
}

/** How much the air lifts a body at a true height, as Home Assistant's own sun has it. */
function refraction(height: number): number {
    if (height >= 85) return 0;
    const slope = tan(height);
    if (height > 5) return (58.1 / slope - 0.07 / slope ** 3 + 0.000086 / slope ** 5) / 3600;
    if (height > -0.575) return (1735 + height * (-518.2 + height * (103.4 + height * (-12.79 + height * 0.711)))) / 3600;
    return -20.774 / slope / 3600;
}

export function seen(body: Body, time: number, place: Place): Seen {
    const { longitude, latitude, distance } = body(time);
    const T = centuries(time);
    const axis = 23.439291 - 0.0130042 * T + 0.00256 * cos(swing(T));
    const rightAscension = turn(atan2(sin(longitude) * cos(axis) - tan(latitude) * sin(axis), cos(longitude)));
    const declination = asin(sin(latitude) * cos(axis) + cos(latitude) * sin(axis) * sin(longitude));
    // Westward from the south.
    const hour = 280.46061837 + 360.98564736629 * days(time) + place.longitude - rightAscension;
    const fromCentre = asin(sin(place.latitude) * sin(declination) + cos(place.latitude) * cos(declination) * cos(hour));
    const parallax = asin(EARTH_RADIUS_KM / distance);
    const trueHeight = fromCentre - parallax * cos(fromCentre);
    return {
        height: trueHeight + refraction(trueHeight),
        trueHeight,
        direction: turn(180 + atan2(sin(hour), cos(hour) * sin(place.latitude) - tan(declination) * cos(place.latitude))),
        rightAscension,
        declination,
        parallax,
        tilt: atan2(sin(hour), tan(place.latitude) * cos(declination) - sin(declination) * cos(hour)),
    };
}

/** The moon's face as it stands in the sky. */
export interface Face {
    /** How much of it is lit, from 0 to 1. */
    lit: number;
    /** Where the middle of its lit edge is, and where its own north is, in degrees anticlockwise from the top. */
    limb: number;
    north: number;
}

/** How far the moon is ahead of the sun: 0 when it is new, 90 at the first quarter, 180 when it is full. */
export function age(time: number): number {
    return turn(moon(time).longitude - sun(time).longitude);
}

export function moonFace(time: number, place: Place): Face {
    const sunAt = sun(time);
    const moonAt = moon(time);
    const sunSeen = seen(sun, time, place);
    const moonSeen = seen(moon, time, place);
    const apart = Math.acos(cos(moonAt.latitude) * cos(moonAt.longitude - sunAt.longitude)) / RAD;
    const phase = atan2(sunAt.distance * sin(apart), moonAt.distance - sunAt.distance * cos(apart));
    const ahead = sunSeen.rightAscension - moonSeen.rightAscension;
    const limb = atan2(
        cos(sunSeen.declination) * sin(ahead),
        sin(sunSeen.declination) * cos(moonSeen.declination) - cos(sunSeen.declination) * sin(moonSeen.declination) * cos(ahead),
    );
    return { lit: (1 + cos(phase)) / 2, limb: limb - moonSeen.tilt, north: -moonSeen.tilt };
}

/** The sun's radius as Home Assistant counts it. */
const SUN_RADIUS = 32 / 60 / 2;
const TWILIGHT = 6;

/** How much lower the horizon lies for someone up at an elevation, as Home Assistant has it. */
function dip(elevation: number): number {
    return elevation > 0 ? Math.acos(6356900 / (6356900 + elevation)) / RAD : 0;
}

/** The sun's true height when a depth under the horizon is reached, with the home's elevation and the air counted in. */
function sunLine(depth: number, elevation: number): number {
    const lowered = depth + dip(elevation);
    return -lowered - refraction(-lowered);
}

/** The heights above their own lines of rising and setting. Each is zero at the moment itself, and above it after rising. */
export const sunHeight = (place: Place) => {
    const line = sunLine(SUN_RADIUS, place.elevation);
    return (time: number) => seen(sun, time, place).trueHeight - line;
};

/** Above zero from dawn to dusk, the civil twilights included. */
export const twilightHeight = (place: Place) => {
    const line = sunLine(TWILIGHT, place.elevation);
    return (time: number) => seen(sun, time, place).trueHeight - line;
};

/** By the almanac's level horizon: the moon's upper edge, lifted by the air. */
export const moonHeight = (place: Place) => (time: number) => {
    const { trueHeight, parallax } = seen(moon, time, place);
    return trueHeight + 0.5667 + 0.2725 * parallax;
};

/** A moment when something goes through zero, upwards or downwards. */
export interface Crossing {
    time: number;
    up: boolean;
}

/** When a function of time goes through zero between two times, found in steps and then to the second. */
export function crossings(height: (time: number) => number, from: number, to: number, step = HOUR / 6): Crossing[] {
    const found: Crossing[] = [];
    let before = from;
    let last = height(from);
    while (before < to) {
        const after = Math.min(before + step, to);
        const next = height(after);
        if (last < 0 !== next < 0) {
            let [low, high] = [before, after];
            while (high - low > 1000) {
                const middle = (low + high) / 2;
                if (height(middle) < 0 === last < 0) low = middle;
                else high = middle;
            }
            found.push({ time: high, up: last < 0 });
        }
        before = after;
        last = next;
    }
    return found;
}

/** One of the moon's four main phases: 0 new, 1 the first quarter, 2 full, 3 the last quarter. */
export interface Phase {
    quarter: 0 | 1 | 2 | 3;
    time: number;
}

/** The next four, one of each, in the order they come. */
export function nextPhases(time: number): Phase[] {
    return ([0, 1, 2, 3] as const)
        .flatMap((quarter) => {
            const past = (at: number) => ((age(at) - quarter * 90 + 540) % 360) - 180;
            const next = crossings(past, time, time + 31 * 24 * HOUR, 6 * HOUR).find(({ up }) => up);
            return next ? [{ quarter, time: next.time }] : [];
        })
        .sort((a, b) => a.time - b.time);
}
