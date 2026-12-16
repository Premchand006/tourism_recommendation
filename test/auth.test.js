const sinon = require("sinon");
const { app, request, resetDb, signUp } = require("./helpers");
const User = require("../src/models/User");
const mailer = require("../src/config/mailer");

describe("Authentication", () => {
  beforeEach(resetDb);
  afterEach(() => sinon.restore());

  describe("register", () => {
    it("creates the account and logs the user in", async () => {
      const agent = request.agent(app);
      const res = await agent
        .post("/register")
        .send({ username: "alice", email: "Alice@Example.com", password: "secret123" })
        .expect(201);
      expect(res.body.redirect).to.equal("/recommendations");

      const user = await User.findOne({ username: "alice" });
      expect(user.email).to.equal("alice@example.com");
      expect(user.password).to.not.equal("secret123");

      await agent.get("/dashboard").expect(200);
    });

    it("rejects invalid input", async () => {
      await request(app).post("/register").send({ username: "a", email: "a@example.com", password: "secret123" }).expect(400);
      await request(app).post("/register").send({ username: "alice", email: "not-an-email", password: "secret123" }).expect(400);
      await request(app).post("/register").send({ username: "alice", email: "a@example.com", password: "123" }).expect(400);
    });

    it("rejects a taken email or username (case-insensitive)", async () => {
      await signUp("alice");
      const byEmail = await request(app)
        .post("/register")
        .send({ username: "other", email: "alice@example.com", password: "secret123" })
        .expect(409);
      expect(byEmail.body.error).to.match(/email/i);
      await request(app).post("/register").send({ username: "ALICE", email: "new@example.com", password: "secret123" }).expect(409);
    });
  });

  describe("login", () => {
    beforeEach(() => signUp("alice"));

    it("accepts a username or an email", async () => {
      await request(app).post("/login").send({ username: "alice", password: "secret123" }).expect(200);
      await request(app).post("/login").send({ username: "ALICE@example.com", password: "secret123" }).expect(200);
    });

    it("rejects a wrong password", async () => {
      const res = await request(app).post("/login").send({ username: "alice", password: "wrong" }).expect(401);
      expect(res.body.success).to.equal(false);
    });

    it("redirects back to a local next URL only", async () => {
      const ok = await request(app).post("/login").send({ username: "alice", password: "secret123", next: "/reservations" });
      expect(ok.body.redirect).to.equal("/reservations");
      const evil = await request(app).post("/login").send({ username: "alice", password: "secret123", next: "//evil.example" });
      expect(evil.body.redirect).to.equal("/dashboard");
    });

    it("logout ends the session", async () => {
      const agent = request.agent(app);
      await agent.post("/login").send({ username: "alice", password: "secret123" }).expect(200);
      await agent.get("/logout").expect(302).expect("Location", "/");
      await agent.get("/dashboard").expect(302);
    });
  });

  describe("protected routes", () => {
    it("redirect pages to login with a next parameter", async () => {
      await request(app).get("/edit-account").expect(302).expect("Location", "/login?next=%2Fedit-account");
    });

    it("answer API calls with 401 JSON", async () => {
      const res = await request(app).get("/api/recommendations").expect(401);
      expect(res.body.success).to.equal(false);
    });
  });

  describe("password reset", () => {
    beforeEach(() => signUp("alice"));

    it("explains that reset is unavailable without email settings", async () => {
      sinon.stub(mailer, "isEmailConfigured").returns(false);
      const res = await request(app).post("/forgot-password").type("form").send({ email: "alice@example.com" }).expect(503);
      expect(res.text).to.include("not available");
    });

    it("resets the password with the emailed code", async () => {
      sinon.stub(mailer, "isEmailConfigured").returns(true);
      let sentText = "";
      sinon.stub(mailer, "sendMail").callsFake(async (opts) => {
        sentText = opts.text;
        return true;
      });

      const agent = request.agent(app);
      await agent.post("/forgot-password").type("form").send({ email: "alice@example.com" }).expect(302).expect("Location", "/verify-otp");
      const code = sentText.match(/\d{6}/)[0];

      const stored = await User.findOne({ username: "alice" });
      expect(stored.otp).to.not.equal(code); // stored hashed

      await agent.post("/verify-otp").type("form").send({ otp: "000000" === code ? "111111" : "000000" }).expect(400);
      await agent.post("/verify-otp").type("form").send({ otp: code }).expect(302).expect("Location", "/reset-password");
      await agent
        .post("/reset-password")
        .type("form")
        .send({ password: "newpass1", confirmPassword: "newpass1" })
        .expect(302)
        .expect("Location", "/login?reset=1");

      await request(app).post("/login").send({ username: "alice", password: "newpass1" }).expect(200);
      await request(app).post("/login").send({ username: "alice", password: "secret123" }).expect(401);
    });

    it("rejects an expired code", async () => {
      sinon.stub(mailer, "isEmailConfigured").returns(true);
      let sentText = "";
      sinon.stub(mailer, "sendMail").callsFake(async (opts) => {
        sentText = opts.text;
        return true;
      });
      const agent = request.agent(app);
      await agent.post("/forgot-password").type("form").send({ email: "alice@example.com" }).expect(302);
      await User.updateOne({ username: "alice" }, { otpExpires: new Date(Date.now() - 1000) });
      await agent.post("/verify-otp").type("form").send({ otp: sentText.match(/\d{6}/)[0] }).expect(400);
    });
  });
});
