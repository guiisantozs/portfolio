import sharp from "sharp";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const directory = new URL("../public/images/avatars/", import.meta.url);
for (const name of ["arms-crossed", "pointing", "laptop"]) {
  const source = new URL(`${name}.png`, directory);
  const output = new URL(`${name}.webp`, directory);
  const small = new URL(`${name}-560.webp`, directory);
  // Full-size WebP is pixel-exact; no color edits, cropping or alpha changes.
  await sharp(fileURLToPath(source))
    .webp({ lossless: true, effort: 6 })
    .toFile(fileURLToPath(output));
  await sharp(fileURLToPath(source))
    .resize({ width: 560, withoutEnlargement: true })
    .webp({ lossless: true, effort: 6 })
    .toFile(fileURLToPath(small));
  const [original, optimized] = await Promise.all([stat(source), stat(output)]);
  const [before, after] = await Promise.all([
    sharp(fileURLToPath(source)).ensureAlpha().raw().toBuffer(),
    sharp(fileURLToPath(output)).ensureAlpha().raw().toBuffer(),
  ]);
  if (before.length !== after.length)
    throw new Error(`${name}: dimensions changed`);
  for (let p = 0; p < before.length; p += 4) {
    if (
      before[p + 3] !== after[p + 3] ||
      (before[p + 3] > 0 &&
        (before[p] !== after[p] ||
          before[p + 1] !== after[p + 1] ||
          before[p + 2] !== after[p + 2]))
    ) {
      throw new Error(`${name}: visible pixels or transparency changed`);
    }
  }
  console.log(
    `${name}: ${original.size} → ${optimized.size} bytes (${Math.round(100 - (optimized.size / original.size) * 100)}% smaller)`,
  );
  console.log(`${name}: original visible pixels and alpha verified.`);
}
