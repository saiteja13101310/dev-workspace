module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 12,
  port: parseInt(process.env.PORT) || 3000,
  env: process.env.NODE_ENV || 'development',
};
