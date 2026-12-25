import paper from "paper";
import { PaperOffset } from "paperjs-offset";
import type { IconDrawing, IconPartDrawing } from "@sharadox/icon-web-library/icon-centerline/type";
import type { IconCorner } from "@sharadox/icon-web-library/icon/type";

/** The corner styles, in the order `Icon` draws them. */
export const ICON_CORNERS = ["square", "rounded", "circle"] as const satisfies readonly IconCorner[];

/** Half a line's thickness on the 32 grid. */
const HALF = 2;

/** The space either side of a cut line, between it and the lines it crosses. */
const CUT_SPACE = 2;

/**
 * How far a mitered corner may reach along the line's edge past the corner, in half thicknesses, before it is cut
 * flat (corners sharper than about 60 degrees).
 */
const MITER_LIMIT = 1.7;

/** Decimals kept in the generated path data (a hundredth of a unit is far below a pixel at any icon size). */
const PRECISION = 2;

/** Paper.js draws into a project; the generator's is never shown. */
function ensureProject() {
  if (!paper.project) paper.setup(new paper.Size(32, 32));
}

/** The subpaths of some path data, each its own path. */
function subpaths(pathData: string) {
  return new paper.CompoundPath({ pathData, insert: false }).children as paper.Path[];
}

/**
 * One line (or dot) of a drawing as a filled shape `half` units each side of it: mitered with square ends, or round.
 */
function strokeLine(line: paper.Path, half: number, round: boolean): paper.PathItem {
  const start = line.firstSegment.point;
  if (line.length === 0)
    return round
      ? new paper.Path.Circle({ center: start, radius: half, insert: false })
      : new paper.Path.Rectangle({ point: start.subtract(half), size: [half * 2, half * 2], insert: false });
  if (!line.closed && !round) {
    // A square end is a flat end moved `half` further along the line.
    const end = line.lastSegment.point;
    line.insert(0, new paper.Segment(start.subtract(line.getTangentAt(0).multiply(half))));
    line.add(new paper.Segment(end.add(line.getTangentAt(line.length).multiply(half))));
  }
  return PaperOffset.offsetStroke(line, half, {
    join: round ? "round" : "miter",
    cap: round ? "round" : "butt",
    limit: MITER_LIMIT,
    insert: false,
  });
}

/** A solid shape grown by `half` all round. */
function growSolid(shape: paper.Path, half: number, round: boolean): paper.PathItem {
  shape.closed = true;
  shape.clockwise = true;
  return PaperOffset.offset(shape, half, { join: round ? "round" : "miter", limit: MITER_LIMIT, insert: false });
}

/** Path data of a shape, rounded to the generator's precision. */
function pathDataOf(shape: paper.PathItem) {
  return (shape as unknown as { getPathData(matrix: undefined, precision: number): string }).getPathData(
    undefined,
    PRECISION,
  );
}

/**
 * Lines and solid shapes outlined in one corner style and joined. Square and circle outline them 2 units each side
 * (mitered with square ends, or round); rounded outlines them 1 unit each side, mitered, then grows the whole by 1
 * with round corners, which rounds every outer corner by 1.
 */
function outlineParts(line: string, solid: string, corner: IconCorner) {
  const round = corner === "circle";
  const half = corner === "rounded" ? HALF - 1 : HALF;
  const parts = [
    ...subpaths(line).map((path) => strokeLine(path, half, round)),
    ...subpaths(solid).map((path) => growSolid(path, half, round)),
  ];
  // Uniting paths always makes a path or a compound path.
  const joined = parts.reduce((shape, part) => shape.unite(part, { insert: false })) as paper.Path | paper.CompoundPath;
  return corner === "rounded" ? PaperOffset.offset(joined, 1, { join: "round", insert: false }) : joined;
}

/** Glyphs as drawn: closed shapes filled exactly, in every corner style. */
function glyphShape(glyph: string) {
  const shape = new paper.CompoundPath({ pathData: glyph, insert: false });
  for (const child of shape.children as paper.Path[]) child.closed = true;
  return shape;
}

