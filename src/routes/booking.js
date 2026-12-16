// Mounted at /booking.
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Destination = require("../models/Destination");
const { ensureAuthenticated } = require("../middleware/auth");

// Highest price accepted for one hotel or flight quote (INR).
const MAX_QUOTE_INR = 1000000;

const renderBookingPage = async (req, res) => {
  try {
    const destinationName = req.query.destination_name;
    if (!destinationName) {
      return res.status(400).render("error", {
        title: "No destination chosen",
        status: 400,
        message: "Pick a destination first, then choose Book Now.",
      });
    }
    const destination = await Destination.findOne({ name: String(destinationName) });
    if (!destination) {
      return res.status(404).render("error", { title: "Destination not found", status: 404, message: "That destination doesn't exist." });
    }
    res.render("booking", { destination, title: `Book ${destination.name}` });
  } catch (error) {
    console.error("Error fetching destination:", error);
    res.status(500).send("Server error");
  }
};

// /booking?destination_name=... and the older /booking/booking?destination_name=...
router.get("/", ensureAuthenticated, renderBookingPage);
router.get("/booking", ensureAuthenticated, renderBookingPage);

const parsePrice = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= MAX_QUOTE_INR ? Math.round(n * 100) / 100 : NaN;
};

// POST /booking/submit-booking: create a pending booking, then pay for it on /payment.
router.post("/submit-booking", ensureAuthenticated, async (req, res) => {
  try {
    const username = req.user.username;
    const { destination_name, visit_date, amount_paid } = req.body;

    if (!destination_name || !visit_date || amount_paid === undefined || amount_paid === "") {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const visitDate = new Date(visit_date);
    if (Number.isNaN(visitDate.getTime())) {
      return res.status(400).json({ success: false, message: "Invalid travel date" });
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (visitDate < today) {
      return res.status(400).json({ success: false, message: "Travel date can't be in the past" });
    }

    const destination = await Destination.findOne({ name: String(destination_name) });
    if (!destination) {
      return res.status(400).json({ success: false, message: "Destination not found" });
    }

    const hotelPrice = parsePrice(req.body.hotel_price || 0);
    const flightPrice = parsePrice(req.body.flight_price || 0);
    if (Number.isNaN(hotelPrice) || Number.isNaN(flightPrice)) {
      return res.status(400).json({ success: false, message: "Invalid hotel or flight price" });
    }
    const expectedTotal = Math.round((hotelPrice + flightPrice) * 100) / 100;
    if (expectedTotal <= 0) {
      return res.status(400).json({ success: false, message: "Select a hotel or a flight first" });
    }
    if (Math.abs(Number(amount_paid) - expectedTotal) > 0.01) {
      return res.status(400).json({
        success: false,
        message: `Incorrect total amount. Expected: ${expectedTotal}, Received: ${amount_paid}`,
      });
    }

    const booking = await Booking.create({
      username,
      destination_id: destination._id,
      visit_date: visitDate,
      amount_paid: expectedTotal,
      hotel_price: hotelPrice,
      flight_price: flightPrice,
      payment_status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Booking created. Complete the payment to confirm it.",
      redirect: `/payment?booking_id=${booking._id}`,
    });
  } catch (error) {
    console.error("Error processing booking:", error);
    res.status(500).json({ success: false, message: "Error processing booking. Please try again." });
  }
});

module.exports = router;
