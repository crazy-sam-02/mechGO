const validateRequest = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const message = result.error.errors.map((err) => err.message).join(', ');
    return res.status(400).json({ success: false, message });
  }

  req.body = result.data;
  return next();
};

module.exports = validateRequest;
