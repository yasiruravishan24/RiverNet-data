import { DataTypes } from "sequelize";
import { v1 as uuidv1 } from "uuid";
import sequelize from "#configs/database.config.js";

const AlertRule = sequelize.define(
  "alert_rule",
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

    metric: {
      type: DataTypes.STRING(32),
      allowNull: false,
    },

    level: {
      type: DataTypes.STRING(32),
      allowNull: false,
    },

    threshold_value: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },

    unit: {
      type: DataTypes.STRING(16),
      allowNull: true,
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    meta: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    tableName: "alert_rules",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      { fields: ["location_id"] },
      { fields: ["metric"] },
      { fields: ["location_id", "metric"] },
      { fields: ["location_id", "metric", "level"] },
    ],
  }
);

export default AlertRule;
