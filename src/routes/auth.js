const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');
const Destination = require('../models/Destination');
const { ensureAuthenticated, safeNextUrl } = require('../middleware/auth');
const mailer = require('../config/mailer');

const OTP_TTL_MS = 10 * 60 * 1000;
const USERNAME_RE = /^[A-Za-z0-9_.-]{3,30}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 6;

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Store the user in a fresh session (prevents session fixation).
const logIn = (req, user) =>
  new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.user = { id: user._id.toString(), username: user.username, email: user.email };
      req.session.save((saveErr) => (saveErr ? reject(saveErr) : resolve()));
    });
  });

// ── Login / register pages ────────────────────────────────────────────────
router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  res.render('login', { title: 'Log in', next: safeNextUrl(req.query.next, '') });
});

router.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  res.render('register', { title: 'Create account' });
});

// ── Register ──────────────────────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const username = (req.body.username || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (!USERNAME_RE.test(username)) {
      return res.status(400).json({
        success: false,
        error: 'Username must be 3-30 characters: letters, numbers, dot, dash or underscore.',
      });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }
    if (password.length < MIN_PASSWORD) {
      return res.status(400).json({ success: false, error: `Password must be at least ${MIN_PASSWORD} characters.` });
    }

    const existing = await User.findOne({
      $or: [{ email }, { username: new RegExp(`^${escapeRegex(username)}$`, 'i') }],
    });
    if (existing) {
      const field = existing.email === email ? 'An account with this email' : 'This username';
      return res.status(409).json({ success: false, error: `${field} already exists.` });
    }

    const newUser = await User.create({ username, email, password: await bcrypt.hash(password, 10) });
    await logIn(req, newUser);

    res.status(201).json({ success: true, message: 'Account created!', redirect: '/recommendations' });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ success: false, error: 'Server error. Please try again.' });
  }
});

// ── Login (username or email) ─────────────────────────────────────────────
router.post('/login', async (req, res) => {
  const identifier = (req.body.username || req.body.email || '').trim();
  const password = req.body.password || '';

  try {
    if (!identifier || !password) {
      return res.status(400).json({ success: false, error: 'Enter your username (or email) and password.' });
    }
    const user = await User.findOne(
      identifier.includes('@') ? { email: identifier.toLowerCase() } : { username: identifier }
    );

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, error: 'Invalid username or password.' });
    }

    await logIn(req, user);
    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      redirect: safeNextUrl(req.body.next),
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, error: 'Server error. Please try again.' });
  }
});

// There is no separate profile page; the dashboard serves that role.
router.get('/profile', ensureAuthenticated, (req, res) => res.redirect('/dashboard'));

// ── Password reset with an emailed OTP ────────────────────────────────────
const renderForgot = (res, { error = null, message = null, status = 200 } = {}) =>
  res.status(status).render('forgot-password', { title: 'Forgot Password', error, message });

router.get('/forgot-password', (req, res) => renderForgot(res));

router.get('/verify-otp', (req, res) => {
  if (!req.session.email) return res.redirect('/forgot-password');
  res.render('verify-otp', { title: 'Verify OTP', email: req.session.email, error: null, message: null });
});

router.get('/reset-password', (req, res) => {
  if (!req.session.email || !req.session.isOtpVerified) return res.redirect('/forgot-password');
  res.render('reset-password', { title: 'Reset Password', email: req.session.email, error: null });
});

const issueOtp = async (user) => {
  const otp = crypto.randomInt(100000, 1000000).toString();
  user.otp = await bcrypt.hash(otp, 8);
  user.otpExpires = Date.now() + OTP_TTL_MS;
  await user.save();
  await mailer.sendMail({
    to: user.email,
    subject: 'Your Wanderlust password reset code',
    text: `Your one-time code is ${otp}. It expires in 10 minutes. If you did not ask for this, ignore this email.`,
  });
};

