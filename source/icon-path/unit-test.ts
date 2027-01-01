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
  "the committed outlines are what the generator makes of the drawings (run pnpm icon-path:build after a change)",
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

test("chevron-bar-left is a chevron to the left against a bar, and chevron-bar-right its mirror image", () => {
  for (const corner of ["square", "rounded", "circle"] as const) {
    const first = new paper.CompoundPath(ICON_PATHS["chevron-bar-left"][corner]);
    const last = new paper.CompoundPath(ICON_PATHS["chevron-bar-right"][corner]);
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

test("the alignment icons are lines lined up on the left, the middle, the right, or both sides", () => {
  for (const corner of ["square", "rounded", "circle"] as const) {
    const lines = (name: "align-left" | "align-center" | "align-right" | "align-justify") =>
      [...(new paper.CompoundPath(ICON_PATHS[name][corner]).children as paper.Path[])]
        .map((line) => line.bounds)
        .sort((one, other) => one.top - other.top);
    for (const name of ["align-left", "align-center", "align-right", "align-justify"] as const) {
      const bounds = lines(name);
      expect(bounds).toHaveLength(name === "align-justify" ? 4 : 3);
      for (const line of bounds) expect(line.height).toBeCloseTo(4, 1);
    }
    const left = lines("align-left");
    const right = lines("align-right");
    // Lined up on one edge, ragged on the other, and the two mirror images of each other.
    expect(new Set(left.map((line) => line.left.toFixed(2))).size).toBe(1);
    expect(new Set(left.map((line) => line.right.toFixed(2))).size).toBe(3);
    expect(new Set(right.map((line) => line.right.toFixed(2))).size).toBe(1);
    left.forEach((line, index) => expect(line.left).toBeCloseTo(32 - right[index]!.right, 1));
    // Centered: each line has its middle on the middle, the lengths as ragged as the others'.
    const center = lines("align-center");
    for (const line of center) expect(line.center.x).toBeCloseTo(16, 1);
    expect(new Set(center.map((line) => line.width.toFixed(2))).size).toBe(3);
    // Justified: four lines (three, like the menu, would look like it), every one the full width but the last, which
    // is shorter and lined up on the left like the last line of a justified paragraph; evenly spaced, in the middle.
    const justify = lines("align-justify");
    for (const line of justify.slice(0, -1)) expect(line.width).toBeCloseTo(left[0]!.width, 1);
    const last = justify.at(-1)!;
    expect(last.width).toBeLessThan(left[0]!.width - 4);
    for (const line of justify) expect(line.left).toBeCloseTo(left[0]!.left, 1);
    const gaps = justify.slice(1).map((line, index) => line.top - justify[index]!.bottom);
    expect(new Set(gaps.map((gap) => gap.toFixed(2))).size).toBe(1);
    expect(justify[0]!.top).toBeCloseTo(32 - last.bottom, 1);
    expect(ICON_PATHS["align-justify"][corner]).not.toBe(ICON_PATHS.menu[corner]);
  }
});

test("lock-open is the lock's body with its shackle lifted off on the right, and shield-lock a lock inside the shield", () => {
  const bounds = (outline: string) => new paper.CompoundPath(outline).bounds;
  for (const corner of ["square", "rounded", "circle"] as const) {
    const lock = new paper.CompoundPath(ICON_PATHS.lock[corner]);
    const open = new paper.CompoundPath(ICON_PATHS["lock-open"][corner]);
    // The same body: as wide, and as low.
    expect(bounds(ICON_PATHS["lock-open"][corner]).width).toBeCloseTo(lock.bounds.width, 1);
    expect(open.bounds.bottom).toBeCloseTo(lock.bounds.bottom, 1);
    // Lifted: the shackle reaches higher than the closed lock's, and its right leg doesn't reach the body (just
    // above the body on the right, inside the shackle's width, is empty).
    expect(open.bounds.top).toBeLessThan(lock.bounds.top);
    expect(lock.contains(new paper.Point(21.5, 11.5))).toBe(true);
    expect(open.contains(new paper.Point(21.5, 11.5))).toBe(false);
    // A shield with a lock: the shield's outline, and a filled lock in its middle that touches it nowhere.
    const shieldLock = new paper.CompoundPath(ICON_PATHS["shield-lock"][corner]);
    const shield = new paper.CompoundPath(ICON_PATHS.shield[corner]);
    expect(shieldLock.bounds.width).toBeCloseTo(shield.bounds.width, 1);
    expect(shieldLock.bounds.height).toBeCloseTo(shield.bounds.height, 1);
    expect(shieldLock.contains(new paper.Point(16, 18))).toBe(true);
    expect(shield.contains(new paper.Point(16, 18))).toBe(false);
    expect(shieldLock.children.length).toBeGreaterThan(shield.children.length);
  }
});

test("email-open is the envelope opened: as wide as email, its flap folded up over its body into a peak", () => {
  for (const corner of ["square", "rounded", "circle"] as const) {
    const closed = new paper.CompoundPath(ICON_PATHS.email[corner]);
    const open = new paper.CompoundPath(ICON_PATHS["email-open"][corner]);
    expect(open.bounds.width).toBeCloseTo(closed.bounds.width, 1);
    expect(open.bounds.bottom).toBeCloseTo(closed.bounds.bottom, 1);
    // The flap stands up: higher than the closed envelope's top, peaking in the middle.
    expect(open.bounds.top).toBeLessThan(closed.bounds.top - 2);
    expect(open.contains(new paper.Point(16, open.bounds.top + 1))).toBe(true);
    expect(open.contains(new paper.Point(6, open.bounds.top + 1))).toBe(false);
    expect(ICON_PATHS["email-open"][corner]).not.toBe(ICON_PATHS.email[corner]);
  }
});
