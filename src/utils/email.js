const { logger } = require('./logger');

const createTransporter = () => {
  try {
    const nodemailer = require('nodemailer');
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  } catch { return null; }
};

const sendEmail = async ({ to, subject, html }) => {
  if (process.env.NODE_ENV === 'test') {
    logger.debug(`[email] Skipped in test: ${subject}`);
    return { messageId: 'test-id' };
  }
  const transporter = createTransporter();
  if (!transporter) throw new Error('Email not configured');
  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM || 'noreply@dev-workspace.app',
    to, subject, html,
  });
  logger.info(`[email] Sent: ${info.messageId}`);
  return info;
};

const templates = {
  welcome: (name) => ({
    subject: 'Welcome to dev-workspace!',
    html: `<h1>Hi ${name}!</h1><p>Your account is ready.</p>`,
  }),
  resetPassword: (token) => ({
    subject: 'Password Reset',
    html: `<p>Reset link: <a href="${process.env.APP_URL}/reset?token=${token}">click here</a></p>`,
  }),
};

module.exports = { sendEmail, templates };
