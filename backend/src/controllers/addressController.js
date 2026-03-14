const Address = require('../models/Address');

exports.createAddress = async (req, res, next) => {
  const { label, address, lat, lng, isDefault } = req.body;

  try {
    if (isDefault) {
      await Address.updateMany({ userId: req.user.id }, { $set: { isDefault: false } });
    }

    const entry = await Address.create({
      userId: req.user.id,
      label,
      address,
      lat,
      lng,
      isDefault,
    });

    return res.status(201).json({ success: true, address: entry });
  } catch (error) {
    return next(error);
  }
};

exports.getAddresses = async (req, res, next) => {
  try {
    const items = await Address.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    return res.json({ success: true, items });
  } catch (error) {
    return next(error);
  }
};

exports.updateAddress = async (req, res, next) => {
  const { label, address, lat, lng, isDefault } = req.body;

  try {
    const entry = await Address.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!entry) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    if (typeof isDefault === 'boolean' && isDefault) {
      await Address.updateMany({ userId: req.user.id }, { $set: { isDefault: false } });
    }

    if (label) entry.label = label;
    if (address) entry.address = address;
    if (typeof lat === 'number') entry.lat = lat;
    if (typeof lng === 'number') entry.lng = lng;
    if (typeof isDefault === 'boolean') entry.isDefault = isDefault;

    await entry.save();
    return res.json({ success: true, address: entry });
  } catch (error) {
    return next(error);
  }
};

exports.deleteAddress = async (req, res, next) => {
  try {
    const entry = await Address.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!entry) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    await entry.deleteOne();
    return res.json({ success: true, message: 'Address deleted' });
  } catch (error) {
    return next(error);
  }
};
