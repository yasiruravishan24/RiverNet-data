import { DataTypes } from "sequelize";
import { v1 as uuidv1 } from "uuid";
import sequelize from "#configs/database.config.js";

const AlertEvent = sequelize.define(
  "alert_event",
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

    observed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    alert_type: {
      type: DataTypes.STRING(32),
      allowNull: true,
    },

    value: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },

    unit: {
      type: DataTypes.STRING(16),
      allowNull: true,
    },

    message: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    // open / cleared / ack
    status: {
      type: DataTypes.STRING(16),
      allowNull: false,
      defaultValue: "open",
    },

    raw: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    tableName: "alert_events",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      { fields: ["location_id"] },
      { fields: ["status"] },
      { fields: ["location_id", "observed_at"] },
      { fields: ["metric"] },
    ],
  }
);

export default AlertEvent;
