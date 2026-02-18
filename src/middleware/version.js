const API_VERSION = '1.0.0';

const versionHeader = (req, res, next) => {
  res.setHeader('X-API-Version', API_VERSION);
  next();
};

module.exports = { versionHeader, API_VERSION };
