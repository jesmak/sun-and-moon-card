# Sun and moon card

Home Assistant dashboard card for the sun and the moon, with their paths across the sky, when they rise and set, how long
the day is, and the moon's phases.

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<p>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/day-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/day-light.png"
      width="400"
      alt="The sun's and the moon's paths through a May day over the day's own sky, the day's length and twilight under them, a large picture of the moon two thirds lit, and the dates of its next four phases"
    />
  </picture>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/compass-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/compass-light.png"
      width="400"
      alt="A lower chart of the day, and under it the sky seen from above with the sun in the northwest and the moon in the south, beside the details of both"
    />
  </picture>
</p>

## What is it?

A custom card that shows where the sun and the moon are now and where they go today. A chart draws both of their paths
over the colours of the day's sky, from night through twilight to day, with the times they rise and set. Another view of
the same chart shows the daylight of the whole year. Under them are the day's length and how much it has changed since
yesterday, the twilight, the moon as it looks in your sky right now, and the dates of its next phases.

Every part can be left out, and the card can tell of the sun alone or the moon alone. There is also a single line that
opens the whole card.

The card works out everything from your home's location in Home Assistant, so it needs no entities, integrations or
internet access. It works anywhere, through a midnight sun and a polar night, and south of the equator, where the moon is
lit from the other side.

## Installation

### With the Marketplace

1. Open Settings › Marketplace, choose Add from link and paste `https://github.com/jesmak/sun-and-moon-card`
2. Open Sun and moon card in the Marketplace and choose Install
3. Refresh your browser

### Manual

1. Take `dist/sun-and-moon-card.js` from the source code of the [latest release][releases] and copy it to the
   `config/www` folder of your Home Assistant installation
2. In Home Assistant settings, open dashboards, click the three dots at the top right and open resources
3. Add a new resource with the path `/local/sun-and-moon-card.js` and type JavaScript
4. Refresh your browser

## Options

Every option can be set in the card's visual editor.

