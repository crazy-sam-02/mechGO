const SupportTicket = require('../models/SupportTicket');

exports.createTicket = async (req, res, next) => {
  const { bookingId, category, message } = req.body;

  try {
    const ticket = await SupportTicket.create({
      userId: req.user.id,
      bookingId,
      category,
      messages: message ? [{ senderId: req.user.id, message, createdAt: new Date() }] : [],
    });

    return res.status(201).json({ success: true, ticket });
  } catch (error) {
    return next(error);
  }
};

exports.getTickets = async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { userId: req.user.id };
    const items = await SupportTicket.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, items });
  } catch (error) {
    return next(error);
  }
};
