const Vehicle = require('../models/Vehicle');
const User = require('../models/User');

exports.createVehicle = async (req, res, next) => {
  const { type, brand, model, year, plateNumber } = req.body;

  try {
    const vehicle = await Vehicle.create({
      userId: req.user.id,
      type,
      brand,
      model,
      year,
      plateNumber,
    });

    await User.findByIdAndUpdate(req.user.id, {
      $push: { vehicles: vehicle.id },
    });

    return res.status(201).json({ success: true, vehicle });
  } catch (error) {
    return next(error);
  }
};

exports.getVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    return res.json({ success: true, items: vehicles });
  } catch (error) {
    return next(error);
  }
};

exports.deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    await vehicle.deleteOne();
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { vehicles: vehicle.id },
    });

    return res.json({ success: true, message: 'Vehicle deleted' });
  } catch (error) {
    return next(error);
  }
};
