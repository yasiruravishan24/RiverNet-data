import { CONFIG, sleep } from "./config.js";

export async function fetchJsonWithRetry(url) {
  let attempt = 0;

  while (true) {
    try {
      const res = await fetch(url, { method: "GET" });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status} ${txt.slice(0, 200)}`);
      }
      return await res.json();
    } catch (err) {
      attempt += 1;
      if (attempt > CONFIG.RETRIES) throw err;

      const wait = CONFIG.RETRY_BASE_DELAY_MS * Math.pow(2, attempt - 1);
      await sleep(wait);
    }
  }
}
