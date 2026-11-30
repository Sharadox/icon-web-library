// @vitest-environment node
import paper from "paper";
import { beforeAll, expect, test } from "vitest";
import { ICON_CENTERLINES } from "@sharadox/icon-web-library/icon-centerline";
import { outlineIcons } from "@sharadox/icon-web-library/icon-outline";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";

beforeAll(() => {
  paper.setup(new paper.Size(32, 32));
});

test("the committed outlines are what the generator makes of the drawings (run pnpm icon-paths after a change)", () => {
  expect(ICON_PATHS).toEqual(outlineIcons(ICON_CENTERLINES));
});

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
