// Session-based authentication. Login stores { id, username, email } in
// req.session.user; these guards expose it as req.user for the routes.

const wantsJson = (req) =>
  req.xhr ||
  req.is('application/json') ||
  (req.get('accept') || '').includes('application/json') ||
  req.originalUrl.startsWith('/api/');

const ensureAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) {
    req.user = req.session.user;
    return next();
  }
  if (wantsJson(req)) {
    return res.status(401).json({ success: false, error: 'Please log in first.' });
  }
  const nextUrl = req.method === 'GET' ? `?next=${encodeURIComponent(req.originalUrl)}` : '';
  res.redirect(`/login${nextUrl}`);
};

// Usernames listed in ADMIN_USERS (comma separated) may change the destination catalogue.
const adminUsernames = () =>
  (process.env.ADMIN_USERS || '')
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean);

const isAdmin = (user) => Boolean(user && adminUsernames().includes(user.username));

const ensureAdmin = (req, res, next) => {
  const user = req.session && req.session.user;
  if (!user) return res.status(401).json({ success: false, error: 'Please log in first.' });
  if (!isAdmin(user)) return res.status(403).json({ success: false, error: 'Admin access required.' });
  req.user = user;
  next();
};

// Only allow redirects to local paths, never to another site.
const safeNextUrl = (value, fallback = '/dashboard') =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : fallback;

module.exports = { ensureAuthenticated, ensureAdmin, isAdmin, wantsJson, safeNextUrl };
