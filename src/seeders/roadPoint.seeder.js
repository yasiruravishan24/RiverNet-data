import fs from "node:fs";
import path from "node:path";
import { RoadPoint } from "#models/index.js";

const SEED_DIR = path.resolve(process.cwd(), "storage", "data");
const FILE = "roadPoints.seed.json";

const seedRescueCenters = async () => {
  const items = JSON.parse(fs.readFileSync(path.join(SEED_DIR, FILE), "utf-8"));

  for (const it of items) {
    const existing = await RoadPoint.findOne({ where: { code: it.code } });
    if (!existing) await RoadPoint.create(it);
    else await existing.update(it);
  }

  console.log(`Road points upserted: ${items.length}`);
}

export default seedRescueCenters;