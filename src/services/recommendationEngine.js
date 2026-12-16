const Destination = require('../models/Destination');
const Preference = require('../models/Preference');
const User = require('../models/User');
const VisitedPlaces = require('../models/Visited');

/**
 * Hybrid content-based recommendation engine.
 *
 * A user's taste profile is built from two kinds of signal:
 *  - explicit: the preferences the user saved (categories, budget, seasons, activities)
 *  - implicit: attributes of destinations the user favourited, visited or rated >= 4
 *
 * Every destination is scored against that profile on four facets plus its
 * community rating, and the result is normalised to a 0-100 match score.
 * With no signal at all (cold start) destinations are ranked by rating.
 */

const WEIGHTS = {
  category: 3,
  activity: 2,
  budget: 2,
  season: 1.5,
  rating: 1.5,
};
const MAX_SCORE = Object.values(WEIGHTS).reduce((a, b) => a + b, 0);

// Weight an implicit signal relative to an explicit preference (1.0).
const IMPLICIT_WEIGHT = 0.6;
const LIKED_RATING_THRESHOLD = 4;

// Preference budgets use "luxury"; destinations use "high".
const normaliseBudget = (budget) => (budget === 'luxury' ? 'high' : budget);

const asArray = (value) => (Array.isArray(value) ? value : value ? [value] : []);

function addWeights(map, tags, weight) {
  for (const tag of asArray(tags)) {
    if (!tag) continue;
    map[tag] = (map[tag] || 0) + weight;
  }
}

function emptyProfile() {
  return { categories: {}, activities: {}, budgets: {}, seasons: {}, signals: 0 };
}

/**
 * Build a weighted taste profile.
 * @param {object} [preference]  Saved Preference document (or plain object)
 * @param {object[]} [likedDestinations]  Destinations the user favourited/visited/rated highly
 */
function buildProfile(preference, likedDestinations = []) {
  const profile = emptyProfile();

  if (preference) {
    addWeights(profile.categories, preference.categories, 1);
    addWeights(profile.activities, preference.preferredActivities, 1);
    addWeights(profile.seasons, preference.preferredSeasons, 1);
    if (preference.budget) addWeights(profile.budgets, normaliseBudget(preference.budget), 1);
    profile.signals +=
      asArray(preference.categories).length +
      asArray(preference.preferredActivities).length +
      asArray(preference.preferredSeasons).length +
      (preference.budget ? 1 : 0);
  }

  if (likedDestinations.length) {
    const w = IMPLICIT_WEIGHT / likedDestinations.length;
    for (const dest of likedDestinations) {
      addWeights(profile.categories, dest.category, w);
      addWeights(profile.activities, dest.preferredActivities, w);
      addWeights(profile.seasons, dest.bestSeasons, w);
      addWeights(profile.budgets, dest.budget, w);
    }
    profile.signals += likedDestinations.length;
  }

  return profile;
}

const isEmptyProfile = (profile) => !profile || profile.signals === 0;

/** Share of the profile's weight on a facet that the destination's tags cover (0..1). */
function facetOverlap(weights, tags) {
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  if (total === 0) return null; // facet not expressed: neutral
  const matched = [...new Set(asArray(tags))].reduce((sum, t) => sum + (weights[t] || 0), 0);
  return Math.min(matched / total, 1);
}

function topMatches(weights, tags) {
  return asArray(tags)
    .filter((t) => weights[t])
    .sort((a, b) => weights[b] - weights[a]);
}

const pretty = (tag) => String(tag).replace(/_/g, ' ');

/**
 * Score one destination against a profile.
 * Facets the user expressed no interest in count as half-matches so they
 * neither reward nor punish a destination.
 * @returns {{ score: number, matchScore: number, reasons: string[] }}
 */
function scoreDestination(destination, profile) {
  const facets = [
    ['category', facetOverlap(profile.categories, destination.category)],
    ['activity', facetOverlap(profile.activities, destination.preferredActivities)],
    ['budget', facetOverlap(profile.budgets, destination.budget)],
    ['season', facetOverlap(profile.seasons, destination.bestSeasons)],
  ];

  let score = 0;
  for (const [facet, overlap] of facets) {
    score += WEIGHTS[facet] * (overlap === null ? 0.5 : overlap);
  }
  const rating = Number(destination.averageRating) || 0;
  score += WEIGHTS.rating * (rating / 5);

  const reasons = [];
  const cats = topMatches(profile.categories, destination.category);
  if (cats.length) reasons.push(`Matches your interest in ${cats.slice(0, 2).map(pretty).join(' & ')}`);
  const acts = topMatches(profile.activities, destination.preferredActivities);
  if (acts.length) reasons.push(`Great for ${acts.slice(0, 2).map(pretty).join(' & ')}`);
  if (profile.budgets[destination.budget]) reasons.push(`Fits your ${destination.budget} budget`);
  const seasons = topMatches(profile.seasons, destination.bestSeasons);
  if (seasons.length) reasons.push(`Best visited in ${seasons.slice(0, 2).join(' & ')}`);
  if (rating >= 4) reasons.push(`Highly rated (${rating.toFixed(1)}★)`);

  return {
    score,
    matchScore: Math.round((score / MAX_SCORE) * 100),
    reasons,
  };
}

