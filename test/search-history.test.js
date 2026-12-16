const { request, app, resetDb, signUp, createDestination } = require("./helpers");
const SearchHistory = require("../src/models/SearchHistory");

// recordSearch runs after the response is sent; give it a moment.
const settle = () => new Promise((r) => setTimeout(r, 150));

describe("Search history", () => {
  let agent;

  beforeEach(async () => {
    await resetDb();
    agent = await signUp("alice");
    await createDestination({ name: "Goa" });
  });

  it("records searches for logged-in users only", async () => {
    await request(app).post("/api/destinations/filter").send({ searchQuery: "goa" }).expect(200);
    await settle();
    expect(await SearchHistory.countDocuments()).to.equal(0);

    await agent.post("/api/destinations/filter").send({ searchQuery: "goa" }).expect(200);
    await settle();
    const [entry] = await SearchHistory.find();
    expect(entry.searchQuery).to.equal("goa");
    expect(entry.resultsCount).to.equal(1);
  });

  it("ignores empty searches and merges typing into one entry", async () => {
    await agent.post("/api/destinations/filter").send({}).expect(200);
    for (const q of ["g", "go", "goa"]) {
      await agent.post("/api/destinations/filter").send({ searchQuery: q }).expect(200);
      await settle();
    }
    const entries = await SearchHistory.find();
    expect(entries).to.have.length(1);
    expect(entries[0].searchQuery).to.equal("goa");
  });

  it("lists, shares, removes and clears entries", async () => {
    await agent.post("/api/destinations/filter").send({ searchQuery: "goa", budget: "low" }).expect(200);
    await settle();
    const page = await agent.get("/search-history").expect(200);
    expect(page.text).to.include("goa");
    expect(page.text).to.include("/dashboard?q=goa&amp;budget=low");

    const [entry] = await SearchHistory.find();
    const share = await agent.post("/api/generate-share-link").send({ searchId: String(entry._id) }).expect(200);
    expect(share.body.shareLink).to.match(/\/dashboard\?q=goa&budget=low$/);

    await agent.post("/api/remove-search").send({ searchId: String(entry._id) }).expect(200);
    await agent.post("/api/remove-search").send({ searchId: String(entry._id) }).expect(404);

    await agent.post("/api/destinations/filter").send({ searchQuery: "beach" }).expect(200);
    await settle();
    await agent.post("/api/clear-all-searches").expect(200);
    expect(await SearchHistory.countDocuments()).to.equal(0);
  });

  it("keeps entries private to their owner", async () => {
    await agent.post("/api/destinations/filter").send({ searchQuery: "goa" }).expect(200);
    await settle();
    const [entry] = await SearchHistory.find();
    const bob = await signUp("bob");
    await bob.post("/api/remove-search").send({ searchId: String(entry._id) }).expect(404);
    await bob.post("/api/generate-share-link").send({ searchId: String(entry._id) }).expect(404);
  });
});
