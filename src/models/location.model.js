import { DataTypes } from "sequelize";
import { v1 as uuidv1 } from "uuid";
import sequelize from "#configs/database.config.js";

const Location = sequelize.define(
  "location",
  {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      allowNull: false,
      defaultValue: () => uuidv1(),
    },

    region_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },

    device_key: {
      type: DataTypes.STRING(32),
      allowNull: false,
      unique: true,
    },

    device_type: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },

    unit_id: {
      type: DataTypes.STRING(16),
      allowNull: true,
    },

    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    short_name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    latitude: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },

    longitude: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    max_level: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    level_unit: {
      type: DataTypes.STRING(16),
      allowNull: true,
    },
    database_server: {
      type: DataTypes.STRING(16),
      allowNull: true,
    },
    show_chart: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    meta: {
      type: DataTypes.JSON,
      allowNull: true,
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "locations",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      { fields: ["region_id"] },
      { fields: ["device_type"] },
      { fields: ["unit_id"] },
    ],
  },
);

export default Location;
