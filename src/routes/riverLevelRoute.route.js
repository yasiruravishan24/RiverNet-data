import express from "express";

import { validateRiverLevel } from "#validators/validateRiverLevel.validator.js";
import { getRiverLevelNearBy } from "#controllers/riverLevel.controller.js";

const router = express.Router();

router.get("/nearby", validateRiverLevel, getRiverLevelNearBy);

export default router;
