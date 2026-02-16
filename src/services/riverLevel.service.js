import { QueryTypes } from "sequelize";
import {
  sequelize,
  Location,
  WaterLevel,
  AlertEvent,
  AlertRule,
} from "#models/index.js";

export async function getNearbyRiverLevelsService({ lat, lng, radius = 1000 }) {
  const nearby = await sequelize.query(
    `
    SELECT l.id,
           ST_Distance_Sphere(
             POINT(l.longitude, l.latitude),
             POINT(:lng, :lat)
           ) AS distance
    FROM locations l
    WHERE l.device_type = 'river_level'
      AND l.latitude IS NOT NULL
      AND l.longitude IS NOT NULL
    HAVING distance <= :radius
    ORDER BY distance ASC
    `,
    {
      replacements: { lat, lng, radius },
      type: QueryTypes.SELECT,
    },
  );

  const ids = nearby.map((r) => r.id);
  const distanceById = new Map(nearby.map((r) => [r.id, Number(r.distance)]));

  if (ids.length === 0) {
    return { count: 0, data: [] };
  }

  const locations = await Location.findAll({
    where: { id: ids },
    include: [
      {
        model: WaterLevel,
        separate: true,
        order: [["observed_at", "DESC"]],
      },
      {
        model: AlertEvent,
        separate: true,
        required: false,
        where: { metric: "river_level" },
        order: [["observed_at", "DESC"]],
      },
      {
        model: AlertRule,
        separate: true,
        required: false,
        where: { metric: "river_level", is_active: true },
        order: [["threshold_value", "ASC"]],
      },
    ],
  });

  const data = locations
    .map((l) => {
      const j = l.toJSON();

      const wl = j.water_levels?.[0] ?? null;
      const ae = j.alert_events?.[0] ?? null;

      const rules = (j.alert_rules ?? []).map((r) => ({
        level: r.level,
        threshold_value: r.threshold_value,
        unit: r.unit,
      }));

      return {
        ...j,
        distance: distanceById.get(j.id) ?? null,

        latest_water_level: wl
          ? {
              location_id: wl.location_id,
              observed_at: wl.observed_at,
              received_at: wl.received_at,
              level_value: wl.level_value,
              level_unit: wl.level_unit,
              alert_type: wl.alert_type,
              has_comm_30m: wl.has_comm_30m,
              has_comm_1h: wl.has_comm_1h,
            }
          : null,

        latest_alert_event: ae
          ? {
              location_id: ae.location_id,
              metric: ae.metric,
              observed_at: ae.observed_at,
              alert_type: ae.alert_type,
              value: ae.value,
              unit: ae.unit,
              status: ae.status,
            }
          : null,

        alert_rules: rules,
      };
    })
    .sort((a, b) => (a.distance ?? 999999999) - (b.distance ?? 999999999));

  return { count: data.length, data };
}
