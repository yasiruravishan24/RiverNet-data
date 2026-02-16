import fs from "node:fs";
import path from "node:path";
import { v1 as uuidv1 } from "uuid";
import { Region, Location } from "#models/index.js";

const SEED_DIR = path.resolve(process.cwd(), "storage", "data");

const toNullIfZero = (v) => (v === 0 || v === 0.0 ? null : v);

const seedLocations = async () => {
  const items = JSON.parse(
    fs.readFileSync(path.join(SEED_DIR, "locations.seed.json"), "utf-8")
  );

  for (const it of items) {
    const region = await Region.findOne({ where: { code: it.region } });
    if (!region) throw new Error(`Region code not found: ${it.region}`);

    const payload = {
      region_id: region.id,
      name: it.name,
      device_type: it.device_type,
      unit_id: it.unit_id,
      device_key: it.device_key,
      latitude: toNullIfZero(it.latitude),
      longitude: toNullIfZero(it.longitude),

      // keep these ONLY if your Location table has these columns
      max_level: it.max_level ?? null,
      database_server: it.database_server ?? null,
    };

    // upsert by unique key (device_key)
    const existing = await Location.findOne({ where: { device_key: it.device_key } });

    if (!existing) {
      await Location.create({
        id: uuidv1(),
        ...payload,
      });
    } else {
      await existing.update(payload);
    }
  }

  console.log("Locations seeded");
};

export default seedLocations;
