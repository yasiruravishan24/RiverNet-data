import fs from "node:fs";
import path from "node:path";
import { v1 as uuidv1 } from "uuid";
import { Region } from "#models/index.js";

const SEED_DIR = path.resolve(process.cwd(), "storage", "data");

const seedRegions = async () => {
  const regions = JSON.parse(
    fs.readFileSync(path.join(SEED_DIR, "regions.seed.json"), "utf-8")
  );

  for (const r of regions) {
    const code = r.code;
    const name = r.name;

    const existing = await Region.findOne({ where: { code } });

    if (!existing) {
      await Region.create({
        id: uuidv1(),
        code,
        name,
      });
    } else {
      await existing.update({ name });
    }
  }

  console.log("Regions seeded");
};

export default seedRegions;
