// @vitest-environment node
import paper from "paper";
import { beforeAll, expect, test } from "vitest";
import { ICON_CENTERLINES } from "@sharadox/icon-web-library/icon-centerline";
import { outlineIcons } from "@sharadox/icon-web-library/icon-outline";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";

beforeAll(() => {
  paper.setup(new paper.Size(32, 32));
});

// Outlining every icon takes a few seconds on a busy runner, more with each icon: a minute leaves room.
test(
  "the committed outlines are what the generator makes of the drawings (run pnpm icon-paths after a change)",
  {
    timeout: 60_000,
  },
  () => {
    expect(ICON_PATHS).toEqual(outlineIcons(ICON_CENTERLINES));
  },
);

test("every icon sits in the 32 box with at least 1 unit to spare, near its middle", () => {
  for (const [name, outlines] of Object.entries(ICON_PATHS))
    for (const outline of Object.values(outlines)) {
      const { left, top, right, bottom, center } = new paper.CompoundPath(outline).bounds;
      expect({ name, inside: Math.min(left, top, 32 - right, 32 - bottom) >= 1 }).toEqual({ name, inside: true });
      expect({ name, x: Math.abs(center.x - 16) <= 2.5, y: Math.abs(center.y - 16) <= 2.5 }).toEqual({
        name,
        x: true,
        y: true,
      });
    }
});

test("chevron-first is a chevron to the start against a bar, and chevron-last its mirror image", () => {
  for (const corner of ["square", "rounded", "circle"] as const) {
    const first = new paper.CompoundPath(ICON_PATHS["chevron-first"][corner]);
    const last = new paper.CompoundPath(ICON_PATHS["chevron-last"][corner]);
    expect(first.children).toHaveLength(2);
    expect(Math.abs(first.area)).toBeCloseTo(Math.abs(last.area), 1);
    expect(first.bounds.left).toBeCloseTo(32 - last.bounds.right, 1);
    expect(first.bounds.right).toBeCloseTo(32 - last.bounds.left, 1);
    // The bar is the part nearest the edge it points to.
    const [bar] = [...(first.children as paper.Path[])].sort((one, other) => one.bounds.left - other.bounds.left);
    expect(bar!.bounds.width).toBeCloseTo(4, 1);
  }
});

test("the double chevrons are two parallel chevrons, apart, each pointing its way and mirroring its opposite", () => {
  const box = (outline: string) => new paper.CompoundPath(outline).bounds;
  for (const corner of ["square", "rounded", "circle"] as const) {
    const left = new paper.CompoundPath(ICON_PATHS["chevron-double-left"][corner]);
    const right = new paper.CompoundPath(ICON_PATHS["chevron-double-right"][corner]);
    const up = new paper.CompoundPath(ICON_PATHS["chevron-double-up"][corner]);
    const down = new paper.CompoundPath(ICON_PATHS["chevron-double-down"][corner]);
    for (const icon of [left, right, up, down]) {
      // Two separate chevrons of the same shape as a single one, not touching.
      expect(icon.children).toHaveLength(2);
      const [one, other] = icon.children as paper.Path[];
      expect(Math.abs(one!.area)).toBeCloseTo(
        Math.abs(new paper.CompoundPath(ICON_PATHS["chevron-left"][corner]).area),
        1,
      );
      expect(Math.abs(one!.area)).toBeCloseTo(Math.abs(other!.area), 1);
      expect(one!.intersects(other!)).toBe(false);
    }
    // Each pointing its way: the tips are on the side it points to.
    const single = (name: "chevron-left" | "chevron-right" | "chevron-up" | "chevron-down") =>
      box(ICON_PATHS[name][corner]);
    expect(box(ICON_PATHS["chevron-double-left"][corner]).left).toBeLessThan(single("chevron-left").left);
    expect(box(ICON_PATHS["chevron-double-right"][corner]).right).toBeGreaterThan(single("chevron-right").right);
    expect(box(ICON_PATHS["chevron-double-up"][corner]).top).toBeLessThan(single("chevron-up").top);
    expect(box(ICON_PATHS["chevron-double-down"][corner]).bottom).toBeGreaterThan(single("chevron-down").bottom);
    // Mirror images of each other, and the vertical pair the horizontal one turned a quarter.
    expect(left.bounds.left).toBeCloseTo(32 - right.bounds.right, 1);
    expect(up.bounds.top).toBeCloseTo(32 - down.bounds.bottom, 1);
    expect(left.bounds.left).toBeCloseTo(up.bounds.top, 1);
    expect(Math.abs(left.area)).toBeCloseTo(Math.abs(down.area), 1);
  }
});
