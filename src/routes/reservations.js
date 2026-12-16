// Mounted at / and /api/reservations.
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Reservation = require("../models/Reservation");
const Booking = require("../models/Booking");
const { ensureAuthenticated } = require("../middleware/auth");

const findForUser = (username) =>
  Reservation.find({ username })
    .populate("destination_id", "name image location")
    .populate("booking_id")
    .sort({ visit_date: 1 })
    .lean();

// Reservations page
router.get("/reservations", ensureAuthenticated, async (req, res) => {
  try {
    const reservations = await findForUser(req.user.username);
    res.render("reservations", { reservations, title: "My Reservations" });
  } catch (error) {
    console.error("Error fetching reservations:", error);
    res.render("reservations", { reservations: [], error: "Server error", title: "My Reservations" });
  }
});

// JSON list (used by the dashboard calendar)
router.get("/user-reservations", ensureAuthenticated, async (req, res) => {
  try {
    res.json(await findForUser(req.user.username));
  } catch (error) {
    console.error("Error fetching reservations:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Reschedule
router.put("/api/reservations/update-date/:reservationId", ensureAuthenticated, async (req, res) => {
  try {
    const { reservationId } = req.params;
    const visitDate = new Date(req.body.visit_date);

    if (!req.body.visit_date || Number.isNaN(visitDate.getTime())) {
      return res.status(400).json({ error: "Visit date is required" });
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (visitDate < today) return res.status(400).json({ error: "The new date can't be in the past" });
    if (!mongoose.isValidObjectId(reservationId)) return res.status(404).json({ error: "Reservation not found" });

    const reservation = await Reservation.findOneAndUpdate(
      { _id: reservationId, username: req.user.username },
      { visit_date: visitDate },
      { returnDocument: "after" }
    );
    if (!reservation) return res.status(404).json({ error: "Reservation not found" });

    await Booking.updateOne({ _id: reservation.booking_id }, { visit_date: visitDate });
    res.json({ success: true, reservation });
  } catch (error) {
    console.error("Error updating reservation:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Cancel
router.delete("/api/reservations/cancel/:reservationId", ensureAuthenticated, async (req, res) => {
  try {
    const { reservationId } = req.params;
    if (!mongoose.isValidObjectId(reservationId)) return res.status(404).json({ error: "Reservation not found" });

    const reservation = await Reservation.findOneAndDelete({ _id: reservationId, username: req.user.username });
    if (!reservation) return res.status(404).json({ error: "Reservation not found" });

    await Booking.updateOne({ _id: reservation.booking_id }, { payment_status: "Cancelled" });
    res.json({ success: true, message: "Reservation cancelled successfully" });
  } catch (error) {
    console.error("Error cancelling reservation:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
