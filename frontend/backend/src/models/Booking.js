const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    mechanicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic' },
    serviceType: { type: String, trim: true },
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: true,
    },
    issueDescription: { type: String, required: true, trim: true },
    location: {
      address: { type: String, required: true, trim: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'en_route', 'arrived', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    scheduleAt: { type: Date },
    pricing: {
      estimate: { type: Number },
      final: { type: Number },
      surgeMultiplier: { type: Number, default: 1 },
      couponId: { type: String, trim: true },
    },
    timelineEvents: [
      {
        status: {
          type: String,
          enum: [
            'pending',
            'accepted',
            'en_route',
            'arrived',
            'in_progress',
            'completed',
            'cancelled',
          ],
          required: true,
        },
        timestamp: { type: Date, default: Date.now },
        actor: {
          id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
          role: { type: String },
        },
      },
    ],
  },
  { timestamps: true },
);

bookingSchema.index({ userId: 1, createdAt: -1 });
bookingSchema.index({ mechanicId: 1, createdAt: -1 });
bookingSchema.index({ status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
