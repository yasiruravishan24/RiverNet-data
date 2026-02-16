import { DataTypes } from "sequelize";
import { v1 as uuidv1 } from "uuid";
import sequelize from "#configs/database.config.js";

const WaterLevel = sequelize.define(
  "water_level",
  {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      allowNull: false,
      defaultValue: () => uuidv1(),
    },

    location_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },

    observed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    received_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    level_value: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },

    level_unit: {
      type: DataTypes.STRING(16),
      allowNull: true,
    },

    alert_type: {
      type: DataTypes.STRING(32),
      allowNull: true,
    },

    has_comm_30m: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },

    has_comm_1h: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },

    raw: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    tableName: "water_level",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      { fields: ["location_id"] },
      { fields: ["location_id", "observed_at"] },
      { fields: ["observed_at"] },
    ],
  }
);

export default WaterLevel;
