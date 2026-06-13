const fs = require("fs/promises");
const path = require("path");
const sharp = require("sharp");

const assets = [
  { src: "public/teeth1.png", base: "teeth-before", widths: [640, 1100] },
  { src: "public/teeth2.png", base: "teeth-after", widths: [640, 1100] },
  { src: "public/indianfamily.png", base: "indianfamily", widths: [640, 1200] },
  { src: "public/family image.jpeg", base: "family-image", widths: [640, 1200] },
  { src: "public/LOGO R .jpg.jpeg", base: "logo-r", widths: [96, 192] }
];

const suffixFor = (width) => {
  if (width <= 192) return `${width}w`;
  if (width <= 700) return "mobile";
  return "desktop";
};

async function optimize() {
  const root = process.cwd();
  const outDir = path.join(root, "public", "optimized");
  const manifest = {};

  await fs.mkdir(outDir, { recursive: true });

  for (const asset of assets) {
    const input = path.join(root, asset.src);
    const meta = await sharp(input).metadata();
    manifest[asset.base] = {
      original: { width: meta.width, height: meta.height },
      variants: []
    };

    for (const width of asset.widths) {
      const output = path.join(outDir, `${asset.base}-${suffixFor(width)}.webp`);
      const info = await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: asset.base === "logo-r" ? 82 : 76, effort: 4 })
        .toFile(output);

      manifest[asset.base].variants.push({
        file: output.replace(path.join(root, "public"), "").replace(/\\/g, "/"),
        width: info.width,
        height: info.height,
        bytes: info.size
      });
    }
  }

  console.log(JSON.stringify(manifest, null, 2));
}

optimize().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
