/**
 * The card's visual editor, in one column in the order the card is read: the layout, what the card tells of, the header,
 * and the parts shown with each part's own settings after them. Home Assistant's own form draws it, so the card bundles
 * no form components. Only what differs from the defaults is written.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { dropdown, helperOf, layoutField, shownField } from "./editor-parts";
import type { Text } from "./editor-parts";
import type { HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import {
    BODIES,
    CHART_ROWS,
    DAY_STYLES,
    DEFAULTS,
    ICON_MODES,
    LAYOUTS,
    MOON_SIZES,
    PARTS,
    checkOptions,
    iconModeOf,
    optionsOf,
    partsFor,
} from "./types";
import type { SunAndMoonCardConfig } from "./types";

type FormData = Record<string, unknown>;

const toggle = (name: string) => ({ name, selector: { boolean: {} } });

/** The fields for what the form holds. One that does nothing with the others as they are is left out. */
function schema(data: FormData, text: Text) {
    const shown = data.shown as string[];
    const custom = data.icon_mode === "custom";
    const chart = shown.includes("show_day") && data.day_style === "chart";
    const icon = data.layout === "line" || data.show_header;
    return [
        layoutField(LAYOUTS, text),
        toggle("show_header"),
        ...(data.show_header ? [{ name: "title", selector: { text: {} } }] : []),
        ...(icon ? [dropdown("icon_mode", ICON_MODES, text)] : []),
        ...(icon && custom ? [{ name: "icon", selector: { icon: {} } }] : []),
        ...(icon && (!custom || data.icon) ? [toggle("icon_color")] : []),
        dropdown("bodies", BODIES, text),
        shownField(partsFor(data.bodies as SunAndMoonCardConfig["bodies"]), (part) => text(`editor.${part}`)),
        ...(shown.includes("show_day") ? [dropdown("day_style", DAY_STYLES, text)] : []),
        ...(chart
            ? [
                  {
                      name: "chart_rows",
                      required: true,
                      selector: {
                          select: { mode: "dropdown", options: CHART_ROWS.map((rows) => ({ value: String(rows), label: String(rows) })) },
                      },
                  },
              ]
            : []),
        ...(chart && data.bodies !== "moon" ? [toggle("show_year")] : []),
        ...(shown.includes("show_moon") ? [dropdown("moon_size", MOON_SIZES, text)] : []),
    ];
}

/** What the form shows for a configuration. */
function formData(config: SunAndMoonCardConfig): FormData {
    const options = optionsOf(config);
    return {
        ...options,
        icon_mode: iconModeOf(config),
        chart_rows: String(options.chart_rows),
        shown: partsFor(options.bodies).filter((part) => options[part]),
    };
}

/** The configuration for what the form holds. The ticks tell only of the parts the form had, `bodies` before the change. */
function configOf(data: FormData, bodies: SunAndMoonCardConfig["bodies"]): SunAndMoonCardConfig {
    const { shown, ...rest } = data;
    const config = { ...rest, chart_rows: Number(data.chart_rows) } as SunAndMoonCardConfig;
    const offered = partsFor(bodies);
    for (const part of PARTS) {
        if (offered.includes(part)) config[part] = (shown as string[]).includes(part);
    }
    // Only an empty title is left out: one of a space asks for no title.
    if (!config.title) delete config.title;
    if (config.icon_mode === "auto") {
        delete config.icon_mode;
        delete config.icon;
    } else if (config.icon) {
        delete config.icon_mode;
    } else {
        delete config.icon;
    }
    for (const [name, value] of Object.entries(DEFAULTS)) {
        if (config[name] === value) delete config[name];
    }
    return config;
}

@customElement("sun-and-moon-card-editor")
export class SunAndMoonCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: SunAndMoonCardConfig = { type: "custom:sun-and-moon-card" };

    /** An option the form can't show sends Home Assistant to the YAML editor instead. */
    public setConfig(config: SunAndMoonCardConfig): void {
        checkOptions(config);
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) return nothing;
        const text: Text = (key) => translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
        const data = formData(this.config);
        return html`<ha-form
            .hass=${this.hass}
            .data=${data}
            .schema=${schema(data, text)}
            .computeLabel=${({ name }: { name: string }) => text(`editor.${name}`)}
            .computeHelper=${({ name }: { name: string }) => helperOf(text, name, text(`title.${optionsOf(this.config).bodies}`))}
            @value-changed=${this.changed}
        ></ha-form>`;
    }

    private changed(event: CustomEvent<{ value: FormData }>): void {
        this.config = configOf(event.detail.value, optionsOf(this.config).bodies);
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "sun-and-moon-card-editor": SunAndMoonCardEditor;
    }
}
