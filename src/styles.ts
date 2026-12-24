import { css } from "lit";

export const styles = css`
    ha-card {
        box-sizing: border-box;
        /* ha-card's own transition covers every property, so the card would change size slowly. */
        transition: none;
        display: flex;
        flex-direction: column;
        /* The parts' height is known, so what is left of the card's is shared above and under them. */
        justify-content: center;
        position: relative;
        padding: 0 16px;
        font-variant-numeric: tabular-nums;
        --day: #d98a00;
        --twilight: #cf5a22;
        --night: #56698c;
        --moon: #6f7f9e;
    }

    ha-card.dark {
        --day: #ffc65c;
        --twilight: #ff9a6b;
        --night: #9fb3d4;
        --moon: #d5deef;
    }

    ha-card.narrow {
        padding: 0 12px;
    }

    ha-card > * {
        flex: none;
        min-width: 0;
    }

    /* A problem under it takes all the room there is, so it has its own above. */
    .bare {
        margin-top: 16px;
    }

    ha-icon {
        flex: none;
        display: flex;
    }

    svg {
        display: block;
        flex: none;
    }

    svg text {
        font-size: 10.5px;
    }

    .tone.day {
        --look-state: var(--day);
    }

    .tone.twilight {
        --look-state: var(--twilight);
    }

    .tone.night {
        --look-state: var(--night);
    }

    .tone.moon {
        --look-state: var(--moon);
    }

    .status {
        flex: none;
        padding: 3px 8px;
        border-radius: 999px;
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
        color: var(--look-state);
        background: color-mix(in srgb, var(--look-state) 15%, transparent);
    }

    .look-sub,
    .tile p,
    .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* The chart and the bars. */

    .look-pills {
        margin-bottom: 8px;
    }

    .readable {
        position: relative;
        border-radius: 7px;
        touch-action: pan-y;
        /* A chart reads left to right in any language, as its time does. */
        direction: ltr;
    }

    .readable:focus {
        outline: none;
    }

    .readable:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .look-tip {
        top: 4px;
    }

    .bars .look-tip {
        top: auto;
        bottom: calc(100% + 4px);
    }

    .arc {
        fill: none;
        stroke-width: 2;
        stroke-linejoin: round;
    }

    .arc.under {
        stroke-width: 1.5;
        stroke-dasharray: 3 4;
    }

    .arc.solstice {
        stroke-width: 1;
        stroke-opacity: 0.35;
        stroke-dasharray: 2 3;
    }

    .shining {
        filter: drop-shadow(0 0 5px #ffc65c);
    }

    .axis {
        position: relative;
        height: 18px;
        font-size: 10.5px;
        line-height: 18px;
        color: var(--secondary-text-color);
        direction: ltr;
    }

    .axis span {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
    }

    .axis .first {
        transform: none;
    }

    .axis .last {
        transform: translateX(-100%);
    }

    .bars {
        display: grid;
        grid-template-columns: 20px minmax(0, 1fr);
        gap: 8px;
    }

    .bars > * {
        height: 36px;
    }

    .bars > ha-icon,
    .bars > svg {
        height: 20px;
        justify-self: center;
    }

    .bars > ha-icon {
        align-items: center;
        --mdc-icon-size: 18px;
    }

    .bars > ha-icon,
    .head ha-icon {
        color: var(--day);
    }

    .bar {
        overflow: visible;
    }

    .bar .now {
        stroke: var(--primary-text-color);
        stroke-width: 2;
    }

    .bar .time {
        fill: var(--primary-text-color);
    }

    .bar .time.minor,
    .letter {
        fill: var(--secondary-text-color);
    }

    /* The compass and the tiles. */

    .overhead {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 196px;
    }

    .overhead.alone {
        justify-content: center;
    }

    .side {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 8px;
    }

    .two {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }

    .tile {
        box-sizing: border-box;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    .tile p {
        margin: 0;
        font-size: 12px;
        line-height: 17px;
        color: var(--secondary-text-color);
    }

    .head {
        display: flex;
        align-items: center;
        gap: 6px;
        height: 24px;
        margin-bottom: 2px;
        --mdc-icon-size: 20px;
    }

    .head b {
        min-width: 0;
        font-size: 15px;
        line-height: 24px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* The next rising or setting is longer than a title. */
    .narrow .untitled .look-title {
        font-size: 18px;
    }

    .narrow .tile:not(.wide, .large) {
        padding-inline: 7px;
    }

    .narrow .head {
        gap: 5px;
    }

    .narrow .head b {
        font-size: 13px;
    }

    .tile.wide {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        column-gap: 12px;
    }

    .tile.wide p:nth-of-type(odd) {
        text-align: end;
    }

    .tile.wide p:nth-of-type(1) {
        line-height: 24px;
    }

    .tile.large {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .about {
        flex: 1;
        min-width: 0;
    }

    .name {
        font-size: 18px;
        line-height: 24px;
    }

    .phases {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        height: 26px;
    }

    .phases > div {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
        white-space: nowrap;
    }

    /* The line, over a button that opens the whole card. */

    ha-card.line {
        justify-content: flex-start;
        padding: 0 12px;
    }

    .cover {
        position: absolute;
        inset: 0;
        padding: 0;
        border: 0;
        border-radius: inherit;
        background: none;
        cursor: pointer;
    }

    .cover:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .line .look-disc,
    .line .look-line-main,
    .line .look-line-rest {
        pointer-events: none;
    }

    ha-card.line > .look-line-main {
        flex: 0 1 auto;
    }

    ha-card.line > .look-line-rest {
        flex: 1 1 0;
    }

    /* As tall as the window lets it be, since the whole card is what it shows. */
    .look-dialog {
        padding: 0;
        max-height: calc(100dvh - 16px);
        overflow: auto;
    }

    .look-dialog > * {
        flex: none;
        width: 100%;
    }

    :host([in-dialog]) ha-card {
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
        --ha-card-background: transparent;
    }

    @media (hover: hover) {
        .cover:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }
    }
`;
