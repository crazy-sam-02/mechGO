const Booking = require('../models/Booking');
const Mechanic = require('../models/Mechanic');
const { canTransition } = require('../services/bookingService');

exports.createBooking = async (req, res, next) => {
  const { mechanicId, vehicleId, serviceType, issueDescription, location, scheduleAt, pricing } =
    req.body;

  try {
    if (req.user.role !== 'user') {
      return res.status(403).json({ message: 'Only users can create bookings' });
    }

    const booking = await Booking.create({
      userId: req.user.id,
      mechanicId,
      vehicleId,
      serviceType,
      issueDescription,
      location,
      scheduleAt: scheduleAt ? new Date(scheduleAt) : undefined,
      pricing,
      timelineEvents: [
        {
          status: 'pending',
          timestamp: new Date(),
          actor: { id: req.user.id, role: req.user.role },
        },
      ],
    });

    return res.status(201).json(booking);
  } catch (error) {
    return next(error);
  }
};

exports.getBookings = async (req, res, next) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);
  const skip = (page - 1) * limit;
  const { status, userId } = req.query;

  const filter = {};
  if (status) filter.status = status;

  try {
    if (req.user.role === 'user') {
      filter.userId = req.user.id;
    } else if (req.user.role === 'mechanic') {
      const mechanic = await Mechanic.findOne({ userId: req.user.id });
      if (!mechanic) {
        return res.json({
          items: [],
          pagination: { page, limit, total: 0, pages: 0 },
        });
      }
      filter.mechanicId = mechanic.id;
    } else if (userId) {
      filter.userId = userId;
    }

    const [items, total] = await Promise.all([
      Booking.find(filter).skip(skip).limit(limit),
      Booking.countDocuments(filter),
    ]);

    return res.json({
      items,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return next(error);
  }
};

exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (req.user.role === 'user' && booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    return res.json(booking);
  } catch (error) {
    return next(error);
  }
};

exports.updateBookingStatus = async (req, res, next) => {
  const { status } = req.body;

  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (!canTransition(booking.status, status)) {
      return res.status(400).json({ message: 'Invalid status transition' });
    }

    let mechanic = null;
    if (req.user.role === 'mechanic') {
      mechanic = await Mechanic.findOne({ userId: req.user.id });
      if (!mechanic) {
        return res.status(403).json({ message: 'Mechanic profile not found' });
      }

      if (booking.mechanicId && booking.mechanicId.toString() !== mechanic.id) {
        return res.status(409).json({ message: 'Booking already assigned' });
      }

      if (status === 'accepted') {
        const activeBooking = await Booking.findOne({
          mechanicId: mechanic.id,
          status: { $in: ['accepted', 'en_route', 'arrived', 'in_progress'] },
        }).select('_id');

        if (activeBooking) {
          return res.status(409).json({ message: 'Mechanic already has an active booking' });
        }
      }
    }

    if (status === 'cancelled' && req.user.role === 'mechanic') {
      const reassigned = await autoReassignBooking({
        booking,
        mechanic,
        actor: { id: req.user.id, role: req.user.role },
      });
      return res.json(reassigned);
    }

    const filter = {
      _id: booking.id,
      status: status === 'accepted' ? 'pending' : booking.status,
    };

    if (status === 'accepted') {
      if (req.user.role === 'mechanic') {
        filter.$or = [
          { mechanicId: { $exists: false } },
          { mechanicId: null },
          { mechanicId: mechanic.id },
        ];
      }
    } else if (req.user.role === 'mechanic') {
      filter.mechanicId = mechanic.id;
    }

    const update = {
      $set: {
        status,
      },
      $push: {
        timelineEvents: {
          status,
          timestamp: new Date(),
          actor: { id: req.user.id, role: req.user.role },
        },
      },
    };

    if (status === 'accepted' && req.user.role === 'mechanic') {
      update.$set.mechanicId = mechanic.id;
    }

    const updated = await Booking.findOneAndUpdate(filter, update, {
      new: true,
    });

    if (!updated) {
      return res.status(409).json({ message: 'Booking was updated by another process' });
    }

    return res.json(updated);
  } catch (error) {
    return next(error);
  }
};

const autoReassignBooking = async ({ booking, mechanic, actor }) => {
  const now = new Date();
  await Mechanic.updateOne(
    { _id: mechanic.id },
    {
      $inc: { cancellationCount: 1, penaltyScore: 1 },
      $set: { lastCancellationAt: now },
    },
  );

  const nextMechanic = await findNextMechanic(booking, mechanic.id);

  const filter = {
    _id: booking.id,
    status: booking.status,
    mechanicId: mechanic.id,
  };

  const update = {
    $set: {
      status: 'pending',
      mechanicId: nextMechanic ? nextMechanic.id : null,
    },
    $push: {
      timelineEvents: {
        $each: [
          { status: 'cancelled', timestamp: now, actor },
          {
            status: 'pending',
            timestamp: now,
            actor: { role: 'system' },
          },
        ],
      },
    },
  };

  const updated = await Booking.findOneAndUpdate(filter, update, { new: true });
  if (!updated) {
    return { message: 'Booking was updated by another process' };
  }

  return {
    booking: updated,
    message: nextMechanic
      ? 'Mechanic cancelled. Reassigned to a new mechanic.'
      : 'Mechanic cancelled. Searching for another mechanic.',
    reassigned: Boolean(nextMechanic),
  };
};

const findNextMechanic = async (booking, excludedMechanicId) => {
  const activeStatuses = ['accepted', 'en_route', 'arrived', 'in_progress'];
  const limit = 10;

  const baseQuery = { status: 'online', _id: { $ne: excludedMechanicId } };
  let candidates = [];

  if (typeof booking.location?.lat === 'number' && typeof booking.location?.lng === 'number') {
    candidates = await Mechanic.find({
      ...baseQuery,
      locationGeo: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [booking.location.lng, booking.location.lat],
          },
          $maxDistance: 10000,
        },
      },
    }).limit(limit);
  } else {
    candidates = await Mechanic.find(baseQuery).sort({ updatedAt: -1 }).limit(limit);
  }

  for (const candidate of candidates) {
    const active = await Booking.findOne({
      mechanicId: candidate.id,
      status: { $in: activeStatuses },
    }).select('_id');
    if (!active) {
      return candidate;
    }
  }

  return null;
};

exports.deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (req.user.role === 'user' && booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await booking.deleteOne();
    return res.json({ message: 'Booking deleted' });
  } catch (error) {
    return next(error);
  }
};
