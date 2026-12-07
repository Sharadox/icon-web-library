// @vitest-environment node
import paper from "paper";
import { beforeAll, expect, test } from "vitest";
import { ICON_CENTERLINES } from "@sharadox/icon-web-library/icon-centerline";
import { outlineIconsParts } from "@sharadox/icon-web-library/icon-outline";
import { ICON_PART_PATHS } from "@sharadox/icon-web-library/icon-part-path";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";

beforeAll(() => {
  paper.setup(new paper.Size(32, 32));
});

test("the committed parts are what the generator makes of the drawings (run pnpm icon-path:build after a change)", () => {
  expect(ICON_PART_PATHS).toEqual(outlineIconsParts(ICON_CENTERLINES));
});

/** The angle of a shape's middle around the grid's middle, clockwise from twelve o'clock, in whole degrees. */
function angleOf(pathData: string) {
  const { center } = new paper.CompoundPath(pathData).bounds;
  const degrees = (Math.atan2(center.x - 16, 16 - center.y) * 180) / Math.PI;
  return Math.round((degrees + 360) % 360);
}

test("the spinner is eight separate bars, clockwise from twelve o'clock, in every corner style", () => {
  for (const bars of Object.values(ICON_PART_PATHS.spinner)) {
    expect(bars.map(angleOf)).toEqual([0, 45, 90, 135, 180, 225, 270, 315]);
    for (const bar of bars) expect(new paper.CompoundPath(bar).children).toHaveLength(1);
  }
  for (const whole of Object.values(ICON_PATHS.spinner)) expect(new paper.CompoundPath(whole).children).toHaveLength(8);
});
