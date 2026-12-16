const express = require('express');
const router = express.Router();
const Preference = require('../models/Preference');
const { ensureAuthenticated } = require('../middleware/auth');
const engine = require('../services/recommendationEngine');

const enumValues = (model, path) => {
  const schemaPath = model.schema.path(path);
  const inner = schemaPath && (schemaPath.embeddedSchemaType || schemaPath.caster || schemaPath);
  return (inner && inner.enumValues) || [];
};

// Options offered on the preferences form, taken from the Preference schema.
const preferenceOptions = () => ({
  categories: enumValues(Preference, 'categories'),
  budgets: ['low', 'moderate', 'high'],
  seasons: enumValues(Preference, 'preferredSeasons'),
  activities: enumValues(Preference, 'preferredActivities'),
});

const toList = (value) => (Array.isArray(value) ? value : value ? [value] : []);
const pick = (value, allowed) => toList(value).filter((v) => allowed.includes(v));

// GET /recommendations — personalised recommendations page
router.get('/recommendations', ensureAuthenticated, async (req, res) => {
  try {
    const result = await engine.generateRecommendations(req.user.username, { limit: 12 });
    res.render('recommendations', {
      title: 'Your Recommendations',
      user: req.user,
      ...result,
      options: preferenceOptions(),
      saved: req.query.saved === '1',
      error: null,
    });
  } catch (error) {
    console.error('Error rendering recommendations:', error);
    res.status(500).render('recommendations', {
      title: 'Your Recommendations',
      user: req.user,
      recommendations: [],
      preference: null,
      coldStart: true,
      signals: { favorites: 0, visited: 0, liked: 0 },
      options: preferenceOptions(),
      saved: false,
      error: 'Could not load recommendations. Please try again.',
    });
  }
});

// POST /recommendations/preferences — save the user's travel preferences
router.post('/recommendations/preferences', ensureAuthenticated, async (req, res) => {
  try {
    const opts = preferenceOptions();
    const update = {
      categories: pick(req.body.categories, opts.categories),
      preferredSeasons: pick(req.body.preferredSeasons, opts.seasons),
      preferredActivities: pick(req.body.preferredActivities, opts.activities),
      lastUpdated: new Date(),
    };
    const budget = opts.budgets.includes(req.body.budget) ? req.body.budget : undefined;
    const ops = budget ? { $set: { ...update, budget } } : { $set: update, $unset: { budget: 1 } };

    const preference = await Preference.findOneAndUpdate({ user: req.user.username }, ops, {
      returnDocument: "after",
      upsert: true,
      runValidators: true,
    }).lean();

    if (req.accepts(['html', 'json']) === 'json') {
      return res.json({ success: true, preference });
    }
    res.redirect('/recommendations?saved=1');
  } catch (error) {
    console.error('Error saving preferences:', error);
    if (req.accepts(['html', 'json']) === 'json') {
      return res.status(400).json({ success: false, message: 'Could not save preferences' });
    }
    res.redirect('/recommendations');
  }
});

// JSON API
router.get('/api/recommendations', ensureAuthenticated, engine.getPersonalizedRecommendations);
router.get('/api/recommendations/similar/:destinationId', engine.getSimilarDestinations);

module.exports = router;
module.exports.preferenceOptions = preferenceOptions;
