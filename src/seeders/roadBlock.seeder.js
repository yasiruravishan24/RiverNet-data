import fs from "node:fs";
import path from "node:path";
import { RoadPoint, RoadBlock } from "#models/index.js";

const SEED_DIR = path.resolve(process.cwd(), "storage", "data");
const FILE = "roadBlocks.seed.json";

const seedRoadBlocks = async () => {
  const items = JSON.parse(fs.readFileSync(path.join(SEED_DIR, FILE), "utf-8"));

  for (const it of items) {
    const rp = await RoadPoint.findOne({ where: { code: it.road_point_code } });
    if (!rp) throw new Error(`RoadPoint not found for code: ${it.road_point_code}`);

    const existing = await RoadBlock.findOne({ where: { source: it.source ?? "seed", road_point_id: rp.id } });

    const payload = {
      road_point_id: rp.id,
      status: it.status,
      reason: it.reason ?? null,
      source: it.source ?? "seed",
      note: it.note ?? null,
      reported_at: new Date(),
    };

    if (!existing) await RoadBlock.create(payload);
    else await existing.update(payload);
  }

  console.log(`RoadBlocks upserted: ${items.length}`);
}

export default seedRoadBlocks;