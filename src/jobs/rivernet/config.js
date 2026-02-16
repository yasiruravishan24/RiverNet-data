export const CONFIG = {
  CRON_EXPR: "*/10 * * * *",
  WINDOW_HOURS: 2,

  CONCURRENCY: 3,
  REQUEST_DELAY_MS: 1200,

  RETRIES: 3,
  RETRY_BASE_DELAY_MS: 1500,

  BASE_URL: "https://api.rivernet.lk/cache-api.php",
};

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
