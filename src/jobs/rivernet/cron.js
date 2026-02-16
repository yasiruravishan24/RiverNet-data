import cron from "node-cron";
import { CONFIG, sleep } from "./config.js";
import { buildApiUrl } from "./util.js";
import { fetchJsonWithRetry } from "./http.js";
import { storeDevicePayload } from "./store.js";
import { Location } from "#models/index.js";

async function runOnce() {
  const endMs = Date.now();
  const startMs = endMs - CONFIG.WINDOW_HOURS * 60 * 60 * 1000;

  const locations = await Location.findAll({
    where: { device_type: "river_level" },
    attributes: ["device_key"],
    raw: true,
  });

  const deviceKeys = locations.map((l) => l.device_key).filter(Boolean);

  let i = 0;

  async function worker(workerId) {
    while (i < deviceKeys.length) {
      const idx = i++;
      const deviceKey = deviceKeys[idx];

      try {
        const url = buildApiUrl({ deviceKey, startMs, endMs });
        const json = await fetchJsonWithRetry(url);

        const devices = json?.results?.deviceData ?? [];
        for (const dev of devices) {
          await storeDevicePayload(dev);
        }
      } catch (e) {
        console.error(`[worker ${workerId}] failed for ${deviceKey}:`, e?.message || e);
      }

      await sleep(CONFIG.REQUEST_DELAY_MS);
    }
  }

  await Promise.all(
    Array.from({ length: CONFIG.CONCURRENCY }, (_, w) => worker(w + 1))
  );

  console.log(`cron done | devices=${deviceKeys.length}`);
}

export function startCron() {
  cron.schedule(CONFIG.CRON_EXPR, async () => {
    try {
      await runOnce();
    } catch (e) {
      console.error("cron run failed:", e);
    }
  });

  console.log(`scheduled: ${CONFIG.CRON_EXPR}`);
}
