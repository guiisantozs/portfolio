import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { stat } from "node:fs/promises";

for (const name of ["void", "ares-go", "floresce-conquista", "floresce-conquista-home", "dropou"]) {
  const input = fileURLToPath(
    new URL(`../assets/projects/${name}.png`, import.meta.url),
  );
  const output = fileURLToPath(
    new URL(`../public/images/projects/${name}.webp`, import.meta.url),
  );
  const small = fileURLToPath(
    new URL(`../public/images/projects/${name}-900.webp`, import.meta.url),
  );
  await sharp(input)
    .resize({ width: 1900, withoutEnlargement: true })
    .webp({ quality: 93, effort: 6, smartSubsample: true })
    .toFile(output);
  await sharp(input)
    .resize({ width: 900, withoutEnlargement: true })
    .webp({ quality: 93, effort: 6, smartSubsample: true })
    .toFile(small);
  if (name === "dropou") {
    const lossless = await sharp(input)
      .webp({ lossless: true, effort: 6 })
      .toBuffer();
    if (lossless.length < (await stat(output)).size) {
      const { writeFile } = await import("node:fs/promises");
      await writeFile(output, lossless);
    }
  }
  const crop =
    name === "ares-go"
      ? { left: 775, top: 185, width: 505, height: 620 }
      : name === "floresce-conquista"
        ? { left: 0, top: 530, width: 1745, height: 270 }
        : null;
  if (crop) {
    const cover = fileURLToPath(
      new URL(`../public/images/projects/${name}-cover.webp`, import.meta.url),
    );
    const coverSmall = fileURLToPath(
      new URL(
        `../public/images/projects/${name}-cover-900.webp`,
        import.meta.url,
      ),
    );
    await sharp(input)
      .extract(crop)
      .resize({ width: 1900, withoutEnlargement: true })
      .webp({ quality: 93, effort: 6 })
      .toFile(cover);
    await sharp(input)
      .extract(crop)
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 93, effort: 6 })
      .toFile(coverSmall);
  }
  const metadata = await sharp(output).metadata();
  const [source, optimized] = await Promise.all([stat(input), stat(output)]);
  console.log(
    `${name}: ${metadata.width}x${metadata.height}, ${source.size} → ${optimized.size} bytes`,
  );
}
