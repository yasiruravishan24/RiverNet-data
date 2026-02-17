/**
 * npm run flood -- Ratnapura critical
 */

import dotenv from "dotenv";
dotenv.config({ override: true });

import { Op } from "sequelize";
import { sequelize, Region, Location, WaterLevel, AlertEvent } from "#models/index.js";

function normalizeRegionArg(v) {
  return String(v || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
}

function toFloodType(v) {
  const t = String(v || "major").trim().toLowerCase();
  const allowed = new Set(["minor", "major", "critical", "alert", "moderate", "current"]);
  return allowed.has(t) ? t : "major";
}

async function main() {
  const regionArg = process.argv[2];
  if (!regionArg) {
    console.error("Usage: npm run flood -- <region_code_or_name> [alertType]");
    console.error("   Example: npm run flood -- rathnapura major");
    process.exit(1);
  }

  const regionKey = normalizeRegionArg(regionArg);
  const alertType = toFloodType(process.argv[3] || "major");

  await sequelize.authenticate();

  const region = await Region.findOne({
    where: {
      [Op.or]: [
        { code: regionKey },
        sequelize.where(sequelize.fn("LOWER", sequelize.col("name")), regionArg.trim().toLowerCase()),
      ],
    },
  });

  if (!region) {
    throw new Error(`Region not found in DB: "${regionArg}" (normalized: "${regionKey}")`);
  }

  const locations = await Location.findAll({
    where: {
      region_id: region.id,
      device_type: "river_level",
      is_active: true,
    },
    attributes: ["id", "name", "device_key", "unit_id"],
  });

  if (locations.length === 0) {
    console.log(`No river_level locations found for region: ${region.code}`);
    process.exit(0);
  }

  const now = new Date();

  await sequelize.transaction(async (t) => {
    for (const loc of locations) {
      const wl = await WaterLevel.findOne({
        where: { location_id: loc.id },
        order: [["observed_at", "DESC"]],
        transaction: t,
      });

      if (wl) {
        await wl.update(
          {
            alert_type: alertType,
            updated_at: now,
          },
          { transaction: t }
        );
      }

      const observedAt = wl?.observed_at ?? now;

      const existingEvent = await AlertEvent.findOne({
        where: {
          location_id: loc.id,
          metric: "river_level",
          observed_at: observedAt,
          alert_type: alertType,
        },
        transaction: t,
      });

      const payload = {
        location_id: loc.id,
        metric: "river_level",
        observed_at: observedAt,
        alert_type: alertType,
        value: wl?.level_value ?? null,
        unit: wl?.level_unit ?? "m",
        status: "open",
        message: `Simulated flood for region ${region.code}`,
        raw: {
          simulated: true,
          region: region.code,
          location: { device_key: loc.device_key, unit_id: loc.unit_id, name: loc.name },
          at: now.toISOString(),
        },
      };

      if (!existingEvent) {
        await AlertEvent.create(payload, { transaction: t });
      } else {
        await existingEvent.update(payload, { transaction: t });
      }
    }
  });

  console.log(
    `Flood simulation applied | region=${region.code} | alertType=${alertType} | locations=${locations.length}`
  );

  process.exit(0);
}

main().catch((e) => {
  console.error("Flood simulation failed:", e.message || e);
  process.exit(1);
});
