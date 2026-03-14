const Review = require('../models/Review');
const Booking = require('../models/Booking');

exports.createReview = async (req, res, next) => {
  const { bookingId, mechanicId, rating, comment, tipAmount } = req.body;

  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (req.user.role === 'user' && booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const review = await Review.create({
      bookingId,
      userId: req.user.id,
      mechanicId,
      rating,
      comment,
      tipAmount,
    });

    return res.status(201).json({ success: true, review });
  } catch (error) {
    return next(error);
  }
};

exports.getMechanicReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ mechanicId: req.params.id })
      .sort({ createdAt: -1 })
      .limit(50);
    return res.json({ success: true, items: reviews });
  } catch (error) {
    return next(error);
  }
};
