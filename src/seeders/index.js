import seedRegions from "./region.seeder.js";
import seedLocations from "./location.seeder.js";

(async () => {
  try {
    await seedRegions();
    await seedLocations();
    
    console.log("All seeders finished");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
})();