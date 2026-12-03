// Entry program for the make.fun "news-image-20261203" competition.
//
// The entry is a single bundled image, entry.png, drawn in this session to
// sum up the world news of Thursday 3 December 2026. This program's only
// job is to place a copy of that image at $MAKEFUN_OUTPUT_DIR/entry.png.
//
// It runs with no network and no dependencies beyond the Node standard
// library, and it is deterministic: the same input file always produces
// the same output bytes. If the image ever grew past the competition's
// 1 MiB limit, the program refuses to write it and exits non-zero rather
// than submitting an oversized file.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The competition caps the image at 1 MiB (1,048,576 bytes).
const MAX_IMAGE_BYTES = 1048576;
const IMAGE_NAME = "entry.png";

// The image sits next to this file, so the program works from any
// working directory; only the output directory comes from the environment.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, IMAGE_NAME);

if (!existsSync(sourcePath)) {
  console.error(`error: ${IMAGE_NAME} not found next to main.ts`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  console.error("error: MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const sourceSize = statSync(sourcePath).size;
if (sourceSize > MAX_IMAGE_BYTES) {
  console.error(
    `error: ${IMAGE_NAME} is ${sourceSize} bytes, over the 1 MiB limit`,
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, IMAGE_NAME);
copyFileSync(sourcePath, targetPath);

const writtenSize = statSync(targetPath).size;
if (writtenSize !== sourceSize) {
  console.error(
    `error: wrote ${writtenSize} bytes but expected ${sourceSize}`,
  );
  process.exit(1);
}

console.log(`wrote ${targetPath} (${writtenSize} bytes)`);
