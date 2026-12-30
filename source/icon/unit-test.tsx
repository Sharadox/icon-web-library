// @vitest-environment happy-dom
import { join } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { compile } from "sass";
import { expect, test } from "vitest";
import { Icon } from "@sharadox/icon-web-library/icon";
import { ICON_PART_PATHS } from "@sharadox/icon-web-library/icon-part-path";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import type { IconName } from "@sharadox/icon-web-library/icon/type";

test("fills the named icon in the current color on the 32 grid, hidden from assistive technology", () => {
  const { container } = render(<Icon name="chevron-right" className="arrow" />);
  const svg = container.querySelector("svg")!;
  expect(svg.getAttribute("aria-hidden")).toBe("true");
  expect(svg.getAttribute("viewBox")).toBe("0 0 32 32");
  expect(svg.getAttribute("width")).toBe("1em");
  expect(svg.getAttribute("fill")).toBe("currentColor");
  expect(svg.hasAttribute("stroke")).toBe(false);
  expect(svg.getAttribute("class")).toBe("arrow");
});

test("draws the three corner styles, showing each by its custom property, rounded when none is set", () => {
  const { container } = render(<Icon name="check" />);
  const paths = [...container.querySelectorAll("path")];
  expect(paths.map((path) => path.getAttribute("d"))).toEqual([
    ICON_PATHS.check.square,
    ICON_PATHS.check.rounded,
    ICON_PATHS.check.circle,
  ]);
  expect(paths.map((path) => path.style.display)).toEqual([
    "var(--icon-corner-square, none)",
    "var(--icon-corner-rounded, inline)",
    "var(--icon-corner-circle, none)",
  ]);
});

test("a corner draws only that style, whatever the custom properties say", () => {
  const { container } = render(<Icon name="check" corner="circle" />);
  const paths = container.querySelectorAll("path");
  expect(paths).toHaveLength(1);
  expect(paths[0]!.getAttribute("d")).toBe(ICON_PATHS.check.circle);
  expect(paths[0]!.hasAttribute("style")).toBe(false);
});

test("with a label it is an image with that name", () => {
  render(<Icon name="zoom-in" label="Zoom" />);
  expect(screen.getByRole("img", { name: "Zoom" })).toBeTruthy();
});

test("has the icons applications need: accounts, notifications, editing and copying", () => {
  for (const name of [
    "bell",
    "copy",
    "pencil",
    "trash",
    "plus",
    "sign-out",
    "settings",
    "question",
    "key",
    "shield",
    "device",
    "clock",
    "gift",
    "download",
    "user",
    "users",
    "lock",
    "warning",
    "switch",
  ])
    expect(ICON_PATHS).toHaveProperty(name);
});

test("has the icons style pickers need: the system, black and white, and each corner style", () => {
  for (const name of ["monitor", "moon", "sun", "corner-square", "corner-rounded", "corner-circle"])
    expect(ICON_PATHS).toHaveProperty(name);
});

test("has the icons encryption badges need: a lock, an open lock and a shield with a lock", () => {
  for (const name of ["lock", "lock-open", "shield-lock"]) expect(ICON_PATHS).toHaveProperty(name);
});

test("has the icons the interface's pickers need: fewer and more", () => {
  for (const name of ["minus", "plus", "calendar", "menu"]) expect(ICON_PATHS).toHaveProperty(name);
});

test("has a slash with the weight of type, to set a product's name after a logotype", () => {
  // Geist SemiBold's slash at the size the brands draw their names on the 32 grid (baseline 24), centered.
  expect(ICON_PATHS.slash.rounded).toBe(ICON_PATHS.slash.square);
  expect(ICON_PATHS.slash.circle).toBe(ICON_PATHS.slash.square);
  expect(ICON_PATHS.slash.square).toBe("M11.36,26.42h2.77l6.51,-18.92h-2.77z");
});

test("has the icons a password field needs: an eye to show it, a crossed eye to hide it", () => {
  for (const name of ["eye", "eye-off"]) expect(ICON_PATHS).toHaveProperty(name);
});

test("has the icons application pieces need: search, uploads, images, menus, sorting, states, charts and media", () => {
  for (const name of [
    "search",
    "upload",
    "image",
    "more-horizontal",
    "more-vertical",
    "arrow-up",
    "arrow-down",
    "arrow-left",
    "arrow-right",
    "sort",
    "home",
    "information",
    "success",
    "error",
    "filter",
    "refresh",
    "rotate",
    "crop",
    "external",
    "link",
    "grip",
    "play",
    "pause",
    "chart-bar",
    "chart-pie",
    "chart-line",
    "qr-code",
    "code",
    "tag",
  ])
    expect(ICON_PATHS).toHaveProperty(name);
});

test("an old `strokeWidth` is still accepted and ignored, so pieces passing it keep working until they drop it", () => {
  const { container } = render(<Icon name="check" strokeWidth={2.5} />);
  expect(container.querySelector("svg")!.hasAttribute("stroke-width")).toBe(false);
});

test("has the icons pagination and loading need: first, last, double chevrons and a spinner", () => {
  for (const name of [
    "chevron-bar-left",
    "chevron-bar-right",
    "chevron-double-left",
    "chevron-double-right",
    "chevron-double-up",
    "chevron-double-down",
    "spinner",
  ])
    expect(ICON_PATHS).toHaveProperty(name);
});

