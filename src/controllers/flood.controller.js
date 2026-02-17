import { getFloodNearbyService } from "#services/flood.service.js";

export const getFloodNearby = async (req, res, next) => {
  try {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    const radius = req.query.radius ? Number(req.query.radius) : 10000;

    const result = await getFloodNearbyService({ lat, lng, radius });

    res.json({
      lat,
      lng,
      radius_m: radius,
      ...result,
    });
  } catch (e) {
    next(e);
  }
};
