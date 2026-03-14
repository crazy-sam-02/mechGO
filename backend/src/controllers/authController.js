const User = require('../models/User');
const AuthSession = require('../models/AuthSession');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/authTokens');
const { recordAuthEvent } = require('../utils/authEvents');
const { getClientInfo } = require('../utils/clientInfo');
const { createSession, findSessionByToken, revokeSessionByToken } = require('../utils/sessions');
const { MAX_FAILED_ATTEMPTS, getLockoutUntil } = require('../utils/lockout');

/**
 * Register a new user
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {Function} next
 */
exports.register = async (req, res, next) => {
  const { name, email, password, phone, deviceId } = req.body;
  const { ip, userAgent } = getClientInfo(req);

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already in use' });
    }

    const user = await User.create({ name, email, password, phone });
    const refreshToken = signRefreshToken({ id: user.id });
    const session = await createSession({
      userId: user.id,
      refreshToken,
      deviceId,
      ip,
      userAgent,
    });
    const accessToken = signAccessToken({ id: user.id, sid: session.id });

    await recordAuthEvent({
      userId: user.id,
      type: 'register',
      ip,
      userAgent,
    });

    return res.status(201).json({
      success: true,
      user,
      token: accessToken,
      refreshToken,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Login a user
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {Function} next
 */
exports.login = async (req, res, next) => {
  const { email, password, deviceId } = req.body;
  const { ip, userAgent } = getClientInfo(req);

  try {
    const user = await User.findOne({ email });
    if (!user) {
      await recordAuthEvent({
        type: 'login_failed',
        ip,
        userAgent,
        metadata: { email },
      });
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    if (user.lockoutUntil && user.lockoutUntil > new Date()) {
      await recordAuthEvent({
        userId: user.id,
        type: 'account_locked',
        ip,
        userAgent,
      });
      return res.status(423).json({ success: false, message: 'Account temporarily locked' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      user.failedLoginAttempts = (user.failedLoginAttempts || 0) + 1;
      if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        user.lockoutUntil = getLockoutUntil();
      }
      await user.save();

      await recordAuthEvent({
        userId: user.id,
        type: 'login_failed',
        ip,
        userAgent,
      });
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    user.lastLoginAt = new Date();
    user.failedLoginAttempts = 0;
    user.lockoutUntil = undefined;
    await user.save();

    const refreshToken = signRefreshToken({ id: user.id });
    const session = await createSession({
      userId: user.id,
      refreshToken,
      deviceId,
      ip,
      userAgent,
    });
    const accessToken = signAccessToken({ id: user.id, sid: session.id });

    await recordAuthEvent({
      userId: user.id,
      type: 'login_success',
      ip,
      userAgent,
    });

    return res.json({ success: true, user, token: accessToken, refreshToken });
  } catch (error) {
    return next(error);
  }
};

exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.json({ success: true, user });
  } catch (error) {
    return next(error);
  }
};

exports.refresh = async (req, res, next) => {
  const { refreshToken } = req.body;
  const { ip, userAgent } = getClientInfo(req);

  try {
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token required' });
    }

    const decoded = verifyRefreshToken(refreshToken);
    const session = await findSessionByToken(refreshToken);
    if (!session || !session.isActive()) {
      return res.status(401).json({ success: false, message: 'Refresh token invalid' });
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    session.lastSeenAt = new Date();
    await session.save();

    const accessToken = signAccessToken({ id: user.id, sid: session.id });

    await recordAuthEvent({
      userId: user.id,
      type: 'token_refresh',
      ip,
      userAgent,
    });

    return res.json({ success: true, token: accessToken });
  } catch (error) {
    return next(error);
  }
};

exports.logout = async (req, res, next) => {
  const { refreshToken } = req.body;
  const { ip, userAgent } = getClientInfo(req);

  try {
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token required' });
    }

    const session = await revokeSessionByToken(refreshToken);
    if (session) {
      await recordAuthEvent({
        userId: session.userId,
        type: 'logout',
        ip,
        userAgent,
      });
    }

    return res.json({ success: true, message: 'Logged out' });
  } catch (error) {
    return next(error);
  }
};

exports.logoutAll = async (req, res, next) => {
  const { ip, userAgent } = getClientInfo(req);

  try {
    await AuthSession.updateMany(
      { userId: req.user.id, revokedAt: { $exists: false } },
      { $set: { revokedAt: new Date() } },
    );

    await recordAuthEvent({
      userId: req.user.id,
      type: 'logout',
      ip,
      userAgent,
      metadata: { scope: 'all' },
    });

    return res.json({ success: true, message: 'Logged out from all devices' });
  } catch (error) {
    return next(error);
  }
};
