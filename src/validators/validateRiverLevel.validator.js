import { query } from "express-validator";
import { handleValidation } from "#middlewares/handleValidation.middleware.js";

export const validateRiverLevel = [
  query("lat")
    .exists().withMessage("lat is required")
    .bail()
    .isFloat({ min: -90, max: 90 }).withMessage("lat must be between -90 and 90")
    .toFloat(),

  query("lng")
    .exists().withMessage("lng is required")
    .bail()
    .isFloat({ min: -180, max: 180 }).withMessage("lng must be between -180 and 180")
    .toFloat(),

  query("radius")
    .optional()
    .isInt({ min: 1, max: 50000 }).withMessage("radius must be 1..50000 meters")
    .toInt(),

  handleValidation,
];