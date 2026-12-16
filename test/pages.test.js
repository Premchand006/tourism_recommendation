const mongoose = require("mongoose");
const { app, request, resetDb, signUp, createDestination } = require("./helpers");
const { seedDestinationsIfEmpty } = require("../src/data/seed");
const Destination = require("../src/models/Destination");
const catalogue = require("../src/data/destinations");

describe("Pages and platform", () => {
  beforeEach(resetDb);

  it("reports health", async () => {
    const res = await request(app).get("/healthz").expect(200);
    expect(res.body).to.deep.equal({ status: "ok", db: "up" });
    expect(mongoose.connection.readyState).to.equal(1);
  });

  it("renders the home page with featured destinations", async () => {
    await createDestination({ name: "Goa", featured: true });
    const res = await request(app).get("/").expect(200);
    expect(res.text).to.include("Featured destinations");
    expect(res.text).to.include("Goa");
    expect(res.text).to.include("Sign up free");
  });

  it("shows the dashboard link on the home page when logged in", async () => {
    const agent = await signUp("alice");
    const res = await agent.get("/").expect(200);
    expect(res.text).to.include('href="/dashboard"');
  });

  it("renders the dashboard with every destination", async () => {
    await createDestination({ name: "Goa" });
    const agent = await signUp("alice");
    const res = await agent.get("/dashboard").expect(200);
    expect(res.text).to.include("Goa");
  });

  it("returns a 404 page for unknown URLs and JSON for API callers", async () => {
    const html = await request(app).get("/no-such-page").expect(404);
    expect(html.text).to.include("Page not found");
    const json = await request(app).get("/no-such-page").set("Accept", "application/json").expect(404);
    expect(json.body.success).to.equal(false);
  });

  it("redirects legacy links to the dashboard", async () => {
    await request(app).get("/explore").expect(302).expect("Location", "/dashboard");
    await request(app).get("/search?q=goa").expect(302).expect("Location", "/dashboard?q=goa");
  });

  it("seeds the catalogue only into an empty database", async () => {
    expect(await seedDestinationsIfEmpty()).to.equal(catalogue.length);
    expect(await seedDestinationsIfEmpty()).to.equal(0);
    expect(await Destination.countDocuments()).to.equal(catalogue.length);
    expect(await Destination.countDocuments({ featured: true })).to.be.greaterThan(0);
  });
});
