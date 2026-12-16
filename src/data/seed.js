// Destination seeding.
//   npm run seed           -> replace the destination catalogue with data/destinations.js
//   require('./data/seed') -> { seedDestinations, seedDestinationsIfEmpty } for the server
const mongoose = require('mongoose');
const Destination = require('../models/Destination');
const destinations = require('./destinations');

const seedDestinations = async () => {
  await Destination.deleteMany({});
  await Destination.insertMany(destinations);
  return destinations.length;
};

// Used on server start so a fresh database (e.g. a new Atlas cluster) is usable immediately.
const seedDestinationsIfEmpty = async () => {
  const count = await Destination.estimatedDocumentCount();
  if (count > 0) return 0;
  await Destination.insertMany(destinations);
  return destinations.length;
};

module.exports = { seedDestinations, seedDestinationsIfEmpty };

if (require.main === module) {
  require('dotenv').config();
  const connectDB = require('../config/db');
  (async () => {
    try {
      await connectDB();
      const n = await seedDestinations();
      console.log(`Seeded ${n} destinations.`);
    } catch (error) {
      console.error(`Error seeding database: ${error.message}`);
      process.exitCode = 1;
    } finally {
      await mongoose.disconnect();
    }
  })();
}
