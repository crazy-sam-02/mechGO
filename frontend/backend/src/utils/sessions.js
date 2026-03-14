const AuthSession = require('../models/AuthSession');
const { hashToken, getRefreshExpiryDate } = require('./authTokens');

const createSession = async ({ userId, refreshToken, deviceId, ip, userAgent }) => {
  const refreshTokenHash = hashToken(refreshToken);
  const expiresAt = getRefreshExpiryDate();
  return AuthSession.create({
    userId,
    refreshTokenHash,
    deviceId,
    ip,
    userAgent,
    expiresAt,
  });
};

const revokeSessionByToken = async (refreshToken) => {
  const refreshTokenHash = hashToken(refreshToken);
  const session = await AuthSession.findOne({ refreshTokenHash });
  if (!session) {
    return null;
  }
  session.revokedAt = new Date();
  await session.save();
  return session;
};

const findSessionByToken = async (refreshToken) => {
  const refreshTokenHash = hashToken(refreshToken);
  return AuthSession.findOne({ refreshTokenHash });
};

module.exports = { createSession, revokeSessionByToken, findSessionByToken };
