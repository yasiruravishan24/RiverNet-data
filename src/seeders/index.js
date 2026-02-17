import seedRegions from "./region.seeder.js";
import seedLocations from "./location.seeder.js";
import seedRescueCenters from "./rescueCenter.seeder.js";
import seedRoadPoints from "./roadPoint.seeder.js";
import seedRoadBlocks from "./roadBlock.seeder.js";

(async () => {
  try {
    await seedRegions();
    await seedLocations();
    await seedRescueCenters();
    await seedRoadPoints();
    await seedRoadBlocks();
    
    console.log("All seeders finished");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
})();