| Name           | Type    | Description                                                                                                                        | Default                                   |
| -------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `type`         | string  | `custom:sun-and-moon-card`                                                                                                         | required                                  |
| `layout`       | string  | `full`, or `line`, a single row that opens the full card. See [Layouts](#layouts)                                                  | `full`                                    |
| `bodies`       | string  | What the card tells of, `both`, `sun` or `moon`                                                                                    | `both`                                    |
| `show_header`  | boolean | The header, with the title, the next rising or setting, and whether it is day, twilight or night                                   | `true`                                    |
| `title`        | string  | Replaces the default title. A title of a space, or an empty one in YAML, hides it and puts the next rising or setting in its place | By `bodies`                               |
| `icon_mode`    | string  | `auto` follows the day, the twilight and the night, or the moon. `custom` is `icon`, and no icon without one                       | `custom` with an `icon`, otherwise `auto` |
| `icon`         | string  | An icon of your own, such as `mdi:telescope`, with `icon_mode: custom`                                                             |                                           |
| `icon_color`   | boolean | Whether the icon takes the colour of the day, the twilight, the night or the moon                                                  | `true`                                    |
| `show_day`     | boolean | The course of the day                                                                                                              | `true`                                    |
| `show_compass` | boolean | The sky seen from above                                                                                                            | `false`                                   |
| `show_sun`     | boolean | The sun's details                                                                                                                  | `true`                                    |
| `show_moon`    | boolean | The moon's details                                                                                                                 | `true`                                    |
| `show_phases`  | boolean | The dates of the moon's next four phases                                                                                           | `true`                                    |
| `day_style`    | string  | The course of the day as a `chart`, or as a lower `bar` for each                                                                   | `chart`                                   |
| `chart_rows`   | number  | The chart's height in a dashboard's rows, `1`, `2` or `3`. The chart also takes what the card's rows leave over                    | `3`                                       |
| `show_year`    | boolean | The button that turns the chart to the whole year's daylight                                                                       | `true`                                    |
| `moon_size`    | string  | The moon's details with a `large` picture on a row of their own, or a `small` one beside the sun's                                 | `large`                                   |

## What it shows

- **The header** has the next sunrise or sunset and how soon it is, and a pill that says whether it is day, twilight or
  night. On a card of the moon alone it is the next moonrise or moonset, and whether the moon is up.
- **The course of the day**, from midnight to midnight, with the height of the sun and the moon in degrees. What is under
  the horizon is dashed. Point at the chart, tap it or move along it with the arrow keys to see where both are at any
  moment.
- **The year**, behind a button on the chart. Every third day is a column from midnight to midnight, light when the sun is
  up and violet in twilight. Where the clocks are changed, each change is a step.
- **The sky seen from above**, with north at the top. The edge is the horizon and the middle is straight up. The paths are
  today's, and the dotted lines are the sun's on the longest and the shortest day of the year. Under the horizon the sun is
  a ring on the edge and the moon is faint.
- **The sun's details** are the day's length and when twilight starts and ends. With them are how much longer or shorter
  the day is than yesterday, when the sun rises and sets, how high it gets or where it is now, by what the rest of the card
  already shows. Twilight is civil twilight, while the sun is less than six degrees under the horizon.
- **The moon's details** are its phase and when it rises or sets next. With them are how much of it is lit, the date of the
  next new or full moon or where it is now, in the same way. Its picture is turned as it is in your sky at that moment.
- **The next phases** are the dates of the next new moon, first quarter, full moon and last quarter.

<p>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/year-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/year-light.png"
      width="510"
      alt="The year's daylight as a chart, widest in June when twilight lasts all night, with a marker at the present day and hour"
    />
  </picture>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/bars-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/bars-light.png"
      width="510"
      alt="The day as two bars, one in the colours of the sky with the sunrise and the sunset and one for when the moon is up, and the details of the sun and the moon side by side"
    />
  </picture>
</p>

## Layouts

- **`full`**, the default, has the parts you choose. The parts of one body are left out when `bodies` is the other.
- **`line`** is a single row with the next sunrise or sunset and the moon's phase. For the sun alone it has the day's length
  in the phase's place, and for the moon alone the phase and the next moonrise or moonset. Pressing it opens the full card
  over it, with the parts you have chosen.

<p>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/moon-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/moon-light.png"
      width="510"
      alt="A card of the moon alone, with when it sets, a large picture of it and its next four phases"
    />
  </picture>
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/line-dark.png"
    />
    <img
      src="https://raw.githubusercontent.com/jesmak/sun-and-moon-card/main/docs/images/line-light.png"
      width="510"
      alt="The line layout, a single row with when the sun sets and the moon's phase"
    />
  </picture>
</p>

## Sizes

The card's height follows from the parts it shows and is always a whole number of a dashboard's rows, 8 by default. The
layout tab can't change it, but `chart_rows`, `day_style` and `moon_size` can.

The full card takes a whole section. The line can be made as narrow as three quarters of one.

## Examples

### Everything, with the chart lower

```yaml
type: custom:sun-and-moon-card
show_compass: true
moon_size: small
chart_rows: 1
```

### Only the moon

```yaml
type: custom:sun-and-moon-card
bodies: moon
show_day: false
```

### A low card with bars

```yaml
type: custom:sun-and-moon-card
day_style: bar
moon_size: small
show_phases: false
```

### A line that opens the full card

```yaml
type: custom:sun-and-moon-card
layout: line
```

## Data

The card calculates everything in the browser, from the location and the elevation in Home Assistant's settings, and fetches
nothing. The times are in Home Assistant's time zone, or in the browser's if you have chosen that in your profile. The
formulas are from Jean Meeus' _Astronomical Algorithms_.

- **The sun's times** are those of Home Assistant's own `sun.sun`, to within a few seconds. As there, the home's elevation
  makes the sun rise earlier and set later, so the times differ by some minutes from an almanac's, which are for sea level.
- **The moon's times** are for a level horizon, as in an almanac. They and the phases have been compared with the
  [US Naval Observatory's](https://aa.usno.navy.mil/data) and are within two minutes of them.
- **The phase's name** is a main phase's for the whole of the day it falls on and for half a day around it.

Hills, trees and buildings aren't known to the card.

## Translating

The card's texts are in `src/localize/languages/`, one JSON file per language, named by its language code, such as
`en.json` and `fi.json`. To add a language, copy `en.json` to the new language's code, such as `sv.json`, and translate
the values. A file may name a region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the
language alone (`pt.json`), and then to English. Nothing else needs changing. The card finds the file by itself and uses
it when Home Assistant is set to that language.

| Language | State      |
| -------- | ---------- |
| English  | Up to date |
| Finnish  | Up to date |

A text left out falls back to English. The names of the days and months, the clock and the numbers come from the browser,
in Home Assistant's language.

## Development

Requires Node 22.13 or newer.

```
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `dist/sun-and-moon-card.js`, which is the
file the Marketplace installs and is committed to the repository.

| Path                       | What it contains                                                |
| -------------------------- | --------------------------------------------------------------- |
| `src/sun-and-moon-card.ts` | The card itself                                                 |
| `src/editor.ts`            | The visual editor                                               |
| `src/astronomy.ts`         | Where the sun and the moon are, and when they cross the horizon |
| `src/sky.ts`               | A home's days, phases and years, each calculated once           |
| `src/words.ts`             | What the card says of them                                      |
| `src/draw.ts`              | The chart, the bars, the sky from above and the moon            |
| `src/size.ts`              | The parts and the card's height                                 |
| `src/zone.ts`              | The calendar days of a time zone                                |
| `src/look.ts`              | The parts my cards share, such as the header and the dialog     |
| `src/localize/languages/`  | The card's texts, one JSON file per language                    |
| `docs/screenshots.json`    | The README's screenshots, and the time they are taken at        |
| `tests/`                   | Tests, run with vitest                                          |

## Contributing

Pull requests are welcome. Open them against the `dev` branch, where the work for the next release is collected.
`main` holds the latest release and moves only when a new one is made, so this README always describes the released
version.

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

<a href="https://www.buymeacoffee.com/jesmak"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-black.png" height="40" alt="Buy me a coffee"></a>

## License

MIT, see [LICENSE](LICENSE).

[releases-shield]: https://img.shields.io/github/release/jesmak/sun-and-moon-card.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/sun-and-moon-card?style=for-the-badge
[releases]: https://github.com/jesmak/sun-and-moon-card/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/sun-and-moon-card/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Custom-orange.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=sun-and-moon-card&category=plugin
[license-shield]: https://img.shields.io/github/license/jesmak/sun-and-moon-card.svg?style=for-the-badge
