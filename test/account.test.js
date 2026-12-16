const { app, request, resetDb, signUp, createDestination } = require("./helpers");
const User = require("../src/models/User");
const Booking = require("../src/models/Booking");
const Preference = require("../src/models/Preference");
const Message = require("../src/models/message");

describe("Account settings", () => {
  beforeEach(resetDb);

  it("renders the edit page with the current details", async () => {
    const agent = await signUp("alice");
    const res = await agent.get("/edit-account").expect(200);
    expect(res.text).to.include("Edit Account");
    const me = await agent.get("/edit/get-user").expect(200);
    expect(me.body).to.deep.equal({ username: "alice", email: "alice@example.com" });
  });

  it("renames the user everywhere their username is stored", async () => {
    const agent = await signUp("alice");
    const dest = await createDestination();
    await Booking.create({ username: "alice", destination_id: dest._id, visit_date: new Date(), amount_paid: 10 });
    await Preference.create({ user: "alice", categories: ["beach"] });
    await Message.create({ senderName: "alice", receiverName: "bob", destinationId: String(dest._id) });
    dest.ratings.push({ user: "alice", score: 4 });
    await dest.save();

    await agent.post("/edit/update-account").send({ username: "alice2", email: "alice@example.com" }).expect(200);

    expect(await Booking.countDocuments({ username: "alice2" })).to.equal(1);
    expect(await Preference.countDocuments({ user: "alice2" })).to.equal(1);
    expect(await Message.countDocuments({ senderName: "alice2" })).to.equal(1);
    const reloaded = await dest.constructor.findById(dest._id);
    expect(reloaded.ratings[0].user).to.equal("alice2");

    const me = await agent.get("/edit/get-user").expect(200);
    expect(me.body.username).to.equal("alice2");
  });

  it("needs the current password to set a new one", async () => {
    const agent = await signUp("alice");
    await agent
      .post("/edit/update-account")
      .send({ username: "alice", email: "alice@example.com", password: "newpass1" })
      .expect(400);
    await agent
      .post("/edit/update-account")
      .send({ username: "alice", email: "alice@example.com", password: "newpass1", currentPassword: "secret123" })
      .expect(200);
    await request(app).post("/login").send({ username: "alice", password: "newpass1" }).expect(200);
  });

  it("refuses a username that belongs to someone else", async () => {
    await signUp("bob");
    const agent = await signUp("alice");
    await agent.post("/edit/update-account").send({ username: "bob", email: "alice@example.com" }).expect(400);
  });

  it("deletes the account and the user's data", async () => {
    const agent = await signUp("alice");
    const dest = await createDestination();
    await Booking.create({ username: "alice", destination_id: dest._id, visit_date: new Date(), amount_paid: 10 });

    await agent.get("/delete-account").expect(200);
    const res = await agent.delete("/delete-account").expect(200);
    expect(res.body.redirectUrl).to.equal("/");

    expect(await User.countDocuments({ username: "alice" })).to.equal(0);
    expect(await Booking.countDocuments({ username: "alice" })).to.equal(0);
    await agent.get("/dashboard").expect(302);
  });
});
