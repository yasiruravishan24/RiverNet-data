import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const configs = {
  connection: process.env.DB_CONNECTION || "mysql",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || "3306",
  database: process.env.DB_DATABASE || "testdb",
  user: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD || "",
};

const sequelize = new Sequelize(
  configs.database,
  configs.user,
  configs.password,
  {
    dialect: configs.connection,
    host: configs.host,
    port: configs.port,
    logging: false,
  }
);

export default sequelize;