router.post('/forgot-password', async (req, res) => {
  try {
    if (!mailer.isEmailConfigured()) {
      return renderForgot(res, {
        status: 503,
        error: 'Password reset by email is not available on this server yet. Please contact support.',
      });
    }
    const email = (req.body.email || '').trim().toLowerCase();
    const user = await User.findOne({ email });
    if (!user) {
      return renderForgot(res, { status: 404, error: 'No account uses that email address.' });
    }

    await issueOtp(user);
    req.session.email = email;
    req.session.isOtpVerified = false;
    req.session.save(() => res.redirect('/verify-otp'));
  } catch (err) {
    console.error('Error sending OTP:', err);
    renderForgot(res, { status: 500, error: 'Could not send the code. Please try again.' });
  }
});

router.get('/resend-otp', async (req, res) => {
  if (!req.session.email) return res.redirect('/forgot-password');
  try {
    const user = await User.findOne({ email: req.session.email });
    if (!user) return res.redirect('/forgot-password');
    await issueOtp(user);
    res.render('verify-otp', {
      title: 'Verify OTP',
      email: req.session.email,
      error: null,
      message: 'A new code has been sent.',
    });
  } catch (err) {
    console.error('Error resending OTP:', err);
    res.render('verify-otp', {
      title: 'Verify OTP',
      email: req.session.email,
      error: 'Could not resend the code. Please try again.',
      message: null,
    });
  }
});

router.post('/verify-otp', async (req, res) => {
  const renderError = (error) =>
    res.status(400).render('verify-otp', { title: 'Verify OTP', email: req.session.email, error, message: null });
  try {
    if (!req.session.email) return res.redirect('/forgot-password');
    const otp = String(req.body.otp || '').trim();
    const user = await User.findOne({ email: req.session.email });

    const valid =
      user && user.otp && user.otpExpires && Date.now() <= user.otpExpires.getTime() && (await bcrypt.compare(otp, user.otp));
    if (!valid) return renderError('Invalid or expired code. Request a new one.');

    req.session.isOtpVerified = true;
    req.session.save(() => res.redirect('/reset-password'));
  } catch (err) {
    console.error('Error verifying OTP:', err);
    renderError('Server error. Please try again.');
  }
});

router.post('/reset-password', async (req, res) => {
  try {
    if (!req.session.isOtpVerified || !req.session.email) return res.redirect('/forgot-password');

    const password = req.body.password || '';
    const renderError = (error, status = 400) =>
      res.status(status).render('reset-password', { title: 'Reset Password', email: req.session.email, error });

    if (password.length < MIN_PASSWORD) return renderError(`Password must be at least ${MIN_PASSWORD} characters.`);
    if (req.body.confirmPassword !== undefined && req.body.confirmPassword !== password) {
      return renderError('Passwords do not match.');
    }

    const user = await User.findOne({ email: req.session.email });
    if (!user) return renderError('User not found.', 404);

    user.password = await bcrypt.hash(password, 10);
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    req.session.destroy(() => res.redirect('/login?reset=1'));
  } catch (err) {
    console.error('Error resetting password:', err);
    res.status(500).render('reset-password', {
      title: 'Reset Password',
      email: req.session.email,
      error: 'Server error. Please try again.',
    });
  }
});

// ── Dashboard ─────────────────────────────────────────────────────────────
router.get('/dashboard', ensureAuthenticated, async (req, res) => {
  try {
    const [destinations, me] = await Promise.all([
      Destination.find().select('-ratings').lean(),
      User.findById(req.session.user.id).select('favorites').lean(),
    ]);
    const favoriteIds = new Set(((me && me.favorites) || []).map(String));
    const filteredDestinations = destinations.map((d) => ({ ...d, isFavorited: favoriteIds.has(String(d._id)) }));
    res.render('dashboard', {
      title: 'Dashboard',
      user: req.session.user,
      filteredDestinations,
      featuredDestinations: filteredDestinations,
    });
  } catch (err) {
    console.error('Error loading dashboard:', err);
    res.status(500).send('Server error');
  }
});

// ── Logout ────────────────────────────────────────────────────────────────
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error logging out:', err);
      return res.status(500).send('Failed to log out');
    }
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;
