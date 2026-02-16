import { getNearbyRiverLevelsService } from "#services/riverLevel.service.js";

export const getRiverLevelNearBy = async (req, res, next) => {
  try {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    const radius = req.query.radius ? Number(req.query.radius) : 1000;

    const { count, data } = await getNearbyRiverLevelsService({ lat, lng, radius });

    res.json({
      lat,
      lng,
      radius_m: radius,
      count,
      data,
    });
  } catch (err) {
    next(err);
  }
};
