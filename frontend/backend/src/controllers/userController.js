const User = require('../models/User');
const Vehicle = require('../models/Vehicle');

/**
 * Get the authenticated user's profile
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {Function} next
 */
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('vehicles');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.json(user);
  } catch (error) {
    return next(error);
  }
};

/**
 * Update the authenticated user's profile
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {Function} next
 */
exports.updateProfile = async (req, res, next) => {
  const { name, phone, email, password, notificationPrefs } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (email) user.email = email;
    if (password) user.password = password;
    if (notificationPrefs) {
      user.notificationPrefs = {
        ...user.notificationPrefs,
        ...notificationPrefs,
      };
    }

    await user.save();
    return res.json(user);
  } catch (error) {
    return next(error);
  }
};

exports.addVehicle = async (req, res, next) => {
  const { type, brand, model, year } = req.body;

  try {
    const vehicle = await Vehicle.create({
      userId: req.user.id,
      type,
      brand,
      model,
      year,
    });

    await User.findByIdAndUpdate(req.user.id, {
      $push: { vehicles: vehicle.id },
    });
    return res.status(201).json(vehicle);
  } catch (error) {
    return next(error);
  }
};
