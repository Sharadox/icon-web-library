/**
 * How an icon is drawn on the 32 grid: SVG path data along the middle of its lines (each line 4 units thick once
 * outlined; a subpath of no length is a 4 by 4 dot), or an object with more: `solid` shapes (closed path data filled
 * in, their edge 2 units outside the path, like a line's) and `cut` lines (drawn over the rest with 2 units of space
 * either side, like the slash of a crossed-out eye).
 */
export type IconDrawing = string | { line?: string; solid?: string; cut?: string };
