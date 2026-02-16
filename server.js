import dotenv from 'dotenv';
dotenv.config({ override: true });

import express from "express";
import cors from "cors";

import { corsOptions } from "#configs/cors.config.js";
import { notFoundHandler, globalErrorHandler } from "#middlewares/handleErrors.middleware.js";

import { sequelize } from "#models/index.js";

import { startJobs } from "#jobs/index.js";

import routes from "#routes/index.js";

const PORT = process.env.APP_PORT || 3000;

const app = express();

app.use(cors(corsOptions));

app.use(express.json());

app.use("/api", routes);

app.use(notFoundHandler);

app.use(globalErrorHandler);

(async () => {
  try {
    // database connection
    await sequelize.sync({ force: false, alter: false });

    startJobs();

    // server listen
    app.listen(PORT, () => {
      console.log(`Server running at port: ${PORT}...`);
    });

  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
})()