import fs from "node:fs";
import path from "node:path";
import { RescueCenter } from "#models/index.js";

const SEED_DIR = path.resolve(process.cwd(), "storage", "data");
const FILE = "rescueCenters.seed.json";

const seedRescueCenters = async () => {
  const items = JSON.parse(fs.readFileSync(path.join(SEED_DIR, FILE), "utf-8"));

  for (const it of items) {
    const existing = await RescueCenter.findOne({ where: { code: it.code } });
    if (!existing) await RescueCenter.create(it);
    else await existing.update(it);
  }

  console.log(`Rescue centers upserted: ${items.length}`);
}

export default seedRescueCenters;
