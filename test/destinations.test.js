const { app, request, resetDb, signUp, createDestination, destinationData } = require("./helpers");
const Destination = require("../src/models/Destination");

describe("Destinations", () => {
  beforeEach(resetDb);

  it("lists destinations and featured ones", async () => {
    await createDestination({ name: "Goa", featured: true });
    await createDestination({ name: "Paris", location: { country: "France", city: "Paris", coordinates: { type: "Point", coordinates: [2.35, 48.85] } } });
    const all = await request(app).get("/api/destinations").expect(200);
    expect(all.body).to.have.length(2);
    const featured = await request(app).get("/api/destinations/featured").expect(200);
    expect(featured.body.map((d) => d.name)).to.deep.equal(["Goa"]);
  });

  it("renders the detail page and returns JSON on the API path", async () => {
    const goa = await createDestination();
    const page = await request(app).get(`/destinations/${goa._id}`).expect(200);
    expect(page.text).to.include("Goa");
    const json = await request(app).get(`/api/destinations/${goa._id}`).expect(200);
    expect(json.body.name).to.equal("Goa");
  });

  it("returns 404 for unknown or malformed ids", async () => {
    await request(app).get("/destinations/not-an-id").expect(404);
    await request(app).get("/destinations/64b000000000000000000000").expect(404);
    await request(app).get("/api/destinations/not-an-id").expect(404);
  });

  it("redirects the old singular URL", async () => {
    const goa = await createDestination();
    await request(app).get(`/destination/${goa._id}`).expect(301).expect("Location", `/destinations/${goa._id}`);
  });

  describe("filter", () => {
    beforeEach(async () => {
      await createDestination({ name: "Goa", budget: "low" });
      await createDestination({ name: "Paris", budget: "high", category: ["city"], location: { country: "France", city: "Paris", coordinates: { type: "Point", coordinates: [2.35, 48.85] } } });
    });

    it("matches name, city or country", async () => {
      const byName = await request(app).post("/api/destinations/filter").send({ searchQuery: "par" }).expect(200);
      expect(byName.body.destinations.map((d) => d.name)).to.deep.equal(["Paris"]);
      const byCountry = await request(app).post("/api/destinations/filter").send({ searchQuery: "france" }).expect(200);
      expect(byCountry.body.destinations).to.have.length(1);
    });

    it("treats regex characters as plain text", async () => {
      const res = await request(app).post("/api/destinations/filter").send({ searchQuery: ".*" }).expect(200);
      expect(res.body.destinations).to.have.length(0);
    });

    it("applies facet filters and marks favourites for logged-in users", async () => {
      const agent = await signUp("alice");
      const paris = await Destination.findOne({ name: "Paris" });
      await agent.post("/favorite/toggle").send({ place: String(paris._id), favorite: true }).expect(200);
      const res = await agent.post("/api/destinations/filter").send({ budget: "high" }).expect(200);
      expect(res.body.destinations).to.have.length(1);
      expect(res.body.destinations[0].isFavorited).to.equal(true);
    });
  });

  it("finds nearby destinations", async () => {
    await Destination.syncIndexes();
    await createDestination({ name: "Goa" });
    const res = await request(app).get("/api/destinations/nearby?lat=15.5&lng=73.8&maxDistance=50000").expect(200);
    expect(res.body.data.map((d) => d.name)).to.deep.equal(["Goa"]);
    await request(app).get("/api/destinations/nearby").expect(400);
  });

  describe("catalogue management", () => {
    afterEach(() => {
      delete process.env.ADMIN_USERS;
    });

    it("requires a logged-in admin", async () => {
      await request(app).post("/api/destinations").send(destinationData()).expect(401);
      const agent = await signUp("alice");
      await agent.post("/api/destinations").send(destinationData()).expect(403);
      expect(await Destination.countDocuments()).to.equal(0);
    });

    it("lets an admin create, update and delete", async () => {
      process.env.ADMIN_USERS = "admin";
      const agent = await signUp("admin");
      const created = await agent.post("/api/destinations").send(destinationData()).expect(201);
      const id = created.body._id;
      const updated = await agent.put(`/api/destinations/${id}`).send({ budget: "moderate" }).expect(200);
      expect(updated.body.budget).to.equal("moderate");
      await agent.put(`/api/destinations/${id}`).send({ budget: "free" }).expect(400);
      await agent.delete(`/api/destinations/${id}`).expect(200);
      await agent.delete(`/api/destinations/${id}`).expect(404);
    });

    it("rejects invalid destinations with 400", async () => {
      process.env.ADMIN_USERS = "admin";
      const agent = await signUp("admin");
      await agent.post("/api/destinations").send({ name: "Nowhere" }).expect(400);
    });
  });
});
