const { app, request, resetDb, signUp, createDestination } = require("./helpers");
const Message = require("../src/models/message");

describe("Sharing destinations", () => {
  let alice;
  let goa;

  beforeEach(async () => {
    await resetDb();
    alice = await signUp("alice");
    await signUp("bob");
    goa = await createDestination();
  });

  it("requires a login", async () => {
    await request(app).post("/share-destination").send({ destinationId: String(goa._id), receiverName: "bob" }).expect(401);
  });

  it("always uses the logged-in user as the sender", async () => {
    await alice
      .post("/share-destination")
      .send({ destinationId: String(goa._id), receiverName: "bob", senderName: "mallory" })
      .expect(200);
    const msg = await Message.findOne();
    expect(msg.senderName).to.equal("alice");
  });

  it("validates the receiver and destination", async () => {
    await alice.post("/share-destination").send({ destinationId: String(goa._id) }).expect(400);
    await alice.post("/share-destination").send({ destinationId: String(goa._id), receiverName: "alice" }).expect(400);
    await alice.post("/share-destination").send({ destinationId: String(goa._id), receiverName: "nobody" }).expect(404);
    await alice.post("/share-destination").send({ destinationId: "nope", receiverName: "bob" }).expect(404);
  });

  it("shows shared destinations on both users' messages pages", async () => {
    await alice.post("/share-destination").send({ destinationId: String(goa._id), receiverName: "bob" }).expect(200);
    const sent = await alice.get("/messages").expect(200);
    expect(sent.text).to.include("Goa");

    const bob = request.agent(app);
    await bob.post("/login").send({ username: "bob", password: "secret123" }).expect(200);
    const received = await bob.get("/messages").expect(200);
    expect(received.text).to.include("Goa");
  });

  it("lists other travellers on the friends page", async () => {
    const page = await alice.get(`/friends?dest_id=${goa._id}&dest_name=Goa`).expect(200);
    expect(page.text).to.include("bob");
  });
});
