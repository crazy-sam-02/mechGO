const mongoose = require('mongoose');

const authEventSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: {
      type: String,
      enum: [
        'register',
        'login_success',
        'login_failed',
        'logout',
        'token_refresh',
        'account_locked',
      ],
      required: true,
    },
    ip: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    metadata: { type: Object },
  },
  { timestamps: true },
);

authEventSchema.index({ userId: 1, createdAt: -1 });

authEventSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

const AuthEvent = mongoose.model('AuthEvent', authEventSchema);

module.exports = AuthEvent;