test("an icon drawn in parts draws each part as its own path, numbered in order, in each corner style", () => {
  const { container } = render(<Icon name="spinner" />);
  const groups = [...container.querySelectorAll("svg > g")];
  expect(groups.map((group) => group.getAttribute("style"))).toEqual([
    "display: var(--icon-corner-square, none);",
    "display: var(--icon-corner-rounded, inline);",
    "display: var(--icon-corner-circle, none);",
  ]);
  const bars = [...groups[1]!.querySelectorAll("path")];
  expect(bars.map((bar) => bar.getAttribute("d"))).toEqual(ICON_PART_PATHS.spinner.rounded);
  expect(bars.map((bar) => bar.style.getPropertyValue("--icon-part"))).toEqual([
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
  ]);
  expect(bars.every((bar) => bar.style.getPropertyValue("--icon-parts") === "8")).toBe(true);
});

test("an icon drawn in parts with a corner draws only that style's parts", () => {
  const { container } = render(<Icon name="spinner" corner="square" />);
  const group = container.querySelector("svg > g")!;
  expect(group.hasAttribute("style")).toBe(false);
  expect([...group.querySelectorAll("path")].map((bar) => bar.getAttribute("d"))).toEqual(
    ICON_PART_PATHS.spinner.square,
  );
  expect(container.querySelectorAll("path")).toHaveLength(8);
});

test("has the text alignment icons: left, center, right and justify", () => {
  for (const name of ["align-left", "align-center", "align-right", "align-justify"])
    expect(ICON_PATHS).toHaveProperty(name);
});

/** The paths drawn for each direction of a relative icon, in the order of the direction groups. */
const directionPaths = (container: HTMLElement) =>
  [...container.querySelectorAll("svg > g")].map((group) => ({
    direction: group.getAttribute("class"),
    paths: [...group.querySelectorAll("path")].map((path) => path.getAttribute("d")),
  }));

test("a relative name draws its left shape for left-to-right text and its right shape for right-to-left text", () => {
  const { container } = render(<Icon name="chevron-start" />);
  expect(directionPaths(container)).toEqual([
    { direction: "leftToRight", paths: Object.values(ICON_PATHS["chevron-left"]) },
    { direction: "rightToLeft", paths: Object.values(ICON_PATHS["chevron-right"]) },
  ]);
  // Each direction still shows the corner style the page chose.
  expect(
    [...container.querySelectorAll(".leftToRight > path")].map((path) => (path as SVGElement).style.display),
  ).toEqual([
    "var(--icon-corner-square, none)",
    "var(--icon-corner-rounded, inline)",
    "var(--icon-corner-circle, none)",
  ]);
});

test("an end name draws the right shape for left-to-right text and the left one for right-to-left text", () => {
  const { container } = render(<Icon name="arrow-end" corner="square" />);
  expect(directionPaths(container)).toEqual([
    { direction: "leftToRight", paths: [ICON_PATHS["arrow-right"].square] },
    { direction: "rightToLeft", paths: [ICON_PATHS["arrow-left"].square] },
  ]);
});

test("every icon with a left and a right shape has a start and an end name", () => {
  const names = Object.keys(ICON_PATHS);
  const pairs = names
    .filter((name) => name.endsWith("-left") && names.includes(name.replace(/-left$/, "-right")))
    .map((name) => name.replace(/-left$/, ""));
  expect(pairs.sort()).toEqual(["align", "arrow", "chevron", "chevron-bar", "chevron-double"]);
  for (const base of pairs) {
    const { container, unmount } = render(<Icon name={`${base}-start` as IconName} corner="rounded" />);
    expect(directionPaths(container).map((group) => group.paths[0])).toEqual([
      ICON_PATHS[`${base}-left` as keyof typeof ICON_PATHS].rounded,
      ICON_PATHS[`${base}-right` as keyof typeof ICON_PATHS].rounded,
    ]);
    unmount();
  }
});

test("an absolute name is drawn as it is, whatever the direction", () => {
  const { container } = render(
    <div dir="rtl">
      <Icon name="chevron-left" />
    </div>,
  );
  expect(container.querySelectorAll("g")).toHaveLength(0);
  expect([...container.querySelectorAll("path")].map((path) => path.getAttribute("d"))).toEqual(
    Object.values(ICON_PATHS["chevron-left"]),
  );
});

test("a relative icon is still one image, named by its label", () => {
  const { container } = render(<Icon name="chevron-double-end" label="Last Page" />);
  expect(within(container).getAllByRole("img")).toHaveLength(1);
  expect(within(container).getByRole("img", { name: "Last Page" }).querySelectorAll("svg")).toHaveLength(0);
});

test("the stylesheet hides the shape of the other direction, by the text's direction, with no weight to win over", () => {
  const sheet = compile(join(process.cwd(), "source/icon/index.module.scss")).css.replace(/\s+/g, " ");
  expect(sheet).toContain(":where(.leftToRight:dir(rtl)), :where(.rightToLeft:dir(ltr)) { display: none; }");
});
