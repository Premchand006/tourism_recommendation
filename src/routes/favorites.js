const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Destination = require('../models/Destination');
const { ensureAuthenticated } = require('../middleware/auth');
const mongoose = require('mongoose');

router.get('/favorites', ensureAuthenticated, async (req, res) => {
  const { dest_id, dest_name } = req.query;

  // Without a destination this is the nav link to the favourites list.
  if (!dest_id) return res.redirect('/favorite');
  if (!mongoose.isValidObjectId(dest_id)) return res.redirect('/dashboard?error=Destination not found');

  try {
    // Cast dest_id to ObjectId explicitly
    const destinationId = new mongoose.Types.ObjectId(dest_id);
    const destination = await Destination.findById(destinationId);
    if (!destination) {
      return res.redirect('/dashboard?error=Destination not found');
    }

    const username = req.user.username;
    const user = await User.findOne({ username });
    if (!user) {
      return res.redirect('/dashboard?error=User not found');
    }

    if (!user.favorites.includes(destinationId.toString())) {
      user.favorites.push(destinationId);
      await user.save();
    }

    res.redirect(`/dashboard?message=${encodeURIComponent(`${dest_name} added to favorites`)}`);
  } catch (error) {
    console.error('Error in favorites route:', error.stack);
    res.redirect('/dashboard?error=Server error');
  }
});

// POST /api/favorites { destinationId } - add to favourites
router.post('/api/favorites', ensureAuthenticated, async (req, res) => {
  try {
    const { destinationId } = req.body;
    if (!destinationId || !mongoose.isValidObjectId(destinationId)) {
      return res.status(400).json({ success: false, error: 'Destination ID is required' });
    }
    if (!(await Destination.exists({ _id: destinationId }))) {
      return res.status(404).json({ success: false, error: 'Destination not found' });
    }
    await User.updateOne({ _id: req.user.id }, { $addToSet: { favorites: destinationId } });
    res.json({ success: true, message: 'Destination added to favorites' });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// DELETE /api/favorites { destinationId }
router.delete('/api/favorites', ensureAuthenticated, async (req, res) => {
  const { destinationId } = req.body;

  if (!destinationId || !mongoose.isValidObjectId(destinationId)) {
    return res.status(400).json({ success: false, error: 'Destination ID is required' });
  }

  try {
    const destination = await Destination.findById(destinationId);
    if (!destination) {
      return res.status(404).json({ success: false, error: 'Destination not found' });
    }

    const username = req.user.username;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const index = user.favorites.findIndex((id) => id.toString() === String(destinationId));
    if (index === -1) {
      return res.status(400).json({ success: false, error: 'Destination not in favorites' });
    }

    user.favorites.splice(index, 1);
    await user.save();

    res.json({ success: true, message: 'Destination removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

module.exports = router;