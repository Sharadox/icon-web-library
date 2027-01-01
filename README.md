# @sharadox/icon-web-library

Line icons for every Sharadox site: one React component, drawn on a 32 grid with lines 4 units thick, filled in the current color, in three corner styles (square, rounded, circle).

```tsx
import { Icon } from "@sharadox/icon-web-library/icon";

<button aria-label="Next photo">
  <Icon name="chevron-end" />
</button>;
```

- **`icon`:** `Icon({ name, label?, corner?, className? })`. The icon is one em square and takes the text's color, so it sizes and colors with the words around it. It is decorative (hidden from assistive technology) unless it has a `label`. `name` is an absolute name (`chevron-left`), drawn as it is, or a relative one (`chevron-start`), drawn by the direction of the text (see [Direction](#direction)). Types: `IconName` (both), `AbsoluteIconName`, `RelativeIconName`, `IconCorner` (`"square" | "rounded" | "circle"`), `IconProperties` (from `icon/type`).
- **`icon-path`:** `ICON_PATHS`, every absolute icon's filled outline in each corner style: `ICON_PATHS.check.rounded` is path data on the 32 grid. Generated; never edit it by hand.
- **`icon-part-path`:** `ICON_PART_PATHS`, the parts of every icon drawn in parts, each its own outline, in order, in each corner style: `ICON_PART_PATHS.spinner.rounded` is an array of eight path data strings, the spinner's bars clockwise from twelve o'clock (index 0 at twelve, 2 at three, 4 at six, 6 at nine). Joined, they are the icon's `ICON_PATHS` outline. Generated; never edit it by hand.
- **`icon-centerline`:** `ICON_CENTERLINES`, how every icon is drawn (the source `ICON_PATHS` is generated from), and the `IconDrawing` type (from `icon-centerline/type`).
- **`brand-icon`:** `BrandIcon({ name, label?, className? })`, a brand's mark (social networks, Google reviews) filled in the current color, one em square. A link with only a mark needs a `label`.
- **`brand-icon-path`:** `BRAND_ICON_PATHS`: facebook, instagram, tiktok, youtube, x, threads, pinterest, linkedin, google. From Simple Icons (CC0 1.0), except LinkedIn, drawn here.
- **`flag`:** `Flag({ country, label?, className? })`, a country's flag by ISO code (`"PT"`), 1.5 by 1 em. Decorative unless it has a `label`.
- **`flag-svg`:** `FLAG_SVGS`, the 245 countries that have a phone calling code, and the `FlagCountry` type. From country-flag-icons (MIT, see the third-party notices in `LICENSE.md`). It is one module of about 160 KB (47 KB compressed), so import it only where flags are shown.

The icons:

