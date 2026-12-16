require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const { seedDestinationsIfEmpty } = require("./data/seed");
const Destination = require("./models/Destination");

if (process.env.NODE_ENV === "production" && !process.env.SESSION_SECRET) {
  console.error("SESSION_SECRET must be set in production.");
  process.exit(1);
}

const app = require("./app");

const start = async () => {
  try {
    await connectDB();
  } catch (err) {
    console.error(`Could not connect to MongoDB: ${err.message}`);
    process.exit(1);
  }

  // A brand-new database gets the sample catalogue so the site is usable immediately.
  const seeded = await seedDestinationsIfEmpty();
  if (seeded) console.log(`Empty database: seeded ${seeded} destinations.`);
  await Destination.syncIndexes();

  const port = process.env.PORT || 3000;
  const server = app.listen(port, () => console.log(`Server running at http://localhost:${port}`));

  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down`);
    server.close(() => mongoose.disconnect().finally(() => process.exit(0)));
    setTimeout(() => process.exit(0), 10000).unref();
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
};

start();
