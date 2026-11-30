// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Icon } from "@sharadox/icon-web-library/icon";
import { ICON_PART_PATHS } from "@sharadox/icon-web-library/icon-part-path";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";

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

test("has the icons the interface's pickers need: fewer and more", () => {
  for (const name of ["minus", "plus", "calendar", "menu"]) expect(ICON_PATHS).toHaveProperty(name);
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
    "chevron-first",
    "chevron-last",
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
