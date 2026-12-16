const nodemailer = require("nodemailer");

// Email is optional: without EMAIL / EMAIL_PASSWORD the app still runs, and
// features that need email (password reset) tell the user it is unavailable.
const isEmailConfigured = () => Boolean(process.env.EMAIL && process.env.EMAIL_PASSWORD);

let transporter = null;
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASSWORD },
    });
  }
  return transporter;
};

// Resolves to true when the mail was handed to the SMTP server.
const sendMail = async (options) => {
  if (!isEmailConfigured()) return false;
  await getTransporter().sendMail({ from: process.env.EMAIL, ...options });
  return true;
};

// Fire-and-forget variant for notifications that must not block a request.
const sendMailInBackground = (options) => {
  sendMail(options).catch((err) => console.error("Email sending error:", err.message));
};

// For tests: drop the cached transporter.
const resetTransporter = () => {
  transporter = null;
};

module.exports = { isEmailConfigured, sendMail, sendMailInBackground, resetTransporter };
