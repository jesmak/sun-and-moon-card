import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { HomeAssistant } from "../src/hass";
import "../src/sun-and-moon-card";
import type { SunAndMoonCard } from "../src/sun-and-moon-card";
import type { SunAndMoonCardConfig } from "../src/types";
import { SYDNEY, TAMPERE, UTSJOKI, mockHass } from "./fixtures";

/** Christmas Eve at 13.20 in Finland. */
const NOW = Date.parse("2026-12-24T11:20:00Z");

/** The width the card is given, as happy-dom lays nothing out. */
let width = 435;

async function card(config: Partial<SunAndMoonCardConfig> = {}, hass: HomeAssistant = mockHass()): Promise<SunAndMoonCard> {
    const element = document.createElement("sun-and-moon-card");
    element.setConfig({ type: "custom:sun-and-moon-card", ...config });
    element.hass = hass;
    document.body.append(element);
    await settled(element);
    return element;
}

async function settled(element: SunAndMoonCard): Promise<void> {
    for (let round = 0; round < 4; round++) await element.updateComplete;
}

const one = (element: SunAndMoonCard, selector: string) => element.shadowRoot!.querySelector<HTMLElement>(selector)!;
const text = (element: Element | null | undefined) => (element?.textContent ?? "").replace(/\s+/g, " ").trim();
const texts = (element: SunAndMoonCard, selector: string) => [...element.shadowRoot!.querySelectorAll(selector)].map(text);

function key(element: SunAndMoonCard, selector: string, name: string): Promise<void> {
    one(element, selector).dispatchEvent(new KeyboardEvent("keydown", { key: name, cancelable: true }));
    return settled(element);
}

beforeEach(() => {
    width = 435;
    vi.useFakeTimers({ now: NOW, toFake: ["Date"] });
    for (const side of ["offsetWidth", "clientWidth"] as const)
        vi.spyOn(HTMLElement.prototype, side, "get").mockImplementation(() => width);
});

afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
    vi.useRealTimers();
});

describe("the configuration", () => {
    it.each<[string, Record<string, unknown>]>([
        ["an unknown layout", { layout: "huge" }],
        ["an unknown body", { bodies: "mars" }],
        ["a chart out of its rows", { chart_rows: 4 }],
        ["a part that is no yes or no", { show_moon: "no" }],
    ])("is refused with %s", (_, config) => {
        const element = document.createElement("sun-and-moon-card");
        const [name] = Object.keys(config);
        expect(() => element.setConfig({ type: "custom:sun-and-moon-card", ...config })).toThrow(name);
    });

    it("gives a sections view rows that can't be changed", async () => {
        expect((await card()).getGridOptions()).toMatchObject({ rows: 8, min_rows: 8, max_rows: 8, min_columns: 12 });
        expect((await card({ layout: "line" })).getGridOptions()).toMatchObject({ rows: 1, min_rows: 1, max_rows: 1, min_columns: 9 });
    });
});

