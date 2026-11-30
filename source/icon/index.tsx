import type { CSSProperties } from "react";
import { ICON_PART_PATHS } from "@sharadox/icon-web-library/icon-part-path";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import type { IconCorner, IconName, IconProperties } from "@sharadox/icon-web-library/icon/type";

/** How each corner style shows when the page sets nothing: rounded. */
const DEFAULT_DISPLAY: Record<IconCorner, string> = { square: "none", rounded: "inline", circle: "none" };

/** The corner styles, in the order they are drawn. */
const CORNERS = Object.keys(DEFAULT_DISPLAY) as IconCorner[];

/** The parts of the icons drawn in parts, by name. */
const PARTS: Partial<Record<IconName, Record<IconCorner, readonly string[]>>> = ICON_PART_PATHS;

/** An icon's outline in one corner style: one path, or a group of one path per part, numbered in order. */
function Outline({ name, corner, style }: { name: IconName; corner: IconCorner; style?: CSSProperties }) {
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

/**
 * A line icon, one em square by default, filled in the current color so it takes the text's color and size. Its
 * three versions (square, rounded and circle corners) are drawn and the page picks one with the custom properties
 * `--icon-corner-square`, `--icon-corner-rounded` and `--icon-corner-circle` (rounded when none is set), unless
 * `corner` picks it. Decorative unless given a `label`. An icon drawn in parts (the spinner's eight bars) draws each
 * version as a group of one path per part, in order, each with `--icon-part` (its place from 0) and `--icon-parts`
 * (how many), so a stylesheet can animate each in turn.
 *
 * @example
 * <button aria-label="Next photo"><Icon name="chevron-right" /></button>
 * <Icon name="check" corner="circle" />
 * // Each bar fades in turn: .spinner path { animation: fade 1s calc(var(--icon-part) / var(--icon-parts) * 1s - 1s) infinite; }
 * <Icon name="spinner" className="spinner" />
 */
export function Icon({ name, label, corner, className }: IconProperties) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="1em"
      height="1em"
      className={className}
      fill="currentColor"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {corner ? (
        <Outline name={name} corner={corner} />
      ) : (
        CORNERS.map((style) => (
          <Outline
            key={style}
            name={name}
            corner={style}
            style={{ display: `var(--icon-corner-${style}, ${DEFAULT_DISPLAY[style]})` }}
          />
        ))
      )}
    </svg>
  );
}
