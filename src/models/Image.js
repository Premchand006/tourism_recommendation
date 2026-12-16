const mongoose = require('mongoose');

// Uploaded images (review photos). Stored in MongoDB so they survive
// redeploys on hosts with an ephemeral filesystem.
const ImageSchema = new mongoose.Schema({
  data: { type: Buffer, required: true },
  contentType: { type: String, required: true },
  owner: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Image', ImageSchema);
