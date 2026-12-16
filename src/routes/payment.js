// Mounted at /payment.
//
// Two payment modes:
//  - Razorpay (when RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are set): the server
//    creates an order, Razorpay Checkout collects the payment, and the server
//    verifies the signature before confirming the booking.
//  - Demo (no keys): a clearly labelled test checkout that confirms the booking
//    without charging anything.
const express = require("express");
const crypto = require("crypto");
const mongoose = require("mongoose");
const PDFDocument = require("pdfkit");
const router = express.Router();
const Payment = require("../models/Payment");
const Booking = require("../models/Booking");
const User = require("../models/User");
const VisitedPlaces = require("../models/Visited");
const Reservation = require("../models/Reservation");
const { ensureAuthenticated } = require("../middleware/auth");
const mailer = require("../config/mailer");

const razorpayConfigured = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

let razorpayClient = null;
const razorpay = () => {
  if (!razorpayClient) {
    const Razorpay = require("razorpay");
    razorpayClient = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
  }
  return razorpayClient;
};

const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  const { validatePaymentVerification } = require("razorpay/dist/utils/razorpay-utils");
  try {
    return validatePaymentVerification({ order_id: orderId, payment_id: paymentId }, signature, process.env.RAZORPAY_KEY_SECRET);
  } catch {
    return false;
  }
};

const newTransactionId = () => `TXN-${Date.now()}-${crypto.randomInt(1000, 10000)}`;
const formatINR = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

// Loads a booking that belongs to the logged-in user, or null.
const findOwnBooking = async (bookingId, username) => {
  if (!mongoose.isValidObjectId(bookingId)) return null;
  return Booking.findOne({ _id: bookingId, username }).populate("destination_id");
};

// Marks a booking paid and creates the payment, reservation and visited entry.
// Idempotent: paying an already-paid booking returns the existing payment.
const finalizePayment = async (booking, username, method, gateway = {}) => {
  if (booking.payment_status === "Completed") {
    const existing = await Payment.findOne({ booking_id: booking._id, payment_status: "Completed" });
    if (existing) return existing;
  }

  const payment = await Payment.create({
    booking_id: booking._id,
    username,
    payment_method: method,
    transaction_id: newTransactionId(),
    payment_status: "Completed",
    amount: booking.amount_paid,
    gateway_order_id: gateway.orderId,
    gateway_payment_id: gateway.paymentId,
  });

  booking.payment_status = "Completed";
  await booking.save();

  const destinationName = booking.destination_id.name;
  await VisitedPlaces.updateOne({ username }, { $addToSet: { visited: destinationName } }, { upsert: true });

  await Reservation.findOneAndUpdate(
    { booking_id: booking._id },
    {
      username,
      booking_id: booking._id,
      destination_id: booking.destination_id._id,
      visit_date: booking.visit_date,
      payment_id: payment._id,
    },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
  );

  const user = await User.findOne({ username }).select("email").lean();
  if (user && user.email) {
    mailer.sendMailInBackground({
      to: user.email,
      subject: `Booking confirmed: ${destinationName}`,
      html: `
        <h2>Your trip to ${destinationName} is confirmed</h2>
        <p>Hi ${username}, thanks for booking with Wanderlust.</p>
        <ul>
          <li><strong>Transaction ID:</strong> ${payment.transaction_id}</li>
          <li><strong>Booking ID:</strong> ${booking._id}</li>
          <li><strong>Travel date:</strong> ${booking.visit_date.toDateString()}</li>
          <li><strong>Hotel:</strong> ₹${formatINR(booking.hotel_price)}</li>
          <li><strong>Flight:</strong> ₹${formatINR(booking.flight_price)}</li>
          <li><strong>Total:</strong> ₹${formatINR(payment.amount)}</li>
        </ul>`,
    });
  }

  return payment;
};

const successUrl = (payment) => `/payment/payment-success?transactionId=${encodeURIComponent(payment.transaction_id)}`;

// GET /payment?booking_id=...  - checkout page
router.get("/", ensureAuthenticated, async (req, res) => {
  try {
    const booking = await findOwnBooking(req.query.booking_id, req.user.username);
    if (!booking) {
      return res.status(404).render("error", { title: "Booking not found", status: 404, message: "We couldn't find that booking on your account." });
    }
    if (booking.payment_status === "Completed") {
      const payment = await Payment.findOne({ booking_id: booking._id, payment_status: "Completed" });
      if (payment) return res.redirect(successUrl(payment));
    }
    if (booking.payment_status === "Cancelled") {
      return res.status(409).render("error", { title: "Booking cancelled", status: 409, message: "This booking was cancelled and can't be paid." });
    }
    res.render("payment", {
      title: "Checkout",
      booking,
      destination: booking.destination_id,
      gateway: razorpayConfigured() ? "razorpay" : "demo",
      razorpayKeyId: razorpayConfigured() ? process.env.RAZORPAY_KEY_ID : null,
    });
  } catch (error) {
    console.error("Error loading payment page:", error);
    res.status(500).send("Internal Server Error.");
  }
});

// POST /payment/order  - create a Razorpay order for a booking
router.post("/order", ensureAuthenticated, async (req, res) => {
  try {
    if (!razorpayConfigured()) return res.status(400).json({ success: false, message: "Online payments are not enabled." });
    const booking = await findOwnBooking(req.body.booking_id, req.user.username);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found." });
    if (booking.payment_status !== "Pending") return res.status(409).json({ success: false, message: "This booking is not awaiting payment." });

    const order = await razorpay().orders.create({
      amount: Math.round(booking.amount_paid * 100),
      currency: "INR",
      receipt: String(booking._id),
      notes: { booking_id: String(booking._id), username: req.user.username },
    });
    booking.gateway_order_id = order.id;
    await booking.save();

    res.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      name: "Wanderlust",
      description: `Trip to ${booking.destination_id.name}`,
      prefill: { name: req.user.username, email: req.user.email },
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(502).json({ success: false, message: "Could not start the payment. Please try again." });
  }
});