describe("the card", () => {
    it("tells of the day and of what comes next", async () => {
        const element = await card();
        expect(text(one(element, ".look-title"))).toBe("Sun and moon");
        expect(text(one(element, ".look-sub"))).toBe("Sun sets at 15:09, in 1 h 49 min");
        expect(text(one(element, ".status"))).toBe("Day");
        expect(texts(element, ".tile.wide p")).toEqual(["same as yesterday", "Highest at 5°", "Light 8:36–16:12"]);
        expect(text(one(element, ".large .name"))).toBe("Full moon");
        expect(texts(element, ".phases span")).toEqual(["30/12", "07/01", "15/01", "22/01"]);
    });

    it("shows a coming day by its weekday, and a far one by its date", async () => {
        const next = async (hass: HomeAssistant) => text(one(await card({ title: " " }, hass), ".look-title"));
        vi.setSystemTime(Date.parse("2026-12-24T15:00:00Z"));
        expect(await next(mockHass())).toBe("Sun rises Fri at 9:39");
        expect(await next(mockHass(UTSJOKI))).toBe("Sun rises on 15/01");
    });

    it("tells of a sun that never sets, and of one that never rises", async () => {
        vi.setSystemTime(Date.parse("2027-06-21T09:00:00Z"));
        const summer = await card({ show_day: false }, mockHass(UTSJOKI));
        expect(text(one(summer, ".tile.wide b"))).toBe("Midnight sun");
        expect(texts(summer, ".tile.wide p")).toContain("Doesn't set");
        vi.setSystemTime(NOW);
        const winter = await card({ show_day: false }, mockHass(UTSJOKI));
        expect(text(one(winter, ".tile.wide b"))).toBe("Polar night");
        expect(text(one(winter, ".status"))).toBe("Twilight");
    });

    it.each([
        ["starts", "2027-05-15", UTSJOKI, "Rises at 1:41"],
        ["ends", "2027-07-28", UTSJOKI, "Sets at 0:57"],
        ["of twilight starts", "2027-06-02", TAMPERE, "Light from 1:28"],
        ["of twilight ends", "2027-07-11", TAMPERE, "Light until 1:10"],
    ])("tells the one time there is when a season without a night %s", async (_, date, town, line) => {
        vi.setSystemTime(Date.parse(`${date}T09:00:00Z`));
        expect(texts(await card({ show_day: false }, mockHass(town)), ".tile.wide p")).toContain(line);
    });

    it("tells only of the body it is for", async () => {
        const moon = await card({ bodies: "moon" });
        expect(text(one(moon, ".look-title"))).toBe("Moon");
        expect(text(one(moon, ".look-sub"))).toMatch(/^Moon rises at /);
        expect(text(one(moon, ".status"))).toBe("Not up");
        expect(one(moon, ".look-pills")).toBeNull();
        const sun = await card({ bodies: "sun", show_compass: true });
        expect(one(sun, ".phases")).toBeNull();
        expect(sun.shadowRoot!.textContent).not.toMatch(/moon/i);
    });

    it("asks for the details when none are chosen, and for the home's place when there is none", async () => {
        const none = { show_header: false, show_day: false, show_sun: false, show_moon: false, show_phases: false };
        expect(text(one(await card(none), ".look-message"))).toBe("Choose details in the card's settings");
        const hass = mockHass();
        hass.config = { time_zone: "Europe/Helsinki" };
        const lost = await card({}, hass);
        expect(text(one(lost, ".look-message"))).toBe("The home's location is not set in Home Assistant");
        expect(text(one(lost, ".look-title"))).toBe("Sun and moon");
        expect(one(lost, ".look-disc")).not.toBeNull();
        expect(one(await card({ show_header: false }, hass), ".look-header")).toBeNull();
    });

    it("has what comes next in the title's place for an empty title", async () => {
        for (const title of ["", " "]) {
            const element = await card({ title });
            expect(text(one(element, ".look-title"))).toBe("Sun sets at 15:09");
            expect(one(element, ".look-sub")).toBeNull();
        }
    });

    it("leaves the icon's place out for an own icon left empty", async () => {
        expect(one(await card({ icon_mode: "custom" }), ".look-disc")).toBeNull();
        expect(one(await card({ icon: "mdi:home", icon_color: false }), ".look-disc ha-icon").getAttribute("icon")).toBe("mdi:home");
    });

    it("draws nothing again for a state that changes elsewhere", async () => {
        const element = await card();
        const drawn = vi.spyOn(element as unknown as { render(): unknown }, "render");
        element.hass = { ...element.hass! };
        await settled(element);
        expect(drawn).not.toHaveBeenCalled();
        element.hass = mockHass(SYDNEY);
        await settled(element);
        expect(drawn).toHaveBeenCalled();
        expect(text(one(element, ".status"))).toBe("Night");
    });

    it("writes a 12-hour clock for who reads one", async () => {
        const element = await card({}, mockHass(TAMPERE, "en"));
        expect(text(one(element, ".look-sub"))).toBe("Sun sets at 3:09 PM, in 1 h 49 min");
        expect(texts(element, ".axis span")).toEqual(["12 AM", "4 AM", "8 AM", "12 PM", "4 PM", "8 PM", "12 AM"]);
        width = 340;
        expect(texts(await card({}, mockHass(TAMPERE, "en")), ".axis span")).toEqual(["12 AM", "6 AM", "12 PM", "6 PM", "12 AM"]);
    });
});