/** One drawing (not in parts) outlined in one corner style, as a shape. */
function outlinePart(drawing: IconPartDrawing, corner: IconCorner) {
  const { line = "", solid = "", cut = "", glyph = "" } = typeof drawing === "string" ? { line: drawing } : drawing;
  const glyphs = glyph ? glyphShape(glyph) : undefined;
  if (!line && !solid) return glyphs!;
  let shape: paper.PathItem = outlineParts(line, solid, corner);
  if (cut) {
    for (const path of subpaths(cut))
      shape = shape.subtract(strokeLine(path, HALF + CUT_SPACE, corner === "circle"), { insert: false });
    shape = shape.unite(outlineParts(cut, "", corner), { insert: false });
  }
  return glyphs ? shape.unite(glyphs, { insert: false }) : shape;
}

/** The parts of a drawing, in order: its `parts`, or the drawing itself as the only one. */
function partsOf(drawing: IconDrawing): readonly IconPartDrawing[] {
  return typeof drawing === "object" && "parts" in drawing ? drawing.parts : [drawing];
}

/**
 * Outlines a drawing in one corner style: its lines become filled shapes 4 units thick, joined into one path to fill
 * in the current color. Square has sharp corners and ends (mitered, square ends); rounded rounds them by 1; circle
 * by 2 (round joins and ends). Inner corners stay sharp, as with any stroke. Cut lines clear 2 units either side of
 * themselves before they are drawn. A drawing in `parts` is every part outlined, then joined.
 *
 * @example
 * outlineIcon("M8 16h16", "square"); // "M6,14h20v4h-20z"
 */
export function outlineIcon(drawing: IconDrawing, corner: IconCorner) {
  ensureProject();
  const shapes = partsOf(drawing).map((part) => outlinePart(part, corner));
  return pathDataOf(shapes.reduce((shape, part) => shape.unite(part, { insert: false })));
}

/**
 * Outlines each part of a drawing on its own in one corner style, in the drawing's order: the path data of every
 * part (one item for a drawing not in parts).
 *
 * @example
 * outlineIconParts({ parts: ["M8 16h0", "M24 16h0"] }, "square"); // ["M6,14h4v4h-4z", "M22,14h4v4h-4z"]
 */
export function outlineIconParts(drawing: IconDrawing, corner: IconCorner) {
  ensureProject();
  return partsOf(drawing).map((part) => pathDataOf(outlinePart(part, corner)));
}

/**
 * Outlines every drawing in the three corner styles: the data `ICON_PATHS` is generated from.
 *
 * @example
 * outlineIcons({ minus: "M8 16h16" }); // { minus: { square: "M6,14…", rounded: "…", circle: "…" } }
 */
export function outlineIcons<Name extends string>(drawings: Record<Name, IconDrawing>) {
  return Object.fromEntries(
    Object.entries<IconDrawing>(drawings).map(([name, drawing]) => [
      name,
      Object.fromEntries(ICON_CORNERS.map((corner) => [corner, outlineIcon(drawing, corner)])),
    ]),
  ) as Record<Name, Record<IconCorner, string>>;
}

/**
 * Outlines the parts of every drawing made in `parts`, in the three corner styles and in order (the others are left
 * out): the data `ICON_PART_PATHS` is generated from.
 *
 * @example
 * outlineIconsParts({ dots: { parts: ["M8 16h0", "M24 16h0"] } }); // { dots: { square: ["M6,14…", "M22,14…"], … } }
 */
export function outlineIconsParts(drawings: Record<string, IconDrawing>) {
  return Object.fromEntries(
    Object.entries(drawings)
      .filter(([, drawing]) => typeof drawing === "object" && "parts" in drawing)
      .map(([name, drawing]) => [
        name,
        Object.fromEntries(ICON_CORNERS.map((corner) => [corner, outlineIconParts(drawing, corner)])),
      ]),
  ) as Record<string, Record<IconCorner, string[]>>;
}
