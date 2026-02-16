import { startCron as startRivernetCron } from "./rivernet/cron.js";

export function startJobs() {
  startRivernetCron();
}