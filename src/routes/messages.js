// routes/messages.js
const express = require('express');
const router = express.Router();
const Message = require('../models/message'); // Adjust if model file is messages.js
const { ensureAuthenticated } = require('../middleware/auth');

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const currentUser = req.user.username;

    const sentMessages = await Message.find({ senderName: currentUser })
      .populate({
        path: 'destinationId',
        model: 'Destination'
      })
      .lean();

    const receivedMessages = await Message.find({ receiverName: currentUser })
      .populate({
        path: 'destinationId',
        model: 'Destination'
      })
      .lean();

    // Filter out messages with null/undefined destinationId
    const validSentMessages = sentMessages.filter(msg => msg.destinationId !== null && msg.destinationId !== undefined);
    const validReceivedMessages = receivedMessages.filter(msg => msg.destinationId !== null && msg.destinationId !== undefined);

    res.render('messages', {
      title: 'Messages',
      currentUser,
      sentMessages: validSentMessages,
      receivedMessages: validReceivedMessages,
      error: null // Explicitly set error to null when no error occurs
    });
  } catch (error) {
    console.error("Step 14: Error caught -", error.stack);
    res.render('messages', {
      title: 'Messages - Error',
      currentUser: req.user ? req.user.username : 'Unknown',
      sentMessages: [],
      receivedMessages: [],
      error: null // Set error message on failure
    });
  }
});

module.exports = router;