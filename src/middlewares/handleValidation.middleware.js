import { validationResult } from "express-validator";

export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {

    const formatted = {};
    
    errors.array({ onlyFirstError: true }).forEach(err => {
      formatted[err.path] = err.msg;
    });

    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: formatted
    });
  }

  next();
};
