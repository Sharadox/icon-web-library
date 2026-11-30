/**
 * Writes `source/icon-path/index.ts` from the drawings in `source/icon-centerline`: `pnpm icon-paths`, after any
 * change to a drawing. A test fails while the committed outlines and the drawings disagree.
 */
import { writeFileSync } from "node:fs";
import { ICON_CENTERLINES } from "@sharadox/icon-web-library/icon-centerline";
import { outlineIcons } from "@sharadox/icon-web-library/icon-outline";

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
 * the current color by \`Icon\`. Generated from \`ICON_CENTERLINES\` by \`pnpm icon-paths\`; never edit it by hand.
 */
export const ICON_PATHS = {
${entries.join("\n")}
} as const;
`,
);
