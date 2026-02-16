import { CONFIG } from "./config.js";

export function buildApiUrl({ deviceKey, startMs, endMs }) {
  const innerPath =
    `api/reports/river-level/title/minute/${startMs}/${endMs}` +
    `?keys=${deviceKey}&last24HoursData=1&isPublic=1`;

  const url = new URL("https://api.rivernet.lk/cache-api.php");

  url.searchParams.set("path", innerPath);

  return url.toString();
}
