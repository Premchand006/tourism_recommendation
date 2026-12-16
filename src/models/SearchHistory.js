const mongoose = require('mongoose');

const SearchHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  searchQuery: { type: String, default: '' },
  filtersUsed: { type: Object, default: {} },
  resultsCount: { type: Number, default: 0 },
  searchDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model('SearchHistory', SearchHistorySchema);
