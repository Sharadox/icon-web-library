/**
 * Writes `source/icon-path/index.ts` and `source/icon-part-path/index.ts` from the drawings in `source/icon-centerline`: `pnpm icon-path:build`, after any
 * change to a drawing. A test fails while the committed outlines and the drawings disagree.
 */
import { writeFileSync } from "node:fs";
import { ICON_CENTERLINES } from "@sharadox/icon-web-library/icon-centerline";
import { outlineIcons, outlineIconsParts } from "@sharadox/icon-web-library/icon-outline";

const outlines = outlineIcons(ICON_CENTERLINES);
const entries = Object.entries(outlines).map(
  ([name, corners]) =>
    `  ${JSON.stringify(name)}: {\n${Object.entries(corners)
      .map(([corner, path]) => `    ${corner}: ${JSON.stringify(path)},`)
      .join("\n")}\n  },`,
);

writeFileSync(
  new URL("../../icon-path/index.ts", import.meta.url),
  `/**
 * Every icon as filled outlines on a 32 by 32 grid, in its three corner styles (square, rounded, circle): filled in
 * the current color by \`Icon\`. Generated from \`ICON_CENTERLINES\` by \`pnpm icon-path:build\`; never edit it by hand.
 */
export const ICON_PATHS = {
${entries.join("\n")}
} as const;
`,
);

const partEntries = Object.entries(outlineIconsParts(ICON_CENTERLINES)).map(
  ([name, corners]) =>
    `  ${JSON.stringify(name)}: {\n${Object.entries(corners)
      .map(([corner, paths]) => `    ${corner}: ${JSON.stringify(paths)},`)
      .join("\n")}\n  },`,
);

writeFileSync(
  new URL("../../icon-part-path/index.ts", import.meta.url),
  `/**
 * The parts of every icon drawn in parts, each its own filled outline on the 32 by 32 grid, in order, in the three
 * corner styles: \`ICON_PART_PATHS.spinner.rounded[0]\` is the spinner's bar at twelve o'clock (the eight go
 * clockwise). Joined, they are the icon's \`ICON_PATHS\` outline. \`Icon\` draws each part as its own path, so a
 * component can animate each. Generated from \`ICON_CENTERLINES\` by \`pnpm icon-path:build\`; never edit it by hand.
 */
export const ICON_PART_PATHS = {
${partEntries.join("\n")}
} as const;
`,
);
