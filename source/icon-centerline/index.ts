import type { IconDrawing } from "@sharadox/icon-web-library/icon-centerline/type";

/**
 * Every icon as it is drawn: path data on a 32 by 32 grid along the middle of lines 4 units thick (a dot is 4 by 4),
 * kept 2 to 4 units from the edge. `ICON_PATHS` is generated from it (`pnpm icon-path:build`) in three corner styles.
 * Chevrons and the arrow icons are the arrows of every site; there are no text arrows anywhere. Only absolute
 * shapes are drawn (`-left`, `-right`): `Icon` turns the relative names (`-start`, `-end`) into them by direction.
 */
export const ICON_CENTERLINES = {
  "chevron-left": "M20.5 7l-9 9 9 9",
  "chevron-right": "M11.5 7l9 9-9 9",
  "chevron-up": "M7 20.5l9-9 9 9",
  "chevron-down": "M7 11.5l9 9 9-9",
  /** A chevron to the left against a bar: the first page in left-to-right text (`chevron-bar-start`). */
  "chevron-bar-left": "M23.5 7l-9 9 9 9 M7.5 7v18",
  /** A chevron to the right against a bar: the last page in left-to-right text (`chevron-bar-end`). */
  "chevron-bar-right": "M8.5 7l9 9-9 9 M24.5 7v18",
  /** Two chevrons to the left: back a long way, or collapse to the start. */
  "chevron-double-left": "M16 7l-9 9 9 9 M25 7l-9 9 9 9",
  /** Two chevrons to the right: forward a long way, or expand to the end. */
  "chevron-double-right": "M7 7l9 9-9 9 M16 7l9 9-9 9",
  /** Two chevrons up: to the top, or collapse upwards. */
  "chevron-double-up": "M7 16l9-9 9 9 M7 25l9-9 9 9",
  /** Two chevrons down: to the bottom, or expand downwards. */
  "chevron-double-down": "M7 7l9 9 9-9 M7 16l9 9 9-9",
  close: "M8 8l16 16M24 8 8 24",
  /**
   * A slash with the weight of type: Geist SemiBold's, at the size the brands draw their names on this grid (its
   * x-height 11.748, the baseline at 24), centered. It sets a product's name after a logotype, "Sharadox / Design",
   * on the name's baseline when both are drawn one em high.
   */
  slash: { glyph: "M11.358 26.42H14.13L20.642 7.5H17.87Z" },
  /** A tick: done, included. */
  check: "M6 16.5l6.5 6.5L26 9.5",
  /** Full screen: two corners pulling outwards. */
  expand: "M18 6h8v8M14 26H6v-8M25 7l-6 6M7 25l6-6",
  /** A magnifying glass with a plus: look closer. */
  "zoom-in": "M14 23a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M20.5 20.5 26 26 M14 11.5v5 M11.5 14h5",
  /** A telephone handset, solid. */
  call: {
    solid:
      "M8.5 6.7h3.6l1.8 4.5-2.2 1.4a12.2 12.2 0 0 0 7.7 7.7l1.4-2.2 4.5 1.8v3.6a1.8 1.8 0 0 1-1.9 1.8A17.9 17.9 0 0 1 6.7 8.6a1.8 1.8 0 0 1 1.8-1.9Z",
  },
  /** A speech bubble with three dots: a text message. */
  sms: "M4 4h24v16H13l-6 5v-5H4Z M10 12h0 M16 12h0 M22 12h0",
  /** A round speech bubble with a handset in it. */
  whatsapp: {
    line: "M12.24 25.84 5 27l.66-7.74A11 11 0 1 1 12.24 25.84Z",
    solid:
      "M13.5 13c.2-.4.5-.4.8-.4l.5 1.3-.5.7a5 5 0 0 0 2.6 2.6l.7-.5 1.3.5c0 .3 0 .6-.4.8-.5.4-1.4.5-2.2.2a6.9 6.9 0 0 1-3.1-3.1c-.4-.8-.2-1.6.2-2.2Z",
  },
  /** An envelope. */
  email: "M4 7h24v18H4Z M5 8l11 9 11-9",
  /** An opened envelope, its flap folded up into a peak: read. */
  "email-open": "M4 13l12-9 12 9v12H4Z M5 14l11 8 11-8",
  /** A map pin: where to go. */
  directions: "M16 27s-8-6.5-8-14a8 8 0 0 1 16 0c0 7.5-8 14-8 14Z M16 13h0",
  /** A sun with eight rays. */
  sun: "M16 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M16 4v1M16 27v1M4 16h1M27 16h1M7.51 7.51l.71.71M23.78 23.78l.71.71M7.51 24.49l.71-.71M23.78 8.22l.71-.71",
  /** A crescent moon: the dark style, night. */
  moon: "M14.09 5.17A11 11 0 1 0 26.83 17.91A10 10 0 0 1 14.09 5.17Z",
  /** A screen on a stand: a computer, the system's own setting. */
  monitor: "M4 6h24v15H4Z M16 21v4 M10 27h12",
  /** A sharp corner: the square corner style. */
  "corner-square": "M8 25V8h17",
  /** A softly rounded corner: the rounded corner style. */
  "corner-rounded": "M8 25V15a7 7 0 0 1 7-7h10",
  /** A quarter circle: the circle corner style, corners rounded all the way. */
  "corner-circle": "M8 25A17 17 0 0 1 25 8",
  /** A cookie with a bite and three crumbs (the cookie panel). */
  cookie: "M17.91 5.17A11 11 0 1 0 26.83 14.09A7 7 0 0 1 17.91 5.17Z M12.5 13.5h0 M14 20.5h0 M20.5 18.5h0",
  /** A page with a tick: approved, signed. */
  "document-check": "M7 4h12l6 6v18H7Z M11.5 17.5l3 3 6-6",
  /** The euro sign: a payment. */
  euro: "M24.43 8.34A10 10 0 1 0 24.43 23.66 M5 12h11 M5 20h11",
  /** A closed box: an order, a delivery to come. */
  package: "M4 9.5 16 4l12 5.5v13L16 28 4 22.5Z M5.82 10.33 16 15l10.18-4.67 M16 15v11",
  /** A delivery truck. */
  truck: {
    line: "M4 6h13v11H4Z M17 10h5l5 5v2H17",
    solid: "M9.5 22.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z M22.5 22.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
  },
  /** A wrench: work done by hand, an installation. */
  wrench: "M8 24l8.6-8.6 M19.55 6.08A5.5 5.5 0 1 0 25.92 12.46",
  /** A lightning bolt: done on its own, automatically. */
  bolt: "M18 4 7 18h9l-2 10 11-14h-9Z",
  /** The mouse pointer, solid. */
  pointer: { line: "M13 18l3.5 7.5", solid: "M8 5v17.5l5-4.5h7.5Z" },
  /** A bell: notifications. */
  bell: "M5 21h22 M9 21v-8a7 7 0 0 1 14 0v8 M13.5 27h5",
  /** Two overlapping sheets: copy. */
  copy: "M14 14h12v12H14Z M8 18H6V6h12v2",
  /** A pencil: edit. */
  pencil: "M6 26l1.5-6.5L20 7a3.54 3.54 0 0 1 5 5L12.5 24.5Z M17.5 9.5l5 5",
  /** A bin: delete. */
  trash: "M5 9h22 M12 9V5h8v4 M7 9l1.5 18h15L25 9 M16 15v6",
  /** A plus: add. */
  plus: "M16 6v20M6 16h20",
  /** A minus: take away, fewer. */
  minus: "M6 16h20",
  /** Three lines: open the menu. */
  menu: "M5 8h22 M5 16h22 M5 24h22",
  /** A calendar page: pick a date. */
  calendar: "M5 9h22v18H5Z M5 13h22 M11 5v4 M21 5v4",
  /** A door with an arrow leaving it: sign out. */
  "sign-out": "M13 5H6v22h7 M20 10l6 6-6 6 M24 16H13",
  /** A gear: settings. */
  settings:
    "M16 8.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15Z M25.5 16h2M16 25.5v2M6.5 16h-2M16 6.5v-2M22.72 22.72l1.41 1.41M9.28 22.72l-1.41 1.41M9.28 9.28l-1.41-1.41M22.72 9.28l1.41-1.41",
  /** A question mark in a circle: a tip. */
  question:
    "M16 4a12 12 0 1 1 0 24 12 12 0 0 1 0-24Z M12.5 12.5a3.5 3.5 0 1 1 5.2 3.06c-1 .55-1.7 1.3-1.7 2.44 M16 23h0",
  /** A key: a way in, an authenticator. */
  key: "M10 21.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z M15.5 16H28 M21.5 16v4 M27.5 16v5",
  /** A shield: security. */
  shield: "M16 4.5l9.5 3.5v7.5c0 5.6-4 9.6-9.5 12-5.5-2.4-9.5-6.4-9.5-12V8Z",
  /** A screen and a phone: devices. */
  device: "M18 19H4V6h20v3 M11.5 19v6 M7 26h9 M22 15h6v12h-6Z",
  /** A clock: activity, time. */
  clock: "M16 4.5a11.5 11.5 0 1 1 0 23 11.5 11.5 0 0 1 0-23Z M16 10v6.5l4.5 3",
  /** A gift box with a bow: a birthday. */
  gift: {
    line: "M8 15v12h16V15 M16 9v18 M16 9c-1.5-3.5-6-5.5-6.5-2.5 M16 9c1.5-3.5 6-5.5 6.5-2.5",
    solid: "M7 11h18v2H7Z",
  },
  /** An arrow into a tray: download. */
  download: "M16 5v12 M10 13l6 6 6-6 M6 27h20",
  /** A person: a profile. */
  user: "M16 14a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z M6.5 27.5c0-4.8 4.3-7.5 9.5-7.5s9.5 2.7 9.5 7.5",
  /** Two people: accounts, members. */
  users:
    "M11.5 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 27.5c0-4.3 3.4-7 7.5-7s7.5 2.7 7.5 7 M21.5 7a4 4 0 0 1 0 8 M23 20.6c3 .9 5 3.4 5 6.9",
  /** An open eye: show what is hidden (a password). */
  eye: {
    line: "M7 16c2.3-4.5 5.3-8 9-8s6.7 3.5 9 8c-2.3 4.5-5.3 8-9 8s-6.7-3.5-9-8Z",
    solid: "M16 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
  },
  /** A crossed-out eye: hide it again. */
  "eye-off": {
    line: "M7 16c2.3-4.5 5.3-8 9-8s6.7 3.5 9 8c-2.3 4.5-5.3 8-9 8s-6.7-3.5-9-8Z",
    solid: "M16 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
    cut: "M6 6l20 20",
  },
  /** A padlock: privacy, locked. */
  lock: "M6 14h20v13H6Z M10.5 14v-3.5a5.5 5.5 0 0 1 11 0V14 M16 20.5h0",
  /** A padlock with its shackle lifted off on the right: unlocked, not encrypted. */
  "lock-open": "M6 14h20v13H6Z M10.5 14v-4.5a5.5 5.5 0 0 1 10.8-1.5 M16 20.5h0",
  /** A shield with a padlock in it: protected end to end. */
  "shield-lock": {
    line: "M16 4.5l9.5 3.5v7.5c0 5.6-4 9.6-9.5 12-5.5-2.4-9.5-6.4-9.5-12V8Z",
    solid: "M14 16h4v3h-4Z",
    glyph: "M13 14.5V14a3 3 0 0 1 6 0v.5h-1.5V14a1.5 1.5 0 0 0-3 0v.5Z",
  },
  /** A triangle with an exclamation mark: a warning. */
  warning: "M16 3.5 29 26H3Z M16 14v2 M16 21h0",
  /** Two arrows turning: switch. */
  switch: "M5 10h17 M19 5l5 5-5 5 M27 22H10 M13 17l-5 5 5 5",
  /** A magnifying glass: search. */
  search: "M14 23a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M20.5 20.5 26 26",
  /** An arrow out of a tray: upload. */
  upload: "M16 19V7 M10 11l6-6 6 6 M6 27h20",
  /** A picture: a frame with a hill and the sun. */
  image: "M5 6h22v20H5Z M7 21l5-5 8 8 M20.5 12.5h0",
  /** Three dots in a row: more actions. */
  "more-horizontal": "M8 16h0 M16 16h0 M24 16h0",
  /** Three dots in a column: more actions. */
  "more-vertical": "M16 8h0 M16 16h0 M16 24h0",
  /** Arrows with a shaft: move, go that way. */
  "arrow-up": "M16 26V10 M8 15l8-8 8 8",
  "arrow-down": "M16 6v16 M8 17l8 8 8-8",
  "arrow-left": "M26 16H10 M15 8l-8 8 8 8",
  "arrow-right": "M6 16h16 M17 8l8 8-8 8",
  /** An arrow up beside an arrow down: sort. */
  sort: "M10 25V10 M6 11l4-4 4 4 M22 7v15 M18 21l4 4 4-4",
  /** A house: home. */
  home: { line: "M4 14.5 16 5l12 9.5 M8 12v15h16V12", solid: "M15 20h2v7h-2Z" },
  /** An i in a circle: information. */
  information: "M16 4a12 12 0 1 1 0 24 12 12 0 0 1 0-24Z M16 16v6 M16 10h0",
  /** A tick in a circle: done, it worked. */
  success: "M16 4a12 12 0 1 1 0 24 12 12 0 0 1 0-24Z M10.5 16l3.5 3.5 7-7",
  /** A cross in a circle: it failed. */
  error: "M16 4a12 12 0 1 1 0 24 12 12 0 0 1 0-24Z M12 12l8 8M20 12l-8 8",
  /** A funnel: filter. */
  filter: "M5 6h22l-7.5 9v11l-7-3.5V15Z",
  /** Two arrows chasing each other round: refresh. */
  refresh:
    "M5.66 14.18A10.5 10.5 0 0 1 24.04 9.25 M18.67 9.85 25.01 10.4 25.56 4.06 M26.34 17.82A10.5 10.5 0 0 1 7.96 22.75 M13.33 22.15 6.99 21.6 6.44 27.94",
  /** One arrow turning round: rotate. */
  rotate: "M25.18 18.46A9.5 9.5 0 1 1 22.72 9.28 M18.47 10.7h5.66V5.04",
  /** Two corners crossing: crop. */
  crop: "M9 4v19h19 M4 9h19v19",
  /** A box with an arrow leaving it: opens elsewhere. */
  external: "M24 20v6H6V8h6 M19 5h8v8 M25.5 6.5 15 17",
  /** Two chain links: a link. */
  link: "M18.47 22.72L16.35 24.84A6.5 6.5 0 0 1 7.16 15.65L9.28 13.53 M13.53 9.28L15.65 7.16A6.5 6.5 0 0 1 24.84 16.35L22.72 18.47 M12.46 19.54L19.54 12.46",
  /** Six dots: a handle to drag. */
  grip: "M12 8h0 M20 8h0 M12 16h0 M20 16h0 M12 24h0 M20 24h0",
  /** A triangle pointing right: play. */
  play: "M9 6v20l16-10Z",
  /** Two bars: pause. */
  pause: "M11 7v18 M21 7v18",
  /** Three bars: a bar chart. */
  "chart-bar": "M8 26v-8 M16 26V12 M24 26V6",
  /** A circle cut into slices: a pie chart. */
  "chart-pie": "M16 4.5a11.5 11.5 0 1 1 0 23 11.5 11.5 0 0 1 0-23Z M16 4.5V16h11.5",
  /** A line rising over two axes: a line chart. */
  "chart-line": "M5 5v22h22 M11 20l5-5 4 4 7-7",
  /** Three corner squares and some dots: a QR code. */
  "qr-code": "M5 5h7v7H5Z M20 5h7v7h-7Z M5 20h7v7H5Z M20 20h0 M27 27h0 M20 27h0 M27 20h0",
  /** Two angle brackets: code. */
  code: "M12 8l-8 8 8 8 M20 8l8 8-8 8",
  /**
   * Eight bars round the middle like a clock's hours: loading. Still, every bar alike; drawn in parts, clockwise from
   * twelve o'clock, so a component can fade each in turn (`ICON_PART_PATHS.spinner`).
   */
  spinner: {
    parts: [
      "M16 6.5V4",
      "M22.72 9.28l1.77-1.77",
      "M25.5 16H28",
      "M22.72 22.72l1.77 1.77",
      "M16 25.5V28",
      "M9.28 22.72l-1.77 1.77",
      "M6.5 16H4",
      "M9.28 9.28 7.51 7.51",
    ],
  },
  /** Three lines lined up on the left, ragged on the right: text aligned to the left. */
  "align-left": "M5 8h22 M5 16h14 M5 24h18",
  /** Three lines centered, ragged on both sides: centered text. */
  "align-center": "M5 8h22 M9 16h14 M7 24h18",
  /** Three lines lined up on the right, ragged on the left: text aligned to the right. */
  "align-right": "M27 8H5 M27 16H13 M27 24H9",
  /**
   * Four lines lined up on both sides, the last one shorter and on the left like the last line of a justified
   * paragraph: justified text (three full lines would be the menu).
   */
  "align-justify": "M5 7h22 M5 13h22 M5 19h22 M5 25h14",
  /** A price tag. */
  tag: "M5 5h11l11.5 11.5-11 11L5 16Z M11 11h0",
} as const satisfies Record<string, IconDrawing>;
