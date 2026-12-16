// Recommendation engine: unit tests for scoring + integration tests for the routes
let expect;
before(async () => {
  ({ expect } = await import("chai"));
});

const request = require("supertest");
const express = require("express");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const sinon = require("sinon");
const path = require("path");

const engine = require("../src/services/recommendationEngine");
const Destination = require("../src/models/Destination");
const Preference = require("../src/models/Preference");
const User = require("../src/models/User");
const VisitedPlaces = require("../src/models/Visited");

const makeDest = (overrides = {}) => ({
  name: "Place",
  description: "A place",
  location: { country: "India", city: "City", coordinates: { type: "Point", coordinates: [77, 28] } },
  isIndian: true,
  image: "img.jpg",
  category: ["city"],
  preferredActivities: ["sightseeing"],
  budget: "moderate",
  amount: 500,
  bestSeasons: ["winter"],
  averageRating: 0,
  ...overrides,
});

describe("Recommendation engine (unit)", () => {
  const beach = makeDest({ _id: "b", name: "Goa", category: ["beach"], preferredActivities: ["beach_relaxation", "boating"], budget: "low", bestSeasons: ["winter"] });
  const mountain = makeDest({ _id: "m", name: "Manali", category: ["mountain", "adventure"], preferredActivities: ["hiking", "skiing"], budget: "moderate", bestSeasons: ["summer"] });
  const city = makeDest({ _id: "c", name: "Paris", category: ["city", "cultural"], preferredActivities: ["sightseeing", "food_tasting"], budget: "high", bestSeasons: ["spring"], isIndian: false });
  const all = [beach, mountain, city];

  it("builds an empty profile with no signals", () => {
    const profile = engine.buildProfile(null, []);
    expect(profile.signals).to.equal(0);
  });

  it("ranks the destination matching explicit preferences first", () => {
    const profile = engine.buildProfile({ categories: ["mountain"], preferredActivities: ["hiking"], budget: "moderate", preferredSeasons: ["summer"] });
    const ranked = engine.rankDestinations(all, profile);
    expect(ranked[0].name).to.equal("Manali");
    expect(ranked[0].matchScore).to.be.greaterThan(ranked[1].matchScore);
    expect(ranked[0].reasons.join(" ")).to.include("mountain");
  });

  it("maps the legacy 'luxury' budget to 'high'", () => {
    const profile = engine.buildProfile({ budget: "luxury" });
    expect(engine.rankDestinations(all, profile)[0].name).to.equal("Paris");
  });

  it("learns implicit preferences from liked destinations", () => {
    const likedBeach = makeDest({ _id: "b2", name: "Andaman", category: ["beach"], preferredActivities: ["boating"], budget: "low", bestSeasons: ["winter"] });
    const profile = engine.buildProfile(null, [likedBeach]);
    expect(engine.rankDestinations(all, profile)[0].name).to.equal("Goa");
  });

  it("keeps match scores within 0..100", () => {
    const profile = engine.buildProfile({ categories: ["beach"], preferredActivities: ["beach_relaxation", "boating"], budget: "low", preferredSeasons: ["winter"] });
    const top = engine.rankDestinations([{ ...beach, averageRating: 5 }], profile)[0];
    expect(top.matchScore).to.equal(100);
    engine.rankDestinations(all, profile).forEach((d) => {
      expect(d.matchScore).to.be.within(0, 100);
    });
  });

  it("excludes ids and honours the limit", () => {
    const profile = engine.buildProfile({ categories: ["city"] });
    const ranked = engine.rankDestinations(all, profile, { limit: 1, excludeIds: ["c"] });
    expect(ranked).to.have.length(1);
    expect(ranked[0].name).to.not.equal("Paris");
  });

  it("falls back to rating order on cold start", () => {
    const rated = [
      { ...beach, averageRating: 3 },
      { ...mountain, averageRating: 4.8 },
      { ...city, averageRating: 4.1 },
    ];
    const ranked = engine.rankDestinations(rated, engine.buildProfile(null, []));
    expect(ranked.map((d) => d.name)).to.deep.equal(["Manali", "Paris", "Goa"]);
  });

  it("scores identical destinations as most similar", () => {
    const twin = { ...mountain, _id: "m2", name: "Kullu" };
    const similar = engine.findSimilar(mountain, [beach, city, twin]);
    expect(similar[0].name).to.equal("Kullu");
    expect(similar[0].similarityScore).to.equal(100);
    expect(similar.map((d) => d.name)).to.not.include("Manali");
  });
});

