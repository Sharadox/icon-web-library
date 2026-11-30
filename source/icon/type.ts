import type { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";

/** The icons there are. */
export type IconName = keyof typeof ICON_PATHS;

/**
 * The three versions of every icon, by the shape of its corners and line ends: `square` (sharp), `rounded` (radius
 * 1 on the 32 grid) and `circle` (radius 2: fully round ends).
 */
export type IconCorner = "square" | "rounded" | "circle";

export interface IconProperties {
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
