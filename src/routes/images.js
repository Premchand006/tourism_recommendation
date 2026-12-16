const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Image = require('../models/Image');

router.get('/images/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).end();
    const image = await Image.findById(req.params.id).lean();
    if (!image) return res.status(404).end();
    res.set('Content-Type', image.contentType);
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    res.set('X-Content-Type-Options', 'nosniff');
    res.send(image.data.buffer ? Buffer.from(image.data.buffer) : image.data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
