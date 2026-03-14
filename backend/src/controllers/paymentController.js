const Payment = require('../models/Payment');
const Booking = require('../models/Booking');

exports.createPayment = async (req, res, next) => {
  const { bookingId, amount, currency, method, providerTxnId, status } = req.body;

  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (req.user.role === 'user' && booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const payment = await Payment.create({
      bookingId,
      amount,
      currency,
      method,
      providerTxnId,
      status,
    });

    return res.status(201).json({ success: true, payment });
  } catch (error) {
    return next(error);
  }
};

exports.getPaymentsByBooking = async (req, res, next) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (req.user.role === 'user' && booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const payments = await Payment.find({ bookingId }).sort({ createdAt: -1 });
    return res.json({ success: true, items: payments });
  } catch (error) {
    return next(error);
  }
};
