const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const Destination = require("../src/models/Destination");

// Empty every collection between tests.
const resetDb = async () => {
  const collections = await mongoose.connection.db.collections();
  await Promise.all(collections.map((c) => c.deleteMany({})));
};

// Registers a user through the real endpoint and returns a logged-in agent.
const signUp = async (username = "alice", password = "secret123") => {
  const agent = request.agent(app);
  await agent.post("/register").send({ username, email: `${username}@example.com`, password }).expect(201);
  return agent;
};

const destinationData = (overrides = {}) => ({
  name: "Goa",
  description: "Beaches and seafood",
  location: { country: "India", city: "Panaji", coordinates: { type: "Point", coordinates: [73.83, 15.49] } },
  isIndian: true,
  image: "https://example.com/goa.jpg",
  category: ["beach"],
  preferredActivities: ["beach_relaxation"],
  budget: "low",
  amount: 300,
  bestSeasons: ["winter"],
  ...overrides,
});

const createDestination = (overrides) => Destination.create(destinationData(overrides));

const futureDate = (days = 30) => new Date(Date.now() + days * 864e5).toISOString().split("T")[0];

module.exports = { app, request, resetDb, signUp, destinationData, createDestination, futureDate };
