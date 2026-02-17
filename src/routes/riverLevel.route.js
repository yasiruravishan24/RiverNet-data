import express from "express";

import { validateSearch } from "#validators/validateSearch.validator.js";
import { getRiverLevelNearBy } from "#controllers/riverLevel.controller.js";

const router = express.Router();

router.get("/nearby", validateSearch, getRiverLevelNearBy);

export default router;
