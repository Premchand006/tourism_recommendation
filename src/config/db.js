const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/tourism-recommendation';

const mongoUri = () => process.env.MONGO_URI || DEFAULT_URI;

// Connects mongoose and resolves once the connection is open. Throws on failure;
// the caller decides whether that is fatal.
const connectDB = async () => {
  const conn = await mongoose.connect(mongoUri(), { serverSelectionTimeoutMS: 15000 });
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
};

module.exports = connectDB;
module.exports.mongoUri = mongoUri;
