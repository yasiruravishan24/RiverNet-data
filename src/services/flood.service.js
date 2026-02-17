import { QueryTypes } from "sequelize";
import { sequelize } from "#models/index.js";
import { getNearbyRiverLevelsService } from "#services/riverLevel.service.js";

export async function getFloodNearbyService({ lat, lng, radius = 10000 }) {
  const { count, data: rivers } = await getNearbyRiverLevelsService({ lat, lng, radius });

  const floodRiver = rivers.find((r) => {
    const t =
      r?.latest_alert_event?.alert_type ??
      r?.latest_water_level?.alert_type ??
      "normal";
    return t && t !== "normal";
  });

  const isFlooded = !!floodRiver;

  const rescueCenters = await sequelize.query(
    `
    SELECT rc.*,
           (ST_Distance_Sphere(POINT(rc.longitude, rc.latitude), POINT(:lng, :lat)) / 1000) AS distance_km
    FROM rescue_centers rc
    WHERE rc.is_active = 1
    ORDER BY distance_km ASC
    LIMIT 3
    `,
    { replacements: { lat, lng }, type: QueryTypes.SELECT }
  );

  const roadRadiusM = 5000;
  const roads = await sequelize.query(
    `
    SELECT rp.*,
           (ST_Distance_Sphere(POINT(rp.longitude, rp.latitude), POINT(:lng, :lat)) / 1000) AS distance_km
    FROM road_points rp
    WHERE rp.is_active = 1
    HAVING (distance_km * 1000) <= :radius
    ORDER BY distance_km ASC
    `,
    { replacements: { lat, lng, radius: roadRadiusM }, type: QueryTypes.SELECT }
  );

  console.log(isFlooded, 'hehehe')

  const blockedRoads = roads.map((r) => ({
    id: r.id,
    code: r.code,
    name: r.name,
    road_type: r.road_type,
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
    distance_km: Number(r.distance_km),
    status: isFlooded && (Number(r.distance_km) * 1000) <= 2000 ? "blocked" : "open",
    reason: isFlooded && (Number(r.distance_km) * 1000) <= 2000 ? "flood" : null,
  }));

  return {
    river: {
      count,
      radius_m: radius,
      data: rivers,
    },
    isFlooded,
    floodSource: isFlooded
      ? {
          device_key: floodRiver.device_key,
          name: floodRiver.name,
          alert_type:
            floodRiver?.latest_alert_event?.alert_type ??
            floodRiver?.latest_water_level?.alert_type ??
            "unknown",
          distance_m: floodRiver.distance,
          latest_water_level: floodRiver.latest_water_level,
          latest_alert_event: floodRiver.latest_alert_event,
        }
      : null,
    rescueCenters: rescueCenters.map((rc) => ({
      id: rc.id,
      code: rc.code,
      name: rc.name,
      type: rc.type,
      address: rc.address,
      phone: rc.phone,
      latitude: Number(rc.latitude),
      longitude: Number(rc.longitude),
      distance_km: Number(rc.distance_km),
    })),
    roads: blockedRoads,
  };
}
