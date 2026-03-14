const Notification = require('../models/Notification');

exports.getNotifications = async (req, res, next) => {
  try {
    const items = await Notification.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    return res.json({ success: true, items });
  } catch (error) {
    return next(error);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    notification.readAt = new Date();
    await notification.save();

    return res.json({ success: true, notification });
  } catch (error) {
    return next(error);
  }
};
