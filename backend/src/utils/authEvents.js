const AuthEvent = require('../models/AuthEvent');

const recordAuthEvent = async ({ userId, type, ip, userAgent, metadata }) => {
  try {
    await AuthEvent.create({ userId, type, ip, userAgent, metadata });
  } catch (error) {
    // Avoid blocking auth flows on audit logging failures.
  }
};

module.exports = { recordAuthEvent };
