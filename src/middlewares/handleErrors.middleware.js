export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
};

export const globalErrorHandler = (err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message });
};
