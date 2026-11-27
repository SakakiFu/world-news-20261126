// Self-contained entry script for the make.fun news-image-20261126 bounty.
// It copies the shipped entry.png (a 1024x1024 front page for 26 November 2026)
// to $MAKEFUN_OUTPUT_DIR after validating it. No network, no clock,
// no randomness, no external programs, and it reads nothing outside this
// directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || here;
const outPath = join(outDir, "entry.png");

const data = readFileSync(sourcePath);

// Must be a PNG: 8-byte magic signature.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (data.length < 33 || !data.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG file");
}

// The first chunk must be IHDR (chunk type at bytes 12..16).
if (data.subarray(12, 16).toString("ascii") !== "IHDR") {
  throw new Error("entry.png is missing its IHDR chunk");
}

// IHDR chunk: width and height are big-endian uint32 at offsets 16 and 20.
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}

if (data.length > 1024 * 1024) {
  throw new Error(`entry.png must be at most 1 MiB, got ${data.length} bytes`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, data);

// Verify the copy byte-for-byte.
const copied = readFileSync(outPath);
if (!copied.equals(data)) {
  throw new Error("copied entry.png does not match the source byte-for-byte");
}

console.log(`Wrote ${outPath} (${data.length} bytes, 1024x1024 PNG)`);
