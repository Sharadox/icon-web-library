import type { CSSProperties } from "react";
import { ICON_PART_PATHS } from "@sharadox/icon-web-library/icon-part-path";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import type { AbsoluteIconName, IconCorner, IconName, IconProperties } from "@sharadox/icon-web-library/icon/type";
import styles from "./index.module.scss";

/** How each corner style shows when the page sets nothing: rounded. */
const DEFAULT_DISPLAY: Record<IconCorner, string> = { square: "none", rounded: "inline", circle: "none" };

/** The corner styles, in the order they are drawn. */
const CORNERS = Object.keys(DEFAULT_DISPLAY) as IconCorner[];

/** The parts of the icons drawn in parts, by name. */
const PARTS: Partial<Record<AbsoluteIconName, Record<IconCorner, readonly string[]>>> = ICON_PART_PATHS;

/** An icon's outline in one corner style: one path, or a group of one path per part, numbered in order. */
function Outline({ name, corner, style }: { name: AbsoluteIconName; corner: IconCorner; style?: CSSProperties }) {
  const parts = PARTS[name]?.[corner];
  if (!parts) return <path d={ICON_PATHS[name][corner]} style={style} />;
  return (
    <g style={style}>
      {parts.map((part, index) => (
        <path key={index} d={part} style={{ "--icon-part": index, "--icon-parts": parts.length } as CSSProperties} />
      ))}
    </g>
  );
}

/** An absolute icon in the corner style asked for, or in the three, each shown by its custom property. */
function Shape({ name, corner }: { name: AbsoluteIconName; corner?: IconCorner }) {
  if (corner) return <Outline name={name} corner={corner} />;
  return CORNERS.map((style) => (
    <Outline
      key={style}
      name={name}
      corner={style}
      style={{ display: `var(--icon-corner-${style}, ${DEFAULT_DISPLAY[style]})` }}
    />
  ));
}

/**
 * The two absolute shapes of a relative name, for left-to-right and right-to-left text, or none for an absolute name.
 */
function directionShapes(name: IconName): [AbsoluteIconName, AbsoluteIconName] | undefined {
  if (name in ICON_PATHS) return undefined;
  const [, base, side] = /^(.*)-(start|end)$/.exec(name)!;
  const left = `${base}-left` as AbsoluteIconName;
  const right = `${base}-right` as AbsoluteIconName;
  return side === "start" ? [left, right] : [right, left];
}

/**
 * A line icon, one em square by default, filled in the current color so it takes the text's color and size. Its
 * three versions (square, rounded and circle corners) are drawn and the page picks one with the custom properties
 * `--icon-corner-square`, `--icon-corner-rounded` and `--icon-corner-circle` (rounded when none is set), unless
 * `corner` picks it. Decorative unless given a `label`. An icon drawn in parts (the spinner's eight bars) draws each
 * version as a group of one path per part, in order, each with `--icon-part` (its place from 0) and `--icon-parts`
 * (how many), so a stylesheet can animate each in turn.
 *
 * A relative name (`chevron-start`, `chevron-end`, `chevron-double-start`, `chevron-bar-end`, `arrow-start`,
 * `align-end`…) follows the direction of the text: `chevron-start` is `chevron-left` in left-to-right text and
 * `chevron-right` in right-to-left text. Both shapes are drawn, each in its own group, and the stylesheet shows the
 * one matching the text's direction with `:dir()`, so it is right from the first paint, rendered on the server, with
 * no script. It stays one image for assistive technology. An absolute name (`chevron-left`) is drawn as it is.
 *
 * @example
 * <button aria-label="Next photo"><Icon name="chevron-end" /></button>
 * <Icon name="check" corner="circle" />
 * // Always pointing left, whatever the direction of the text:
 * <Icon name="arrow-left" />
 * // Each bar fades in turn: .spinner path { animation: fade 1s calc(var(--icon-part) / var(--icon-parts) * 1s - 1s) infinite; }
 * <Icon name="spinner" className="spinner" />
 */
export function Icon({ name, label, corner, className }: IconProperties) {
  const directions = directionShapes(name);
  return (
    <svg
      viewBox="0 0 32 32"
      width="1em"
      height="1em"
      className={className}
      fill="currentColor"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {directions ? (
        <>
          <g className={styles.leftToRight}>
            <Shape name={directions[0]} corner={corner} />
          </g>
          <g className={styles.rightToLeft}>
            <Shape name={directions[1]} corner={corner} />
          </g>
        </>
      ) : (
        <Shape name={name as AbsoluteIconName} corner={corner} />
      )}
    </svg>
  );
}
