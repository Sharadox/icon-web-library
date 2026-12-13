// @vitest-environment node
import paper from "paper";
import { expect, test } from "vitest";
import {
  outlineIcon,
  outlineIconParts,
  outlineIcons,
  outlineIconsParts,
} from "@sharadox/icon-web-library/icon-outline";

test("sets Paper.js up on its own and gives the path data of a line's outline", () => {
  expect(paper.project).toBeNull();
  expect(outlineIcon("M8 16h16", "square")).toMatch(/^M[\d.,]+[hvl]/);
});

/** The filled area and the bounds of an outline's path data (after the generator has set Paper.js up). */
function measure(pathData: string) {
  const shape = new paper.CompoundPath(pathData);
  const { left, top, right, bottom } = shape.bounds;
  return {
    area: Math.abs(shape.area),
    bounds: [left, top, right, bottom].map((value) => Math.round(value * 100) / 100),
  };
}

/** The area a corner of radius `radius` takes away from a square corner. */
const cornerLoss = (radius: number) => radius * radius * (1 - Math.PI / 4);

test("a square line ends square: 4 units thick, reaching 2 past its ends", () => {
  const { area, bounds } = measure(outlineIcon("M8 16h16", "square"));
  expect(bounds).toEqual([6, 14, 26, 18]);
  expect(area).toBeCloseTo(80, 1);
});

test("a rounded line has corners of radius 1", () => {
  const { area, bounds } = measure(outlineIcon("M8 16h16", "rounded"));
  expect(bounds).toEqual([6, 14, 26, 18]);
  expect(area).toBeCloseTo(80 - 4 * cornerLoss(1), 1);
});

test("a circle line ends in half circles", () => {
  const { area, bounds } = measure(outlineIcon("M8 16h16", "circle"));
  expect(bounds).toEqual([6, 14, 26, 18]);
  expect(area).toBeCloseTo(80 - 4 * cornerLoss(2), 1);
});

test("a dot is 4 by 4, in every corner style", () => {
  const square = measure(outlineIcon("M16 16h0", "square"));
  expect(square.bounds).toEqual([14, 14, 18, 18]);
  expect(square.area).toBeCloseTo(16, 1);
  expect(measure(outlineIcon("M16 16h0", "rounded")).area).toBeCloseTo(16 - 4 * cornerLoss(1), 1);
  expect(measure(outlineIcon("M16 16h0", "circle")).area).toBeCloseTo(4 * Math.PI, 1);
});

test("a closed shape is a ring: its outer corners take the style, its inner corners stay sharp", () => {
  const square = "M8 8h16v16H8Z";
  expect(measure(outlineIcon(square, "square")).bounds).toEqual([6, 6, 26, 26]);
  expect(measure(outlineIcon(square, "square")).area).toBeCloseTo(400 - 144, 1);
  expect(measure(outlineIcon(square, "rounded")).area).toBeCloseTo(400 - 144 - 4 * cornerLoss(1), 1);
  expect(measure(outlineIcon(square, "circle")).area).toBeCloseTo(400 - 144 - 4 * cornerLoss(2), 1);
});

test("a solid shape is filled, its edge 2 units outside the drawn line", () => {
  const solid = { solid: "M12 12h8v8h-8Z" };
  expect(measure(outlineIcon(solid, "square")).bounds).toEqual([10, 10, 22, 22]);
  expect(measure(outlineIcon(solid, "square")).area).toBeCloseTo(144, 1);
  expect(measure(outlineIcon(solid, "circle")).area).toBeCloseTo(144 - 4 * cornerLoss(2), 1);
});

test("a drawing can mix lines and solid shapes", () => {
  const { area } = measure(outlineIcon({ line: "M4 4h0", solid: "M12 12h8v8h-8Z" }, "square"));
  expect(area).toBeCloseTo(144 + 16, 1);
});

test("a cut line is drawn over the rest with 2 units of space either side (the slash of a crossed-out icon)", () => {
  const { area } = measure(outlineIcon({ line: "M8 16h16", cut: "M16 8v16" }, "square"));
  expect(area).toBeCloseTo(80 - 4 * 8 + 80, 1);
});

test("a very sharp corner is cut flat instead of reaching far past the point", () => {
  const { bounds } = measure(outlineIcon("M8 26 16 6l8 20", "square"));
  expect(bounds[1]).toBeGreaterThan(3);
});

test("crossing lines are joined into one shape", () => {
  expect(measure(outlineIcon("M8 16h16M16 8v16", "square")).area).toBeCloseTo(80 + 80 - 16, 1);
});

test("a curve ending square reaches 2 past its end along the curve's direction", () => {
  expect(measure(outlineIcon("M8 16a8 8 0 0 1 16 0", "square")).bounds).toEqual([6, 6, 26, 18]);
});

test("outlines every icon in the three corner styles", () => {
  const outlines = outlineIcons({ dot: "M16 16h0", bar: "M8 16h16" });
  expect(Object.keys(outlines)).toEqual(["dot", "bar"]);
  expect(Object.keys(outlines.bar)).toEqual(["square", "rounded", "circle"]);
  expect(outlines.bar.square).toBe(outlineIcon("M8 16h16", "square"));
});

test("an icon drawn in parts is every part joined, and each part's outline is kept apart in order", () => {
  const drawing = { parts: ["M8 8h0", { line: "M24 24h0" }] };
  expect(measure(outlineIcon(drawing, "square")).area).toBeCloseTo(32, 1);
  const parts = outlineIconParts(drawing, "circle");
  expect(parts).toHaveLength(2);
  expect(measure(parts[0]!).bounds).toEqual([6, 6, 10, 10]);
  expect(measure(parts[1]!).bounds).toEqual([22, 22, 26, 26]);
});

test("a drawing without parts is one part", () => {
  expect(outlineIconParts("M8 16h16", "square")).toEqual([outlineIcon("M8 16h16", "square")]);
});

test("outlines the parts of every icon drawn in parts, in the three corner styles, and leaves the others out", () => {
  const parts = outlineIconsParts({ dot: "M16 16h0", dots: { parts: ["M8 16h0", "M24 16h0"] } });
  expect(Object.keys(parts)).toEqual(["dots"]);
  expect(Object.keys(parts.dots!)).toEqual(["square", "rounded", "circle"]);
  expect(parts.dots!.rounded).toEqual(outlineIconParts({ parts: ["M8 16h0", "M24 16h0"] }, "rounded"));
});

test("a glyph is filled exactly as drawn, the same in every corner style: a mark with the weight of type", () => {
  const glyph = { glyph: "M11.358 26.42H14.13L20.642 7.5H17.87Z" };
  const square = measure(outlineIcon(glyph, "square"));
  expect(square.bounds).toEqual([11.36, 7.5, 20.64, 26.42]);
  // A parallelogram: its width across times its height.
  expect(square.area).toBeCloseTo(2.772 * 18.92, 1);
  expect(measure(outlineIcon(glyph, "rounded"))).toEqual(square);
  expect(measure(outlineIcon(glyph, "circle"))).toEqual(square);
});

test("a glyph joins the lines and solid shapes around it without growing with them", () => {
  const { area, bounds } = measure(outlineIcon({ line: "M4 4h0", glyph: "M12 12h8v8h-8Z" }, "rounded"));
  expect(bounds).toEqual([2, 2, 20, 20]);
  expect(area).toBeCloseTo(64 + 16 - 4 * cornerLoss(1), 1);
});
