const MAX_FAILED_ATTEMPTS = Number(process.env.AUTH_MAX_FAILED_ATTEMPTS || 5);
const LOCKOUT_MINUTES = Number(process.env.AUTH_LOCKOUT_MINUTES || 15);

const getLockoutUntil = () => {
  const now = new Date();
  return new Date(now.getTime() + LOCKOUT_MINUTES * 60 * 1000);
};

module.exports = { MAX_FAILED_ATTEMPTS, LOCKOUT_MINUTES, getLockoutUntil };
