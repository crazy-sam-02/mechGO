const mongoose = require('mongoose');

const authSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    refreshTokenHash: { type: String, required: true },
    deviceId: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    ip: { type: String, trim: true },
    lastSeenAt: { type: Date, default: Date.now },
    revokedAt: { type: Date },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true },
);

authSessionSchema.index({ userId: 1, createdAt: -1 });
authSessionSchema.index({ refreshTokenHash: 1 });
authSessionSchema.index({ expiresAt: 1 });

authSessionSchema.methods.isActive = function () {
  return !this.revokedAt && this.expiresAt > new Date();
};

const AuthSession = mongoose.model('AuthSession', authSessionSchema);

module.exports = AuthSession;
