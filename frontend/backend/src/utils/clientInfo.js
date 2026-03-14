const getClientInfo = (req) => {
  const ip = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.ip || '';
  const userAgent = req.headers['user-agent'] || '';
  return { ip, userAgent };
};

module.exports = { getClientInfo };
