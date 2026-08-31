import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/projects");
const outDir = path.join(root, "frames");
fs.mkdirSync(outDir, { recursive: true });

const jobs = [
  { src: "selfish-trader.jpg", slug: "selfish", count: 5, ratio: 16 / 10 },
  { src: "selfish-trader-more.jpg", slug: "selfish-more", count: 3, ratio: 16 / 10 },
  { src: "orbixian.jpg", slug: "orbixian", count: 2, ratio: 16 / 10 },
  { src: "novyra.jpg", slug: "novyra", count: 2, ratio: 16 / 10 },
  { src: "real-estate.jpg", slug: "redstate", count: 2, ratio: 16 / 10 },
  { src: "cleaning-service.jpg", slug: "evergreen", count: 2, ratio: 16 / 10 },
  { src: "project-1.jpg", slug: "ecom", count: 2, ratio: 16 / 10 },
  { src: "project-2.jpg", slug: "saas", count: 2, ratio: 16 / 10 },
  { src: "project-3.jpg", slug: "fintech", count: 2, ratio: 16 / 10 },
];

async function sliceFile({ src, slug, count, ratio }) {
  const file = path.join(root, src);
  if (!fs.existsSync(file)) {
    console.log("skip missing", src);
    return [];
  }
  const img = sharp(file);
  const meta = await img.metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  const sliceH = Math.min(height, Math.round(width / ratio));
  const usable = Math.max(1, height - sliceH);
  const paths = [];

  for (let i = 0; i < count; i++) {
    const top = count === 1 ? 0 : Math.round((usable * i) / (count - 1));
    const dest = path.join(outDir, `${slug}-${String(i + 1).padStart(2, "0")}.jpg`);
    await sharp(file)
      .extract({ left: 0, top, width, height: sliceH })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(dest);
    paths.push(`/projects/frames/${path.basename(dest)}`);
    console.log(path.basename(dest), `${width}x${sliceH} @${top}`);
  }
  return paths;
}

for (const job of jobs) {
  await sliceFile(job);
}
