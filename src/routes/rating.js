const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Destination = require('../models/Destination');
const Image = require('../models/Image');
const { ensureAuthenticated } = require('../middleware/auth');
const upload = require('../config/upload');

// Run multer and turn its errors (bad type, too large) into a 400 JSON reply.
const reviewUpload = (req, res, next) =>
  upload.single('reviewImage')(req, res, (err) => {
    if (!err) return next();
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Image must be 5 MB or smaller.' : err.message || 'Upload failed';
    res.status(400).json({ message });
  });

router.post('/submit-review', ensureAuthenticated, reviewUpload, async (req, res) => {
  const { place, rating } = req.body;
  const review = typeof req.body.review === 'string' ? req.body.review.trim().slice(0, 2000) : '';
  const username = req.user && req.user.username;
  const score = Number(rating);

  try {
    if (!place || !mongoose.isValidObjectId(place)) {
      return res.status(400).json({ message: 'Place ID is required' });
    }
    if (!Number.isInteger(score) || score < 1 || score > 5) {
      return res.status(400).json({ message: 'Rating must be an integer between 1 and 5' });
    }
    if (!username) {
      return res.status(401).json({ message: 'Username not found; authentication issue' });
    }

    const destination = await Destination.findById(place);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    let reviewImage;
    if (req.file) {
      const image = await Image.create({ data: req.file.buffer, contentType: req.file.mimetype, owner: username });
      reviewImage = `/images/${image._id}`;
    }

    destination.ratings = (destination.ratings || []).filter((r) => r && r.user);
    const existing = destination.ratings.find((r) => String(r.user) === username);

    if (existing) {
      existing.score = score;
      if (review) existing.review = review;
      if (reviewImage) existing.reviewImage = reviewImage;
      existing.date = Date.now();
    } else {
      destination.ratings.push({ user: username, score, review, reviewImage, date: Date.now() });
    }
    destination.markModified('ratings');
    await destination.save();
    res.status(200).json({ message: 'Review submitted successfully', averageRating: destination.averageRating });
  } catch (error) {
    console.error('Error submitting review:', error.stack);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

module.exports = router;
