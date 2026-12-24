import { afterEach, describe, expect, it } from "vitest";

import "../src/editor";
import type { SunAndMoonCardConfig } from "../src/types";
import { mockHass } from "./fixtures";

const CONFIG = { type: "custom:sun-and-moon-card" } as SunAndMoonCardConfig;

interface Form extends HTMLElement {
    schema: Array<{ name: string }>;
    data: Record<string, unknown>;
    computeLabel(field: { name: string }): string;
}

async function editor(config: Partial<SunAndMoonCardConfig> = {}) {
    const element = document.createElement("sun-and-moon-card-editor");
    element.setConfig({ ...CONFIG, ...config });
    element.hass = mockHass();
    document.body.append(element);
    await element.updateComplete;
    const form = element.shadowRoot!.querySelector<Form>("ha-form")!;
    /** What a change is saved as. */
    const save = (value: Record<string, unknown>) => {
        let saved: unknown;
        element.addEventListener("config-changed", (event) => (saved = (event as CustomEvent).detail.config), { once: true });
        form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, ...value } } }));
        return saved;
    };
    return { form, save, names: form.schema.map(({ name }) => name) };
}

afterEach(() => document.body.replaceChildren());

describe("the card's editor", () => {
    it("writes nothing that is as it was by default", async () => {
        const { save } = await editor();
        expect(save({})).toEqual(CONFIG);
        expect(save({ chart_rows: "1", show_header: false })).toEqual({ ...CONFIG, chart_rows: 1, show_header: false });
        expect(save({ shown: ["show_compass", "show_sun", "show_moon", "show_phases"] })).toEqual({
            ...CONFIG,
            show_day: false,
            show_compass: true,
        });
    });

    it("writes the card's type first", async () => {
        const { save } = await editor();
        expect(Object.keys(save({ day_style: "bar" }) as object)).toEqual(["type", "day_style"]);
    });

    it("keeps a title of only a space, and drops an empty one", async () => {
        const { save } = await editor({ title: "Taivas" });
        expect(save({ title: " " })).toEqual({ ...CONFIG, title: " " });
        expect(save({ title: "" })).toEqual(CONFIG);
    });

    it("drops the user's icon with its mode", async () => {
        const { form, save } = await editor({ icon: "mdi:telescope" });
        expect(form.data.icon_mode).toBe("custom");
        expect(save({ icon_mode: "auto" })).toEqual(CONFIG);
    });

    it("offers only the settings that do something", async () => {
        const names = async (config: Partial<SunAndMoonCardConfig>) => (await editor(config)).names;
        expect(await names({})).toEqual([
            ...["layout", "show_header", "title", "icon_mode", "icon_color"],
            ...["bodies", "shown", "day_style", "chart_rows", "show_year", "moon_size"],
        ]);
        expect(await names({ show_header: false, day_style: "bar", show_moon: false })).toEqual([
            ...["layout", "show_header", "bodies", "shown", "day_style"],
        ]);
        expect(await names({ bodies: "moon" })).not.toContain("show_year");
        expect(await names({ bodies: "sun" })).not.toContain("moon_size");
        expect(await names({ layout: "line", show_header: false })).toContain("icon_mode");
    });

    it("keeps the other body's choices while the card tells of one", async () => {
        const { save } = await editor({ show_phases: false, moon_size: "small" });
        const sun = save({ bodies: "sun" }) as SunAndMoonCardConfig;
        expect(sun).toEqual({ ...CONFIG, bodies: "sun", show_phases: false, moon_size: "small" });
        expect((await editor(sun)).save({ bodies: "both" })).toEqual({ ...CONFIG, show_phases: false, moon_size: "small" });
    });

    it("has a name for every setting", async () => {
        const { form } = await editor({ icon: "mdi:telescope" });
        for (const field of form.schema) expect(form.computeLabel(field)).not.toMatch(/^editor\./);
    });
});
