const { resetDb, signUp, createDestination } = require("./helpers");
const User = require("../src/models/User");

describe("Favourites", () => {
  let agent;
  let goa;

  beforeEach(async () => {
    await resetDb();
    agent = await signUp("alice");
    goa = await createDestination();
  });

  const favorites = async () => (await User.findOne({ username: "alice" })).favorites.map(String);

  it("toggles a favourite on and off", async () => {
    await agent.post("/favorite/toggle").send({ place: String(goa._id), favorite: true }).expect(200);
    await agent.post("/favorite/toggle").send({ place: String(goa._id), favorite: true }).expect(200);
    expect(await favorites()).to.deep.equal([String(goa._id)]);
    await agent.post("/favorite/toggle").send({ place: String(goa._id), favorite: false }).expect(200);
    expect(await favorites()).to.deep.equal([]);
  });

  it("adds and removes through the JSON API", async () => {
    await agent.post("/api/favorites").send({ destinationId: String(goa._id) }).expect(200);
    expect(await favorites()).to.have.length(1);
    await agent.delete("/api/favorites").send({ destinationId: String(goa._id) }).expect(200);
    await agent.delete("/api/favorites").send({ destinationId: String(goa._id) }).expect(400);
    await agent.post("/api/favorites").send({ destinationId: "nope" }).expect(400);
  });

  it("shows favourites on the list page", async () => {
    await agent.post("/api/favorites").send({ destinationId: String(goa._id) }).expect(200);
    const page = await agent.get("/favorite").expect(200);
    expect(page.text).to.include("Goa");
  });

  it("sends the old /favorites nav link to the list", async () => {
    await agent.get("/favorites").expect(302).expect("Location", "/favorite");
  });

  it("rejects bad ids", async () => {
    await agent.post("/favorite/toggle").send({ place: "x", favorite: true }).expect(400);
    await agent.post("/favorite/toggle").send({ place: "64b000000000000000000000", favorite: true }).expect(404);
  });
});