// POST /payment/verify  - confirm a Razorpay payment after checkout
router.post("/verify", ensureAuthenticated, async (req, res) => {
  try {
    if (!razorpayConfigured()) return res.status(400).json({ success: false, message: "Online payments are not enabled." });
    const { booking_id, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const booking = await findOwnBooking(booking_id, req.user.username);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found." });

    const valid =
      razorpay_order_id &&
      razorpay_payment_id &&
      razorpay_signature &&
      booking.gateway_order_id === razorpay_order_id &&
      verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!valid) return res.status(400).json({ success: false, message: "Payment verification failed." });

    const payment = await finalizePayment(booking, req.user.username, "Razorpay", {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
    res.json({ success: true, redirectUrl: successUrl(payment) });
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
});

// POST /payment/complete  - demo checkout (only when Razorpay is not configured)
router.post("/complete", ensureAuthenticated, async (req, res) => {
  try {
    if (razorpayConfigured()) {
      return res.status(400).json({ success: false, message: "Use the online checkout to pay for this booking." });
    }
    const { booking_id } = req.body;
    if (!booking_id) return res.status(400).json({ success: false, message: "Missing required fields." });

    const booking = await findOwnBooking(booking_id, req.user.username);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found." });
    if (booking.payment_status === "Cancelled") return res.status(409).json({ success: false, message: "This booking was cancelled." });

    const payment = await finalizePayment(booking, req.user.username, "Demo");
    res.json({ success: true, redirectUrl: successUrl(payment) });
  } catch (error) {
    console.error("Error processing payment:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
});

// Loads a completed payment of the logged-in user with its booking and destination.
const loadReceipt = async (transactionId, username) => {
  if (!transactionId) return null;
  const payment = await Payment.findOne({ transaction_id: String(transactionId), username });
  if (!payment) return null;
  const booking = await Booking.findById(payment.booking_id).populate("destination_id");
  if (!booking) return null;
  return {
    username,
    transactionId: payment.transaction_id,
    bookingId: booking._id,
    destination: booking.destination_id ? booking.destination_id.name : "Destination",
    visitDate: booking.visit_date.toDateString(),
    hotelPrice: formatINR(booking.hotel_price),
    flightPrice: formatINR(booking.flight_price),
    totalAmount: formatINR(payment.amount),
    paymentMethod: payment.payment_method === "Demo" ? "Demo payment (no charge)" : payment.payment_method,
    date: payment.timestamp.toDateString(),
  };
};

// GET /payment/payment-success?transactionId=...
router.get("/payment-success", ensureAuthenticated, async (req, res) => {
  try {
    const receipt = await loadReceipt(req.query.transactionId, req.user.username);
    if (!receipt) {
      return res.status(404).render("error", { title: "Payment not found", status: 404, message: "We couldn't find that payment on your account." });
    }
    res.render("payment-success", { title: "Booking confirmed", ...receipt });
  } catch (error) {
    console.error("Error processing payment success page:", error);
    res.status(500).send("Internal server error.");
  }
});

// POST /payment/download-pdf  { transactionId }  - PDF receipt built from stored data
router.post("/download-pdf", ensureAuthenticated, async (req, res) => {
  try {
    const receipt = await loadReceipt(req.body.transactionId, req.user.username);
    if (!receipt) return res.status(404).send("Booking or Payment not found.");

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader("Content-disposition", "attachment; filename=booking-details.pdf");
    res.setHeader("Content-type", "application/pdf");
    doc.pipe(res);

    // PDFKit's built-in fonts have no rupee sign, so amounts use "INR".
    doc.fontSize(22).text("Wanderlust", { align: "center" });
    doc.fontSize(14).text("Booking Confirmation", { align: "center" });
    doc.moveDown(1.5);
    const rows = [
      ["Traveller", receipt.username],
      ["Transaction ID", receipt.transactionId],
      ["Payment date", receipt.date],
      ["Booking ID", String(receipt.bookingId)],
      ["Destination", receipt.destination],
      ["Travel date", receipt.visitDate],
      ["Hotel", `INR ${receipt.hotelPrice}`],
      ["Flight", `INR ${receipt.flightPrice}`],
      ["Total paid", `INR ${receipt.totalAmount}`],
      ["Payment method", receipt.paymentMethod],
    ];
    doc.fontSize(12);
    for (const [k, v] of rows) doc.font("Helvetica-Bold").text(`${k}: `, { continued: true }).font("Helvetica").text(v);
    doc.moveDown(2);
    doc.fontSize(9).fillColor("#666").text("Thank you for travelling with Wanderlust.", { align: "center" });
    doc.end();
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF.");
  }
});

// GET /payment/history
router.get("/history", ensureAuthenticated, async (req, res) => {
  try {
    const username = req.user.username;
    const payments = await Payment.find({ username })
      .populate({ path: "booking_id", populate: { path: "destination_id" } })
      .sort({ timestamp: -1 });
    res.render("payment-history", { title: "Payment history", payments, username });
  } catch (error) {
    console.error("Error fetching payment history:", error);
    res.status(500).send("Internal server error.");
  }
});

module.exports = router;
module.exports.finalizePayment = finalizePayment;
// Tests replace the Razorpay client with a stub.
module.exports._setRazorpayClient = (client) => {
  razorpayClient = client;
};
