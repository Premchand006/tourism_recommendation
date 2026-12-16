const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Message = require('../models/message');
const User = require('../models/User');
const Destination = require('../models/Destination');
const { ensureAuthenticated } = require('../middleware/auth');

// POST /share-destination { destinationId, receiverName }
// The sender is always the logged-in user.
router.post('/share-destination', ensureAuthenticated, async (req, res) => {
  try {
    const { destinationId, receiverName } = req.body;
    const senderName = req.user.username;

    if (!destinationId || !receiverName) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    if (receiverName === senderName) {
      return res.status(400).json({ error: "You can't share a destination with yourself" });
    }
    if (!mongoose.isValidObjectId(destinationId) || !(await Destination.exists({ _id: destinationId }))) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    if (!(await User.exists({ username: String(receiverName) }))) {
      return res.status(404).json({ error: 'That traveller does not exist' });
    }

    await Message.create({ senderName, receiverName: String(receiverName), destinationId: String(destinationId) });
    res.json({ success: true });
  } catch (error) {
    console.error('Error in share-destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
