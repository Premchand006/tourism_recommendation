// Per-account search history, recorded by POST /api/destinations/filter.
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const SearchHistory = require('../models/SearchHistory');
const { ensureAuthenticated } = require('../middleware/auth');

const FILTER_KEYS = ['category', 'budget', 'season', 'activity'];
const MAX_ENTRIES = 50;
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
// Searches typed within this window that extend the previous query update it
// instead of adding a new entry (the dashboard searches as you type).
const MERGE_WINDOW_MS = 60 * 1000;

const cleanFilters = (body = {}) => {
  const filters = {};
  for (const key of FILTER_KEYS) {
    const v = body[key];
    if (typeof v === 'string' && v && v !== 'any') filters[key] = v;
  }
  return filters;
};

const sameFilters = (a = {}, b = {}) => FILTER_KEYS.every((k) => (a[k] || '') === (b[k] || ''));

// Records a search for a logged-in user. Never throws: history is best effort.
const recordSearch = async (userId, body, resultsCount) => {
  try {
    if (!userId || !mongoose.isValidObjectId(userId)) return;
    const searchQuery = typeof body.searchQuery === 'string' ? body.searchQuery.trim().slice(0, 100) : '';
    const filtersUsed = cleanFilters(body);
    if (!searchQuery && !Object.keys(filtersUsed).length) return;

    const last = await SearchHistory.findOne({ user: userId }).sort({ searchDate: -1 });
    const recent = last && Date.now() - last.searchDate.getTime() < MERGE_WINDOW_MS;
    const sameSearch = last && last.searchQuery === searchQuery && sameFilters(last.filtersUsed, filtersUsed);
    const refinement =
      recent &&
      sameFilters(last.filtersUsed, filtersUsed) &&
      (searchQuery.startsWith(last.searchQuery) || last.searchQuery.startsWith(searchQuery));

    if (sameSearch || refinement) {
      last.searchQuery = searchQuery;
      last.resultsCount = resultsCount;
      last.searchDate = new Date();
      await last.save();
      return;
    }

    await SearchHistory.create({ user: userId, searchQuery, filtersUsed, resultsCount });
    const stale = await SearchHistory.find({ user: userId }).sort({ searchDate: -1 }).skip(MAX_ENTRIES).select('_id');
    if (stale.length) await SearchHistory.deleteMany({ _id: { $in: stale.map((s) => s._id) } });
  } catch (err) {
    console.error('Could not record search history:', err.message);
  }
};

const label = (value) => value.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// Groups used by the filter buttons on the search history page.
const categoryOf = (filters = {}) => {
  if (filters.activity === 'food_tasting') return 'Food';
  if (filters.activity) return 'Activities';
  return 'Places';
};

const searchUrl = (entry) => {
  const params = new URLSearchParams();
  if (entry.searchQuery) params.set('q', entry.searchQuery);
  for (const key of FILTER_KEYS) if (entry.filtersUsed && entry.filtersUsed[key]) params.set(key, entry.filtersUsed[key]);
  const qs = params.toString();
  return `/dashboard${qs ? `?${qs}` : ''}`;
};

router.get('/search-history', ensureAuthenticated, async (req, res, next) => {
  try {
    const entries = await SearchHistory.find({ user: req.user.id }).sort({ searchDate: -1 }).lean();
    const searchHistory = entries.map((e) => ({
      id: e._id.toString(),
      query: e.searchQuery || 'Filtered search',
      timestamp: new Date(e.searchDate).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      category: categoryOf(e.filtersUsed),
      resultsCount: e.resultsCount || 0,
      filters: Object.entries(e.filtersUsed || {}).map(([k, v]) => `${label(k)}: ${label(String(v))}`),
      url: searchUrl(e),
    }));
    res.render('search-history', { title: 'Search history', searchHistory, currentUser: req.user.username });
  } catch (err) {
    next(err);
  }
});

router.post('/api/remove-search', ensureAuthenticated, wrap(async (req, res) => {
  const { searchId } = req.body;
  if (!mongoose.isValidObjectId(searchId)) return res.status(400).json({ success: false, error: 'Invalid search id' });
  const result = await SearchHistory.deleteOne({ _id: searchId, user: req.user.id });
  if (!result.deletedCount) return res.status(404).json({ success: false, error: 'Search not found' });
  res.json({ success: true });
}));

router.post('/api/clear-all-searches', ensureAuthenticated, wrap(async (req, res) => {
  await SearchHistory.deleteMany({ user: req.user.id });
  res.json({ success: true });
}));

router.post('/api/generate-share-link', ensureAuthenticated, wrap(async (req, res) => {
  const { searchId } = req.body;
  if (!mongoose.isValidObjectId(searchId)) return res.status(400).json({ success: false, error: 'Invalid search id' });
  const entry = await SearchHistory.findOne({ _id: searchId, user: req.user.id }).lean();
  if (!entry) return res.status(404).json({ success: false, error: 'Search not found' });
  res.json({ success: true, shareLink: `${req.protocol}://${req.get('host')}${searchUrl(entry)}` });
}));

module.exports = router;
module.exports.recordSearch = recordSearch;
