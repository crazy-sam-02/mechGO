const errorHandler = (err, req, res, next) => {
  if (err?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Email already in use',
    });
  }

  const status = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  return res.status(status).json({ success: false, message });
};

module.exports = errorHandler;
