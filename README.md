# @sharadox/icon-web-library

Line icons for every Sharadox site: one React component, drawn on a 32 grid with lines 4 units thick, filled in the current color, in three corner styles (square, rounded, circle).

```tsx
import { Icon } from "@sharadox/icon-web-library/icon";

<button aria-label="Next photo">
  <Icon name="chevron-right" />
</button>;
```

- **`icon`:** `Icon({ name, label?, corner?, className? })`. The icon is one em square and takes the text's color, so it sizes and colors with the words around it. It is decorative (hidden from assistive technology) unless it has a `label`. Types: `IconName`, `IconCorner` (`"square" | "rounded" | "circle"`), `IconProperties` (from `icon/type`).
- **`icon-path`:** `ICON_PATHS`, every icon's filled outline in each corner style: `ICON_PATHS.check.rounded` is path data on the 32 grid. Generated; never edit it by hand.
- **`icon-centerline`:** `ICON_CENTERLINES`, how every icon is drawn (the source `ICON_PATHS` is generated from), and the `IconDrawing` type (from `icon-centerline/type`).
- **`brand-icon`:** `BrandIcon({ name, label?, className? })`, a brand's mark (social networks, Google reviews) filled in the current color, one em square. A link with only a mark needs a `label`.
- **`brand-icon-path`:** `BRAND_ICON_PATHS`: facebook, instagram, tiktok, youtube, x, threads, pinterest, linkedin, google. From Simple Icons (CC0 1.0), except LinkedIn, drawn here.
- **`flag`:** `Flag({ country, label?, className? })`, a country's flag by ISO code (`"PT"`), 1.5 by 1 em. Decorative unless it has a `label`.
- **`flag-svg`:** `FLAG_SVGS`, the 245 countries that have a phone calling code, and the `FlagCountry` type. From country-flag-icons (MIT, see `NOTICE.md`). It is one module of about 160 KB (47 KB compressed), so import it only where flags are shown.

The icons:

- chevrons (left, right, up, down)
- close, check, expand, zoom-in
- call, sms, whatsapp, email, directions
- sun, cookie
- document-check, euro, package, truck, wrench, bolt, pointer (work and activity: approved, paid, ordered, delivered, installed, automatic; the pointer and the call handset are solid)
- bell, copy, pencil, trash, plus, minus, calendar, menu, sign-out, settings, question, key, shield, device, clock, gift, download, user, users, lock, eye, eye-off, warning, switch (applications: accounts, notifications, editing)
- search, upload, image, crop, rotate, refresh, filter, sort, more-horizontal, more-vertical, grip, home, external, link, tag, code, qr-code (application pieces: fields, uploads, tables, menus, dragging)
- arrow-up, arrow-down, arrow-left, arrow-right (an arrow with a shaft, where a chevron would say "open" rather than "move")
- information, success, error (with warning: the states of a notification or a message)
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

## Drawing an icon

An icon is drawn in `source/icon-centerline` as SVG path data along the middle of its lines, on the 32 grid:

- lines are 4 units thick once outlined: keep centerlines at least 8 apart (4 of space between lines) and about 4 to 6 from the edge, so the drawing sits 2 to 4 units from it, centered;
- a subpath of no length (`M16 23h0`) is a 4 by 4 dot;
- `{ line, solid }`: `solid` is closed path data filled in, its edge 2 units outside the path, like a line's (the pointer, the call handset, the pupil of the eyes);
- `{ line, cut }`: a `cut` line is drawn over the rest with 2 units of space either side (the slash of eye-off);
- a line ending on another line ends 2 units short of it (its square end reaches the rest), and corners sharper than 60 degrees are cut flat in the square and rounded styles.

Then `pnpm icon-paths` writes `source/icon-path/index.ts`. The generator (`source/icon-outline`, a development tool left out of the package) outlines each drawing with Paper.js and paperjs-offset: square strokes 2 each side, mitered with square ends; rounded strokes 1 each side, mitered, then grows the whole by 1 with round corners (rounding every outer corner by 1); circle strokes 2 each side with round joins and ends. A test fails while the committed outlines and the drawings disagree, and another while an icon leaves the box or its middle.

## Develop

`pnpm verify` runs formatting, lint, type-check, tests with 100% coverage and the build. Branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

Licença Sharadox de Código Aberto, versão 0.1.0. See [português](LICENCA.md) (the binding text) and the [English translation](LICENSE.md). The flags come from country-flag-icons (MIT) and the brand marks from Simple Icons (CC0): see `NOTICE.md`.
