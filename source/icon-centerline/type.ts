/**
 * One drawing on the 32 grid: SVG path data along the middle of its lines (each line 4 units thick once outlined; a
 * subpath of no length is a 4 by 4 dot), or an object with more: `solid` shapes (closed path data filled in, their
 * edge 2 units outside the path, like a line's), `cut` lines (drawn over the rest with 2 units of space either
 * side, like the slash of a crossed-out eye) and `glyph` shapes (closed path data filled exactly as drawn, the same in
 * every corner style: a mark that sits with type takes the type's weight, not the 4-unit line, like the slash after
 * a logotype).
 */
export type IconPartDrawing = string | { line?: string; solid?: string; cut?: string; glyph?: string };

/**
 * How an icon is drawn: one drawing (see `IconPartDrawing`), or `{ parts }`, an ordered list of drawings outlined
 * one by one, so a component can address each part on its own (the eight bars of the spinner, clockwise from twelve
 * o'clock, each animated in turn). The icon as a whole is every part joined.
 */
export type IconDrawing = IconPartDrawing | { parts: readonly IconPartDrawing[] };
