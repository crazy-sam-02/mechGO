const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    profilePhoto: { type: String, trim: true },
    specialization: [{ type: String, trim: true }],
    certifications: [{ type: String, trim: true }],
    experienceYears: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    responseRate: { type: Number, default: 0 },
    jobCount: { type: Number, default: 0 },
    cancellationCount: { type: Number, default: 0 },
    penaltyScore: { type: Number, default: 0 },
    lastCancellationAt: { type: Date },
    status: {
      type: String,
      enum: ['online', 'offline', 'busy'],
      default: 'offline',
    },
    location: {
      lat: { type: Number },
      lng: { type: Number },
      accuracy: { type: Number },
      updatedAt: { type: Date },
    },
    locationGeo: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: { type: [Number], default: [0, 0] },
    },
  },
  { timestamps: true },
);

mechanicSchema.index({ locationGeo: '2dsphere' });
mechanicSchema.index({ userId: 1 });
mechanicSchema.index({ status: 1 });

const Mechanic = mongoose.model('Mechanic', mechanicSchema);

module.exports = Mechanic;
