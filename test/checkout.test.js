const crypto = require("crypto");
const sinon = require("sinon");
const { resetDb, signUp, createDestination, futureDate } = require("./helpers");
const Booking = require("../src/models/Booking");
const Payment = require("../src/models/Payment");
const Reservation = require("../src/models/Reservation");
const VisitedPlaces = require("../src/models/Visited");
const paymentRoutes = require("../src/routes/payment");

const book = (agent, overrides = {}) =>
  agent.post("/booking/submit-booking").send({
    destination_name: "Goa",
    visit_date: futureDate(),
    hotel_price: 4000,
    flight_price: 6000.5,
    amount_paid: 10000.5,
    ...overrides,
  });

const bookingIdFrom = (res) => res.body.redirect.split("booking_id=")[1];

describe("Booking and checkout", () => {
  let agent;

  beforeEach(async () => {
    await resetDb();
    agent = await signUp("alice");
    await createDestination({ name: "Goa" });
  });

  describe("booking page", () => {
    it("renders for a known destination", async () => {
      const res = await agent.get("/booking?destination_name=Goa").expect(200);
      expect(res.text).to.include("Goa");
      await agent.get("/booking/booking?destination_name=Goa").expect(200);
    });

    it("handles missing or unknown destinations", async () => {
      await agent.get("/booking").expect(400);
      await agent.get("/booking?destination_name=Atlantis").expect(404);
    });
  });

  describe("creating a booking", () => {
    it("creates a pending booking and points to checkout", async () => {
      const res = await book(agent).expect(201);
      expect(res.body.redirect).to.match(/^\/payment\?booking_id=/);
      const booking = await Booking.findById(bookingIdFrom(res));
      expect(booking.username).to.equal("alice");
      expect(booking.payment_status).to.equal("Pending");
      expect(booking.amount_paid).to.equal(10000.5);
    });

    it("validates dates, prices and totals", async () => {
      await book(agent, { visit_date: "2001-01-01" }).expect(400);
      await book(agent, { visit_date: "soon" }).expect(400);
      await book(agent, { hotel_price: -5, amount_paid: 5995.5 }).expect(400);
      await book(agent, { amount_paid: 1 }).expect(400);
      await book(agent, { hotel_price: 0, flight_price: 0, amount_paid: 0 }).expect(400);
      await book(agent, { destination_name: "Atlantis" }).expect(400);
      expect(await Booking.countDocuments()).to.equal(0);
    });
  });

  describe("demo checkout", () => {
    it("confirms the booking and creates payment, reservation and visited entry", async () => {
      const id = bookingIdFrom(await book(agent).expect(201));
      const page = await agent.get(`/payment?booking_id=${id}`).expect(200);
      expect(page.text).to.include("Demo checkout");

      const res = await agent.post("/payment/complete").send({ booking_id: id, amount: 1, username: "mallory" }).expect(200);
      expect(res.body.redirectUrl).to.match(/^\/payment\/payment-success\?transactionId=TXN-/);

      const payment = await Payment.findOne();
      expect(payment.username).to.equal("alice");
      expect(payment.amount).to.equal(10000.5);
      expect(payment.payment_method).to.equal("Demo");
      expect((await Booking.findById(id)).payment_status).to.equal("Completed");
      expect(await Reservation.countDocuments({ username: "alice" })).to.equal(1);
      expect((await VisitedPlaces.findOne({ username: "alice" })).visited).to.deep.equal(["Goa"]);

      const success = await agent.get(res.body.redirectUrl).expect(200);
      expect(success.text).to.include(payment.transaction_id);
    });

    it("is idempotent", async () => {
      const id = bookingIdFrom(await book(agent).expect(201));
      const first = await agent.post("/payment/complete").send({ booking_id: id }).expect(200);
      const second = await agent.post("/payment/complete").send({ booking_id: id }).expect(200);
      expect(second.body.redirectUrl).to.equal(first.body.redirectUrl);
      expect(await Payment.countDocuments()).to.equal(1);
      await agent.get(`/payment?booking_id=${id}`).expect(302).expect("Location", first.body.redirectUrl);
    });

    it("keeps bookings private to their owner", async () => {
      const id = bookingIdFrom(await book(agent).expect(201));
      const bob = await signUp("bob");
      await bob.get(`/payment?booking_id=${id}`).expect(404);
      await bob.post("/payment/complete").send({ booking_id: id }).expect(404);
      expect(await Payment.countDocuments()).to.equal(0);
    });

    it("serves the receipt PDF and payment history to the owner only", async () => {
      const id = bookingIdFrom(await book(agent).expect(201));
      await agent.post("/payment/complete").send({ booking_id: id }).expect(200);
      const { transaction_id } = await Payment.findOne();

      const pdf = await agent.post("/payment/download-pdf").send({ transactionId: transaction_id }).expect(200);
      expect(pdf.headers["content-type"]).to.equal("application/pdf");

      const bob = await signUp("bob");
      await bob.post("/payment/download-pdf").send({ transactionId: transaction_id }).expect(404);
      await bob.get(`/payment/payment-success?transactionId=${transaction_id}`).expect(404);

      const history = await agent.get("/payment/history").expect(200);
      expect(history.text).to.include("Goa");
    });
  });

  describe("Razorpay checkout", () => {
    const SECRET = "test_secret";
    let createOrder;

    beforeEach(() => {
      process.env.RAZORPAY_KEY_ID = "rzp_test_key";
      process.env.RAZORPAY_KEY_SECRET = SECRET;
      createOrder = sinon.stub().resolves({ id: "order_123", amount: 1000050, currency: "INR" });
      paymentRoutes._setRazorpayClient({ orders: { create: createOrder } });
    });

    afterEach(() => {
      delete process.env.RAZORPAY_KEY_ID;
      delete process.env.RAZORPAY_KEY_SECRET;
      paymentRoutes._setRazorpayClient(null);
    });

    const sign = (orderId, paymentId) => crypto.createHmac("sha256", SECRET).update(`${orderId}|${paymentId}`).digest("hex");

    it("creates an order for the booking amount and verifies the signature", async () => {
      const id = bookingIdFrom(await book(agent).expect(201));
      await agent.post("/payment/complete").send({ booking_id: id }).expect(400); // demo disabled

      const order = await agent.post("/payment/order").send({ booking_id: id }).expect(200);
      expect(order.body.orderId).to.equal("order_123");
      expect(createOrder.firstCall.args[0].amount).to.equal(1000050);

      await agent
        .post("/payment/verify")
        .send({ booking_id: id, razorpay_order_id: "order_123", razorpay_payment_id: "pay_1", razorpay_signature: "forged" })
        .expect(400);
      expect(await Payment.countDocuments()).to.equal(0);

      const ok = await agent
        .post("/payment/verify")
        .send({ booking_id: id, razorpay_order_id: "order_123", razorpay_payment_id: "pay_1", razorpay_signature: sign("order_123", "pay_1") })
        .expect(200);
      expect(ok.body.redirectUrl).to.include("/payment/payment-success");
      const payment = await Payment.findOne();
      expect(payment.payment_method).to.equal("Razorpay");
      expect(payment.gateway_payment_id).to.equal("pay_1");
    });

    it("rejects a signature for a different order", async () => {
      const id = bookingIdFrom(await book(agent).expect(201));
      await agent.post("/payment/order").send({ booking_id: id }).expect(200);
      await agent
        .post("/payment/verify")
        .send({ booking_id: id, razorpay_order_id: "order_other", razorpay_payment_id: "pay_1", razorpay_signature: sign("order_other", "pay_1") })
        .expect(400);
    });
  });
});

