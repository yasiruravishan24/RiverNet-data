import express from "express";

import riverLevelRoute from "./riverLevel.route.js";
import floodRoutes from "./flood.routes.js";

const router = express.Router();

router.use("/river-level", riverLevelRoute);
router.use("/flood", floodRoutes);

export default router;
