# Changelog

What changed in each version of `@sharadox/icon-web-library`, newest first.

## 0.12.1

Documentation from one source: documentation.json, llms.txt and the README are written from the JSDoc and the guide (source/guide/index.md, the README's prose) by library-build-web-library's documentation-generate; lint fails when they are out of date. documentation.json ships in the package; the homepage is the library's section of sharadox.com/documentation.

## 0.12.0

A new icon, email-open: an opened envelope, its flap folded up, for marking a message read.

## 0.11.0

New icons for style pickers: moon, monitor, and corner-square, corner-rounded and corner-circle.

## 0.10.0

Two new icons for encryption badges: lock-open (a padlock with its shackle lifted off) and shield-lock (a shield with a padlock in it).

## 0.9.1

The slash icon, with the weight of type (Geist SemiBold's, on the brands' name baseline), for "Sharadox / Design"; drawings take `glyph` shapes, filled exactly as drawn in every corner style.

## 0.9.0

Icons for application pieces, drawn on the 32 grid in the three corner styles: search, upload, image, more-horizontal, more-vertical, arrow-up, arrow-down, arrow-left, arrow-right, sort, home, information, success, error, filter, refresh, rotate, crop, external, link, grip, play, pause, chart-bar, chart-pie, chart-line, qr-code, code and tag.

Direction: `Icon` also takes relative names (`chevron-start`/`-end`, `chevron-double-start`/`-end`, `chevron-bar-start`/`-end`, `arrow-start`/`-end`, `align-start`/`-end`), one for every icon with a `-left` and a `-right` shape. It draws the absolute shape that matches the reading direction, chosen by CSS (`:dir()`), so it is right on the server with no flash. Absolute names never change. New `align-left`, `align-center`, `align-right` and `align-justify` icons. `chevron-first` and `chevron-last` are renamed `chevron-bar-left` and `chevron-bar-right`.

`align-justify` draws justified text: four lines, the last one shorter, so it no longer looks like `menu`.

## 0.8.0

Every line icon redrawn on a 32 grid with lines 4 units thick, in three corner styles: square, rounded (radius 1, the default) and circle (radius 2).

- `Icon` fills outlines in the current color (viewBox `0 0 32 32`, no stroke). It draws the three versions and shows one by the custom properties `--icon-corner-square`, `--icon-corner-rounded` and `--icon-corner-circle` (rounded when none is set); `corner` forces one. The README has the three CSS rules a design system adds.
- `icon-centerline`: `ICON_CENTERLINES` (the drawings) and `IconDrawing`; `ICON_PATHS` is generated from them by `pnpm icon-paths`.
- `strokeWidth` is deprecated and ignored (the outlines are filled, so there is no stroke to weigh; pick the size with
  `font-size`): pieces still passing it keep working. Breaking: `ICON_PATHS[name]` is now `{ square, rounded, circle }`, not one path, and the paths are filled outlines on the 32 grid, not stroked lines on the 24 grid. CSS that stroked or filled an icon's path (`stroke`, `fill: none`) no longer applies the same way. The pointer and the call handset are solid.

## 0.7.0

Icons for applications: bell, copy, pencil, trash, plus, minus, calendar, menu, sign-out, settings, question, key, shield, device, clock, gift, download, user, users, lock, eye, eye-off, warning and switch.

## 0.6.2

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.6.1

No side effects declared (the package ships no stylesheets), so bundlers drop what isn't used.

## 0.6.0

Flag Flag({ country, label?, className? }): a country's flag by ISO 3166-1 alpha-2 code, svg 1.5em × 1em (3:2, slice); flag-svg FLAG_SVGS (245 countries with a phone calling code, { viewBox, body }) and type FlagCountry; from country-flag-icons (MIT, NOTICE.md); ~47 KB gzipped, import only where flags show

## 0.5.0

Document-check, euro, package, truck, wrench, bolt, pointer (fill it for a solid mouse pointer)

## 0.4.0

BrandIcon and BRAND_ICON_PATHS (filled brand marks: facebook, instagram, tiktok, youtube, x, threads, pinterest, linkedin, google; Simple Icons CC0, LinkedIn drawn here)

## 0.3.0

Check (a tick: done, included)

## 0.2.0

Sun

## 0.1.0

First release
