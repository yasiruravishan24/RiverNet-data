import { Router } from "express";
import { validateSearch } from "#validators/validateSearch.validator.js";
import { getFloodNearby } from "#controllers/flood.controller.js";

const router = Router();

router.get("/nearby", validateSearch, getFloodNearby);

export default router;