describe("Recommendation routes (integration)", () => {
  let app, mongoServer, sessionUser;

  before(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
    await Preference.init();
  });

  after(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    await Promise.all([Destination.deleteMany({}), Preference.deleteMany({}), User.deleteMany({}), VisitedPlaces.deleteMany({})]);
    await User.create({ username: "alice", email: "alice@example.com", password: "x" });
    sessionUser = { id: new mongoose.Types.ObjectId().toString(), username: "alice", email: "alice@example.com" };

    const authModule = require("../src/middleware/auth");
    sinon.stub(authModule, "ensureAuthenticated").callsFake((req, res, next) => {
      if (!sessionUser) return res.redirect("/login");
      req.user = sessionUser;
      next();
    });
    delete require.cache[require.resolve("../src/routes/recommendations")];
    const routes = require("../src/routes/recommendations");

    app = express();
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.set("view engine", "ejs");
    app.set("views", path.join(__dirname, "..", "src", "views"));
    app.use("/", routes);
  });

  afterEach(() => sinon.restore());

  const seed = () =>
    Destination.insertMany([
      makeDest({ name: "Goa", category: ["beach"], preferredActivities: ["beach_relaxation"], budget: "low", bestSeasons: ["winter"], averageRating: 4 }),
      makeDest({ name: "Manali", category: ["mountain"], preferredActivities: ["hiking"], budget: "moderate", bestSeasons: ["summer"], averageRating: 4.5 }),
      makeDest({ name: "Jaipur", category: ["historical", "cultural"], preferredActivities: ["cultural_tours"], budget: "moderate", bestSeasons: ["winter"], averageRating: 3 }),
    ]);

  it("GET /api/recommendations returns cold-start results by rating", async () => {
    await seed();
    const res = await request(app).get("/api/recommendations").expect(200);
    expect(res.body.success).to.equal(true);
    expect(res.body.coldStart).to.equal(true);
    expect(res.body.recommendations[0].name).to.equal("Manali");
  });

  it("POST /recommendations/preferences saves preferences and personalises results", async () => {
    await seed();
    await request(app)
      .post("/recommendations/preferences")
      .type("form")
      .send("categories=beach&budget=low&preferredSeasons=winter&preferredActivities=beach_relaxation&categories=not_a_category")
      .expect(302)
      .expect("Location", "/recommendations?saved=1");

    const pref = await Preference.findOne({ user: "alice" }).lean();
    expect(pref.categories).to.deep.equal(["beach"]);
    expect(pref.budget).to.equal("low");

    const res = await request(app).get("/api/recommendations").expect(200);
    expect(res.body.coldStart).to.equal(false);
    expect(res.body.recommendations[0].name).to.equal("Goa");
  });

  it("leaves visited destinations out and learns from favourites", async () => {
    const [, , jaipur] = await seed();
    await VisitedPlaces.create({ username: "alice", visited: ["Goa"] });
    await User.updateOne({ username: "alice" }, { favorites: [jaipur._id] });

    const res = await request(app).get("/api/recommendations").expect(200);
    const names = res.body.recommendations.map((d) => d.name);
    expect(names).to.not.include("Goa");
    expect(names[0]).to.equal("Jaipur");
  });

  it("GET /recommendations renders the page", async () => {
    await seed();
    const res = await request(app).get("/recommendations").expect(200);
    expect(res.text).to.include("Recommended for you");
    expect(res.text).to.include("Manali");
  });

  it("GET /api/recommendations/similar/:id returns similar destinations", async () => {
    const [goa] = await seed();
    const res = await request(app).get(`/api/recommendations/similar/${goa._id}`).expect(200);
    expect(res.body.similarDestinations).to.have.length(2);
    expect(res.body.similarDestinations.map((d) => d.name)).to.not.include("Goa");
  });

  it("GET /api/recommendations/similar/:id handles bad and unknown ids", async () => {
    await request(app).get("/api/recommendations/similar/not-an-id").expect(400);
    await request(app).get(`/api/recommendations/similar/${new mongoose.Types.ObjectId()}`).expect(404);
  });
});