const toPlain = (doc) => (doc && typeof doc.toObject === 'function' ? doc.toObject() : { ...doc });
const idOf = (doc) => String(doc._id);

/**
 * Rank destinations for a profile.
 * @param {object[]} destinations
 * @param {object} profile  from buildProfile
 * @param {{ limit?: number, excludeIds?: Iterable<string> }} [options]
 */
function rankDestinations(destinations, profile, { limit = 10, excludeIds = [] } = {}) {
  const excluded = new Set([...excludeIds].map(String));
  const coldStart = isEmptyProfile(profile);

  return destinations
    .filter((d) => !excluded.has(idOf(d)))
    .map((d) => {
      if (coldStart) {
        const rating = Number(d.averageRating) || 0;
        return {
          ...toPlain(d),
          score: rating,
          matchScore: Math.round((rating / 5) * 100),
          reasons: rating >= 4 ? [`Highly rated (${rating.toFixed(1)}★)`] : ['Popular with travellers'],
          _ratingCount: asArray(d.ratings).length,
        };
      }
      return { ...toPlain(d), ...scoreDestination(d, profile) };
    })
    .sort((a, b) => b.score - a.score || (b._ratingCount || 0) - (a._ratingCount || 0) || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map(({ _ratingCount, ...rest }) => rest);
}

const jaccard = (a, b) => {
  const A = new Set(asArray(a));
  const B = new Set(asArray(b));
  if (!A.size && !B.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
};

/** Similarity between two destinations (0..100). */
function similarityScore(a, b) {
  const score =
    3 * jaccard(a.category, b.category) +
    2 * jaccard(a.preferredActivities, b.preferredActivities) +
    1.5 * jaccard(a.bestSeasons, b.bestSeasons) +
    (a.budget && a.budget === b.budget ? 2 : 0) +
    (a.isIndian === b.isIndian ? 0.5 : 0);
  return Math.round((score / 9) * 100);
}

function findSimilar(reference, candidates, limit = 5) {
  return candidates
    .filter((d) => idOf(d) !== idOf(reference))
    .map((d) => ({ ...toPlain(d), similarityScore: similarityScore(reference, d) }))
    .sort((a, b) => b.similarityScore - a.similarityScore || (b.averageRating || 0) - (a.averageRating || 0))
    .slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Data access                                                         */
/* ------------------------------------------------------------------ */

/**
 * Load everything known about a user and produce ranked recommendations.
 * @param {string} username
 * @param {{ limit?: number }} [options]
 */
async function generateRecommendations(username, { limit = 10 } = {}) {
  const [preference, user, visitedRecord, destinations] = await Promise.all([
    Preference.findOne({ user: username }).lean(),
    User.findOne({ username }).select('favorites').lean(),
    VisitedPlaces.findOne({ username }).lean(),
    Destination.find({}).lean(),
  ]);

  const favoriteIds = new Set(asArray(user && user.favorites).map(String));
  const visitedNames = new Set(asArray(visitedRecord && visitedRecord.visited));

  const visitedIds = [];
  const liked = [];
  for (const dest of destinations) {
    const userRating = asArray(dest.ratings).find((r) => r && r.user === username);
    const isFavorite = favoriteIds.has(idOf(dest));
    const isVisited = visitedNames.has(dest.name);
    if (isVisited) visitedIds.push(idOf(dest));
    if (userRating && userRating.score < LIKED_RATING_THRESHOLD && !isFavorite) continue; // disliked
    if (isFavorite || isVisited || (userRating && userRating.score >= LIKED_RATING_THRESHOLD)) {
      liked.push(dest);
    }
  }

  const profile = buildProfile(preference, liked);
  let recommendations = rankDestinations(destinations, profile, { limit, excludeIds: visitedIds });
  // If the user has visited everything, still show something useful.
  if (!recommendations.length) recommendations = rankDestinations(destinations, profile, { limit });

  return {
    success: true,
    coldStart: isEmptyProfile(profile),
    preference,
    signals: { favorites: favoriteIds.size, visited: visitedNames.size, liked: liked.length },
    recommendations,
  };
}

/* ------------------------------------------------------------------ */
/* Express handlers                                                    */
/* ------------------------------------------------------------------ */

async function getPersonalizedRecommendations(req, res) {
  try {
    const username = req.user && req.user.username;
    if (!username) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
    const { preference, ...result } = await generateRecommendations(username, { limit });
    return res.status(200).json(result);
  } catch (error) {
    console.error('Recommendation engine error:', error);
    return res.status(500).json({ success: false, message: 'Error generating recommendations' });
  }
}

async function getSimilarDestinations(req, res) {
  try {
    const { destinationId } = req.params;
    const reference = await Destination.findById(destinationId).lean();
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    const others = await Destination.find({ _id: { $ne: reference._id } }).lean();
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 5, 1), 20);
    return res.status(200).json({ success: true, similarDestinations: findSimilar(reference, others, limit) });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid destination id' });
    }
    console.error('Similar destinations error:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}

module.exports = {
  WEIGHTS,
  buildProfile,
  scoreDestination,
  rankDestinations,
  similarityScore,
  findSimilar,
  generateRecommendations,
  getPersonalizedRecommendations,
  getSimilarDestinations,
};
