const { app, request, resetDb, signUp, createDestination } = require("./helpers");
const Destination = require("../src/models/Destination");
const VisitedPlaces = require("../src/models/Visited");

// Smallest valid PNG (1x1 transparent pixel).
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64"
);

describe("Reviews and visited places", () => {
  let agent;
  let goa;

  beforeEach(async () => {
    await resetDb();
    agent = await signUp("alice");
    goa = await createDestination();
    await VisitedPlaces.create({ username: "alice", visited: ["Goa"] });
  });

  it("lists visited places", async () => {
    const page = await agent.get("/visited").expect(200);
    expect(page.text).to.include("Goa");
  });

  it("saves a rating with a photo and serves the photo", async () => {
    const res = await agent
      .post("/submit-review")
      .field("place", String(goa._id))
      .field("rating", "4")
      .field("review", "Great beaches")
      .attach("reviewImage", PNG, { filename: "beach.png", contentType: "image/png" })
      .expect(200);
    expect(res.body.averageRating).to.equal(4);

    const saved = await Destination.findById(goa._id);
    const [rating] = saved.ratings;
    expect(rating.user).to.equal("alice");
    expect(rating.reviewImage).to.match(/^\/images\/[0-9a-f]{24}$/);

    const img = await request(app).get(rating.reviewImage).expect(200);
    expect(img.headers["content-type"]).to.equal("image/png");
    expect(Buffer.compare(img.body, PNG)).to.equal(0);
  });

  it("updates an existing rating instead of adding another", async () => {
    await agent.post("/submit-review").field("place", String(goa._id)).field("rating", "2").expect(200);
    await agent.post("/submit-review").field("place", String(goa._id)).field("rating", "5").expect(200);
    const saved = await Destination.findById(goa._id);
    expect(saved.ratings).to.have.length(1);
    expect(saved.averageRating).to.equal(5);
  });

  it("validates the rating and the file type", async () => {
    await agent.post("/submit-review").field("place", String(goa._id)).field("rating", "9").expect(400);
    await agent.post("/submit-review").field("place", "nope").field("rating", "3").expect(400);
    await agent
      .post("/submit-review")
      .field("place", String(goa._id))
      .field("rating", "3")
      .attach("reviewImage", Buffer.from("hello"), { filename: "notes.txt", contentType: "text/plain" })
      .expect(400);
  });

  it("returns 404 for unknown images", async () => {
    await request(app).get("/images/64b000000000000000000000").expect(404);
    await request(app).get("/images/nope").expect(404);
  });
});
