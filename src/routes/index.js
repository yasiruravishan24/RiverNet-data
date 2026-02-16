import express from "express";

import riverLevelRoute from "./riverLevelRoute.route.js"

const router = express.Router();

router.use("/river-level", riverLevelRoute);

export default router;
