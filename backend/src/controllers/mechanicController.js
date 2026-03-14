const Mechanic = require('../models/Mechanic');

exports.getMechanics = async (req, res, next) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);
  const skip = (page - 1) * limit;
  const { q, lat, lng, radiusKm, status } = req.query;

  const filter = {};

  if (q) {
    filter.$or = [
      { specialization: { $regex: q, $options: 'i' } },
      { certifications: { $regex: q, $options: 'i' } },
    ];
  }

  if (status) {
    filter.status = status;
  }

  if (lat && lng) {
    const distance = (parseFloat(radiusKm) || 10) * 1000;
    filter.locationGeo = {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(lng), parseFloat(lat)],
        },
        $maxDistance: distance,
      },
    };
  }

  try {
    const [items, total] = await Promise.all([
      Mechanic.find(filter).skip(skip).limit(limit),
      Mechanic.countDocuments(filter),
    ]);

    return res.json({
      items,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return next(error);
  }
};

exports.getNearby = async (req, res, next) => {
  const { lat, lng, radiusKm } = req.query;
  if (!lat || !lng) {
    return res.status(400).json({ success: false, message: 'lat and lng are required' });
  }

  const distance = (parseFloat(radiusKm) || 10) * 1000;
  try {
    const items = await Mechanic.find({
      locationGeo: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: distance,
        },
      },
    }).limit(50);

    return res.json({ items });
  } catch (error) {
    return next(error);
  }
};

exports.getMechanicById = async (req, res, next) => {
  try {
    const mechanic = await Mechanic.findById(req.params.id);
    if (!mechanic) {
      return res.status(404).json({ message: 'Mechanic not found' });
    }
    return res.json(mechanic);
  } catch (error) {
    return next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  const { mechanicId, status, location } = req.body;

  try {
    const mechanic =
      req.user.role === 'mechanic'
        ? await Mechanic.findOne({ userId: req.user.id })
        : await Mechanic.findById(mechanicId);

    if (!mechanic) {
      return res.status(404).json({ message: 'Mechanic not found' });
    }

    if (status) {
      mechanic.status = status;
    }

    if (location) {
      mechanic.location = {
        ...mechanic.location,
        ...location,
        updatedAt: new Date(),
      };
      if (typeof location.lat === 'number' && typeof location.lng === 'number') {
        mechanic.locationGeo = {
          type: 'Point',
          coordinates: [location.lng, location.lat],
        };
      }
    }

    await mechanic.save();
    return res.json(mechanic);
  } catch (error) {
    return next(error);
  }
};
