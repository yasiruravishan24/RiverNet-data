import { Location, WaterLevel, AlertRule, AlertEvent } from "#models/index.js";

const toNum = (v) => {
  const n = Number(v);
  return Number.isNaN(n) ? null : n;
};

export async function storeDevicePayload(device) {
  const deviceKey = device?.deviceKey;
  if (!deviceKey) return;

  const loc = await Location.findOne({ where: { device_key: deviceKey } });
  if (!loc) return;

  // ALERT RULES
  const rules = Array.isArray(device?.alerts) ? device.alerts : [];
  for (const a of rules) {
    const metric = a?.alertFor || device?.type || "river_level";
    const level = a?.alertLabel;
    const threshold_value = toNum(a?.alertValue);
    if (!level || threshold_value == null) continue;

    const existing = await AlertRule.findOne({
      where: { location_id: loc.id, metric, level },
    });

    const payload = {
      location_id: loc.id,
      metric,
      level,
      threshold_value,
      unit: "m",
      is_active: true,
      meta: {
        alertColor: a?.alertColor ?? null,
        alertType: a?.alertType ?? null,
        unitId: a?.unitId ?? null,
        sourceId: a?.id ?? null,
      },
    };

    if (!existing) await AlertRule.create(payload);
    else await existing.update(payload);
  }

  // WATER LEVEL 
  const latest = device?.latest || {};
  const latestRecord = latest?.actualLatestRecord || latest?.latestRecord || null;

  const observed_at = latestRecord?.datetime ? new Date(latestRecord.datetime) : null;
  const received_at = latestRecord?.received_at ? new Date(latestRecord.received_at) : null;

  const level_value =
    toNum(latestRecord?.value) ?? toNum(latest?.latestLevel);

  const level_unit = latest?.latestLevelUnit || "m";
  const alert_type = latest?.alertType || null;

  if (observed_at) {
    const wlExisting = await WaterLevel.findOne({
      where: { location_id: loc.id, observed_at },
    });

    const wlPayload = {
      location_id: loc.id,
      observed_at,
      received_at,
      level_value,
      level_unit,
      alert_type,
      has_comm_30m: latest?.hasCommunicatedWithinLast30Minutes ?? null,
      has_comm_1h: latest?.hasCommunicatedWithinLastHour ?? null,
      raw: latestRecord,
    };

    if (!wlExisting) await WaterLevel.create(wlPayload);
    else await wlExisting.update(wlPayload);
  }

  // ALERT EVENT
  const metric = device?.type || "river_level";
  if (observed_at) {
    const aeExisting = await AlertEvent.findOne({
      where: { location_id: loc.id, metric, observed_at, alert_type },
    });

    const status = alert_type && alert_type !== "normal" ? "open" : "cleared";

    const aePayload = {
      location_id: loc.id,
      metric,
      observed_at,
      alert_type,
      value: level_value,
      unit: level_unit,
      message: null,
      status,
      raw: { latest, latestRecord, deviceKey },
    };

    if (!aeExisting) await AlertEvent.create(aePayload);
    else await aeExisting.update(aePayload);
  }
}