describe("the chart", () => {
    it("is read with the arrow keys from the present on", async () => {
        const element = await card();
        expect(one(element, ".look-tip")).toBeNull();
        await key(element, ".readable", "ArrowRight");
        expect(texts(element, ".look-tip > *")).toEqual(["13:50", "Sun 4° in the south", "Moon below the horizon"]);
        one(element, ".readable").dispatchEvent(new Event("blur"));
        await settled(element);
        expect(one(element, ".look-tip")).toBeNull();
    });

    it("keeps its values for a finger lifted, and drops them for one that scrolls the page", async () => {
        const element = await card();
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 400, 160));
        const touch = async (type: string) => {
            one(element, ".readable").dispatchEvent(new PointerEvent(type, { pointerType: "touch", clientX: 200 }));
            await settled(element);
        };
        await touch("pointerdown");
        await touch("pointerleave");
        expect(text(one(element, ".look-tip b"))).toBe("12:00");
        await touch("pointercancel");
        expect(one(element, ".look-tip")).toBeNull();
    });

    it("turns to the year, and stays in it at both ends", async () => {
        const element = await card();
        one(element, ".look-pill:last-child").click();
        await settled(element);
        expect(texts(element, ".axis span")).toEqual(["Jan", "Mar", "May", "Jul", "Sept", "Nov"]);
        await key(element, ".readable", "ArrowRight");
        await key(element, ".readable", "ArrowRight");
        expect(text(one(element, ".look-tip b"))).toBe("31/12");
        for (let press = 0; press < 60; press++) await key(element, ".readable", "ArrowLeft");
        expect(texts(element, ".look-tip > *")[0]).toBe("01/01");
    });
});

describe("the line", () => {
    it("says it shorter where the time wouldn't fit", async () => {
        width = 238;
        const element = await card({ layout: "line" });
        expect(text(one(element, ".look-line-main"))).toBe("Sets 15:09");
        expect(one(element, ".cover").title).toBe("Sun sets at 15:09");
    });

    it("has the moon's icon lit from the side it is lit from", async () => {
        vi.setSystemTime(Date.parse("2027-01-12T10:00:00Z"));
        const icon = async (town: typeof SYDNEY) =>
            one(await card({ layout: "line" }, mockHass(town)), "ha-icon.look-rest-icon").getAttribute("icon");
        expect(await icon(TAMPERE)).toBe("mdi:moon-waxing-crescent");
        expect(await icon(SYDNEY)).toBe("mdi:moon-waning-crescent");
    });

    it("tells what comes next and opens the whole card", async () => {
        const element = await card({ layout: "line", moon_size: "small" });
        expect(text(one(element, ".look-line-main"))).toBe("Sun sets at 15:09");
        expect(text(one(element, ".look-rest-long"))).toBe("Full moon");
        one(element, ".cover").click();
        const inner = one(element, "dialog > sun-and-moon-card") as SunAndMoonCard;
        await settled(inner);
        expect(inner.getGridOptions().rows).toBe(7);
        expect(text(one(inner, ".look-title"))).toBe("Sun and moon");
        one(element, "dialog").dispatchEvent(new Event("close"));
        expect(one(element, "dialog > *")).toBeNull();
    });

    it("keeps the whole card open when a press in it ends beside it", async () => {
        const element = await card({ layout: "line" });
        const dialog = one(element, "dialog") as HTMLDialogElement;
        one(element, ".cover").click();
        const inner = one(element, "dialog > sun-and-moon-card") as SunAndMoonCard;
        await settled(inner);
        const release = (pressed: HTMLElement) => {
            pressed.dispatchEvent(new PointerEvent("pointerdown", { clientX: 50, bubbles: true, composed: true }));
            dialog.dispatchEvent(new MouseEvent("click", { clientX: 50 }));
            return dialog.open;
        };
        expect(release(one(inner, ".look-title"))).toBe(true);
        expect(release(dialog)).toBe(false);
    });
});