- chevrons (left, right, up, down; `chevron-bar-left` and `chevron-bar-right` point to a side against a bar, for the first and last page; `chevron-double-left`, `chevron-double-right`, `chevron-double-up` and `chevron-double-down` are two parallel chevrons, like « and », for a long way back or forward, or collapsing and expanding a panel)
- spinner (eight bars round the middle like a clock's hours, all alike and still, drawn in parts so a component animates each bar)
- close, check, expand, zoom-in
- slash (with the weight of type rather than the 4-unit line: Geist SemiBold's slash at the size the brands draw their names, on their baseline, to set a product's name after a logotype, "Sharadox / Design")
- call, sms, whatsapp, email, email-open (an opened envelope: read), directions
- sun, moon, monitor (styles: White, Black, the system), corner-square, corner-rounded, corner-circle (a corner drawn in each corner style), cookie
- document-check, euro, package, truck, wrench, bolt, pointer (work and activity: approved, paid, ordered, delivered, installed, automatic; the pointer and the call handset are solid)
- bell, copy, pencil, trash, plus, minus, calendar, menu, sign-out, settings, question, key, shield, device, clock, gift, download, user, users, lock, eye, eye-off, warning, switch (applications: accounts, notifications, editing)
- lock-open (a padlock with its shackle lifted off on the right: not encrypted), shield-lock (a shield with a solid padlock in it: end-to-end encrypted) (encryption badges)
- search, upload, image, crop, rotate, refresh, filter, sort, more-horizontal, more-vertical, grip, home, external, link, tag, code, qr-code (application pieces: fields, uploads, tables, menus, dragging)
- arrow-up, arrow-down, arrow-left, arrow-right (an arrow with a shaft, where a chevron would say "open" rather than "move")
- information, success, error (with warning: the states of a notification or a message)
- align-left, align-center, align-right (three lines: text alignment), align-justify (four lines, the last shorter: justified text)
- play, pause, chart-bar, chart-pie, chart-line (media and charts)

Sites use these instead of text arrows (→ ↑ ×), so every arrow on every site is the same drawing.

## Corner styles

Every icon comes in three versions, matching an interface's corner style:

- **square:** sharp corners and square line ends;
- **rounded** (the default): corners and ends rounded by 1 unit of the 32 grid;
- **circle:** corners and ends rounded by 2, a line's full half thickness (round ends).

Inner corners stay sharp in all three, as with any stroke. `Icon` draws the three outlines and shows one through three CSS custom properties, each a `display` value: `--icon-corner-square` (`none` when unset), `--icon-corner-rounded` (`inline` when unset) and `--icon-corner-circle` (`none` when unset). With nothing set, the rounded version shows. A design system switches every icon under an element by setting the three there, for example by a `data-style-corner` attribute:

```css
[data-style-corner="square"] {
  --icon-corner-square: inline;
  --icon-corner-rounded: none;
  --icon-corner-circle: none;
}
[data-style-corner="rounded"] {
  --icon-corner-square: none;
  --icon-corner-rounded: inline;
  --icon-corner-circle: none;
}
[data-style-corner="circle"] {
  --icon-corner-square: none;
  --icon-corner-rounded: none;
  --icon-corner-circle: inline;
}
```

Custom properties are inherited, so a style set on any ancestor reaches every icon inside it, and an inner element can set another. `corner` forces one version (`<Icon name="check" corner="circle" />` draws only that outline, whatever the properties say); use it where the style is known and the page should carry one path instead of three.

## Icons in parts

An icon drawn in parts (the spinner) draws each corner version as a `<g>` (carrying the `display` custom property) holding one `<path>` per part, in order, each with the custom properties `--icon-part` (its place, from 0) and `--icon-parts` (how many). Nothing moves in the icon itself; a stylesheet animates the parts, for example fading the spinner's bars in turn, clockwise:

```css
.spinner path {
  animation: fade 1s linear infinite;
  animation-delay: calc((var(--icon-part) / var(--icon-parts) - 1) * 1s);
}
@keyframes fade {
  from {
    opacity: 1;
  }
  to {
    opacity: 0.25;
  }
}
```

## Direction

The library draws only absolute shapes: `chevron-left` points left in every language. Every icon with a left and a right shape also has two relative names, `-start` and `-end`, that `Icon` turns into the absolute shape by the direction of the text around it:

| Relative name                                | Left-to-right                                 | Right-to-left                                 |
| -------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `chevron-start`, `chevron-end`               | `chevron-left`, `chevron-right`               | `chevron-right`, `chevron-left`               |
| `chevron-double-start`, `chevron-double-end` | `chevron-double-left`, `chevron-double-right` | `chevron-double-right`, `chevron-double-left` |
| `chevron-bar-start`, `chevron-bar-end`       | `chevron-bar-left`, `chevron-bar-right`       | `chevron-bar-right`, `chevron-bar-left`       |
| `arrow-start`, `arrow-end`                   | `arrow-left`, `arrow-right`                   | `arrow-right`, `arrow-left`                   |
| `align-start`, `align-end`                   | `align-left`, `align-right`                   | `align-right`, `align-left`                   |

Use a relative name for what follows the reading direction (next and previous, a breadcrumb's separator, a submenu opening to the end, aligning text to its start) and an absolute one for what doesn't (a picture that turns left, a vertical list's up and down).

`Icon` draws both shapes of a relative name, each in its own `<g>`, and its CSS module hides the one of the other direction with `:where(…:dir(rtl))` and `:where(…:dir(ltr))`. The browser picks the shape while laying out the page, from the `dir` of the page or of any element around the icon, so it is right from the first paint, rendered on the server, with no script and no flash. The rules weigh nothing (`:where`), so a page's own rule wins. The icon stays one image (`aria-hidden`, or `role="img"` with its `label`). The stylesheet is a CSS module, imported by the component: bundlers such as Next.js include it, and no global CSS is needed.

## Drawing an icon

An icon is drawn in `source/icon-centerline` as SVG path data along the middle of its lines, on the 32 grid:

- lines are 4 units thick once outlined: keep centerlines at least 8 apart (4 of space between lines) and about 4 to 6 from the edge, so the drawing sits 2 to 4 units from it, centered;
- a subpath of no length (`M16 23h0`) is a 4 by 4 dot;
- `{ line, solid }`: `solid` is closed path data filled in, its edge 2 units outside the path, like a line's (the pointer, the call handset, the pupil of the eyes);
- `{ parts: [drawing, …] }`: an ordered list of drawings, each outlined on its own (`ICON_PART_PATHS`) and joined into the icon (`ICON_PATHS`), so a component can address each part (the spinner's bars);
- `{ line, cut }`: a `cut` line is drawn over the rest with 2 units of space either side (the slash of eye-off);
- `{ glyph }`: closed path data filled exactly as drawn, the same in every corner style, for a mark that sits with type and takes its weight rather than the 4-unit line (the slash), joined to any lines and solid shapes without growing with them;
- a line ending on another line ends 2 units short of it (its square end reaches the rest), and corners sharper than 60 degrees are cut flat in the square and rounded styles.

Then `pnpm icon-path:build` writes `source/icon-path/index.ts` and `source/icon-part-path/index.ts`. The generator (`source/icon-outline`, a development tool left out of the package) outlines each drawing with Paper.js and paperjs-offset: square strokes 2 each side, mitered with square ends; rounded strokes 1 each side, mitered, then grows the whole by 1 with round corners (rounding every outer corner by 1); circle strokes 2 each side with round joins and ends. A test fails while the committed outlines and the drawings disagree, and another while an icon leaves the box or its middle.

## Develop

`pnpm verify` runs formatting, lint, type-check, tests with 100% coverage and the build. Branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

Licença de Código Aberto Sharadox (Sharadox Open Source License), versão 0.3.0. See [LICENSE.md](LICENSE.md): the [Portuguese text](source/license/portuguese.md) is the binding one, the [English translation](source/license/english.md) is for convenience. The flags come from country-flag-icons (MIT) and the brand marks from Simple Icons (CC0): see the third-party notices in [LICENSE.md](LICENSE.md).
