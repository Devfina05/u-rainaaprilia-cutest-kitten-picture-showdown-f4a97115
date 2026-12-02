// Cutest Kitten Picture Showdown
// Entry for the make.fun bounty "Cutest Kitten Picture Showdown".
// The picture: an orange tabby kitten on a cream knitted blanket in soft
// morning sunlight, one front paw raised showing pink paw pads, big amber
// eyes, pink nose, looking up at the camera; softly blurred indoor
// background with a plant and window light.
// Gate: one PNG, at most 1 MiB, at most 1024x1024. The program reads
// kitten.png from the repo, verifies the PNG signature and size, then
// copies it byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.png.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

// PNG signature (8 bytes) followed by the IHDR chunk; width and height are
// the first 8 bytes of the IHDR data, big-endian, at offsets 16 and 20.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const repoDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoDir, "kitten.png");

const buffer = readFileSync(sourcePath);

if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("kitten.png does not start with a valid PNG signature.");
}
if (buffer.length > MAX_BYTES) {
  throw new Error(
    `kitten.png is ${buffer.length} bytes, over the ${MAX_BYTES}-byte limit.`,
  );
}
const width = buffer.readUInt32BE(16);
const height = buffer.readUInt32BE(20);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  throw new Error(
    `kitten.png is ${width}x${height}, over the ${MAX_DIMENSION}x${MAX_DIMENSION} limit.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
copyFileSync(sourcePath, outPath);
const sha256 = createHash("sha256").update(buffer).digest("hex");
console.log(
  `Wrote entry.png: ${width}x${height}, ${buffer.length} bytes, sha256 ${sha256}.`,
);
