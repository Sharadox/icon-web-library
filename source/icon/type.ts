import type { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";

/** The icons drawn as they are, the same in every direction of text: `chevron-left` always points left. */
export type AbsoluteIconName = keyof typeof ICON_PATHS;

/** What comes before `-left` (or `-right`, by `Edge`) in the absolute names that end with it. */
type IconNameBase<Edge extends string> = AbsoluteIconName extends infer Name
  ? Name extends `${infer Base}-${Edge}`
    ? Base
    : never
  : never;

/**
 * The icons named by the direction of text, one for every icon with a left and a right shape: `-start` draws the left
 * shape in left-to-right text and the right one in right-to-left text, `-end` the other way round (`chevron-start`,
 * `chevron-end`, `chevron-double-start`, `chevron-bar-end`, `arrow-start`, `align-end`…).
 */
export type RelativeIconName = `${Extract<IconNameBase<"left">, IconNameBase<"right">>}-${"start" | "end"}`;

/** The icons there are: absolute names, drawn as they are, and relative names, drawn by the direction of text. */
export type IconName = AbsoluteIconName | RelativeIconName;

/**
 * The three versions of every icon, by the shape of its corners and line ends: `square` (sharp), `rounded` (radius
 * 1 on the 32 grid) and `circle` (radius 2: fully round ends).
 */
export type IconCorner = "square" | "rounded" | "circle";

export interface IconProperties {
  /**
   * The icon. A relative name (`chevron-start`, `arrow-end`) follows the direction of the text around it: in
   * right-to-left text `chevron-start` points right. An absolute name (`chevron-left`) never changes.
   */
  name: IconName;
  /** What the icon means, for assistive technology; without it the icon is decorative and hidden from it. */
  label?: string;
  /**
   * Draws only this version. Without it the three are drawn and the custom properties `--icon-corner-square`,
   * `--icon-corner-rounded` and `--icon-corner-circle` (display values) choose; `rounded` shows when none is set.
   */
  corner?: IconCorner;
  className?: string;
  /**
   * @deprecated The icons are filled outlines now, with no stroke to weigh: it is accepted and ignored, so pieces
   * still passing it keep working until they drop it.
   */
  strokeWidth?: number;
}
