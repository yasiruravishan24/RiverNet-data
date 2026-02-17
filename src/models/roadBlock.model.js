import { DataTypes } from "sequelize";
import crypto from "node:crypto";
import sequelize from "#configs/database.config.js";

const RoadBlock = sequelize.define(
  "road_block",
  {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      allowNull: false,
      defaultValue: () => crypto.randomUUID(),
    },
    road_point_id: { type: DataTypes.CHAR(36), allowNull: false },
    status: { type: DataTypes.ENUM("open", "blocked"), allowNull: false, defaultValue: "open" },
    reason: { type: DataTypes.STRING(80), allowNull: true },
    source: { type: DataTypes.STRING(30), allowNull: false, defaultValue: "simulated" },
    reported_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    note: { type: DataTypes.STRING(255), allowNull: true },
  },
  {
    tableName: "road_blocks",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

export default RoadBlock;
