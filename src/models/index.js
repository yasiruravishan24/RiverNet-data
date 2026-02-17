import sequelize from "#configs/database.config.js";

import Location from "./location.model.js";
import Region from "./region.model.js";
import WaterLevel from "./waterLevel.model.js";

import AlertRule from "./alertRule.model.js";
import AlertEvent from "./alertEvent.model.js";

import RescueCenter from "./rescueCenter.model.js";
import RoadPoint from "./roadPoint.model.js";
import RoadBlock from "./roadBlock.model.js";

// ----------------------- Associations -----------------------

// Region <-> Location
Region.hasMany(Location, { foreignKey: "region_id" });
Location.belongsTo(Region, { foreignKey: "region_id" });

// Location -> WaterLevel (time-series)
Location.hasMany(WaterLevel, { foreignKey: "location_id" });
WaterLevel.belongsTo(Location, { foreignKey: "location_id" });

// Location -> AlertRule (config)
Location.hasMany(AlertRule, { foreignKey: "location_id" });
AlertRule.belongsTo(Location, { foreignKey: "location_id" });

// Location -> AlertEvent (history)
Location.hasMany(AlertEvent, { foreignKey: "location_id" });
AlertEvent.belongsTo(Location, { foreignKey: "location_id" });

RoadPoint.hasMany(RoadBlock, { foreignKey: "road_point_id" });
RoadBlock.belongsTo(RoadPoint, { foreignKey: "road_point_id" });

// ----------------------- Export -----------------------
export {
  sequelize,
  Region,
  Location,
  WaterLevel,
  AlertRule,
  AlertEvent,
  RescueCenter,
  RoadPoint,
  RoadBlock,
};