describe("Reservations", () => {
  let agent;
  let reservation;

  beforeEach(async () => {
    await resetDb();
    agent = await signUp("alice");
    await createDestination({ name: "Goa" });
    const res = await book(agent).expect(201);
    await agent.post("/payment/complete").send({ booking_id: bookingIdFrom(res) }).expect(200);
    reservation = await Reservation.findOne();
  });

  it("lists reservations on the page and API", async () => {
    const page = await agent.get("/reservations").expect(200);
    expect(page.text).to.include("Goa");
    const api = await agent.get("/api/reservations/user-reservations").expect(200);
    expect(api.body).to.have.length(1);
  });

  it("reschedules to a future date and keeps the booking in step", async () => {
    const date = futureDate(60);
    await agent.put(`/api/reservations/update-date/${reservation._id}`).send({ visit_date: "2001-01-01" }).expect(400);
    await agent.put(`/api/reservations/update-date/${reservation._id}`).send({ visit_date: date }).expect(200);
    const booking = await Booking.findById(reservation.booking_id);
    expect(booking.visit_date.toISOString().startsWith(date)).to.equal(true);
  });

  it("cancels and marks the booking cancelled", async () => {
    await agent.delete(`/api/reservations/cancel/${reservation._id}`).expect(200);
    expect(await Reservation.countDocuments()).to.equal(0);
    expect((await Booking.findById(reservation.booking_id)).payment_status).to.equal("Cancelled");
  });

  it("does not let other users change it", async () => {
    const bob = await signUp("bob");
    await bob.put(`/api/reservations/update-date/${reservation._id}`).send({ visit_date: futureDate(10) }).expect(404);
    await bob.delete(`/api/reservations/cancel/${reservation._id}`).expect(404);
    await bob.delete("/api/reservations/cancel/nope").expect(404);
  });
});
