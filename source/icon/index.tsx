import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import type { IconCorner, IconProperties } from "@sharadox/icon-web-library/icon/type";

/** How each corner style shows when the page sets nothing: rounded. */
const DEFAULT_DISPLAY: Record<IconCorner, string> = { square: "none", rounded: "inline", circle: "none" };

/** The corner styles, in the order they are drawn. */
const CORNERS = Object.keys(DEFAULT_DISPLAY) as IconCorner[];

/**
 * A line icon, one em square by default, filled in the current color so it takes the text's color and size. Its
 * three versions (square, rounded and circle corners) are drawn and the page picks one with the custom properties
 * `--icon-corner-square`, `--icon-corner-rounded` and `--icon-corner-circle` (rounded when none is set), unless
 * `corner` picks it. Decorative unless given a `label`.
 *
 * @example
 * <button aria-label="Next photo"><Icon name="chevron-right" /></button>
 * <Icon name="check" corner="circle" />
 */
export function Icon({ name, label, corner, className }: IconProperties) {
  const outlines = ICON_PATHS[name];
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
        <path d={outlines[corner]} />
      ) : (
        CORNERS.map((style) => (
          <path
            key={style}
            d={outlines[style]}
            style={{ display: `var(--icon-corner-${style}, ${DEFAULT_DISPLAY[style]})` }}
          />
        ))
      )}
    </svg>
  );
}
