import { DataTypes } from "sequelize";
import { v1 as uuidv1 } from "uuid";
import sequelize from "#configs/database.config.js";

const Region = sequelize.define(
  "region",
  {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      allowNull: false,
      defaultValue: () => uuidv1(),
    },
    code: {
      type: DataTypes.STRING(64),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(128),
      allowNull: true,
    },
  },
  {
    tableName: "regions",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

export default Region;
