// Account settings: edit profile, change password, delete account.
const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const User = require("../models/User");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");
const Reservation = require("../models/Reservation");
const VisitedPlaces = require("../models/Visited");
const Preference = require("../models/Preference");
const Message = require("../models/message");
const SearchHistory = require("../models/SearchHistory");
const Destination = require("../models/Destination");
const { ensureAuthenticated } = require("../middleware/auth");

const USERNAME_RE = /^[A-Za-z0-9_.-]{3,30}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Many collections key records by username; keep them in step on rename.
const renameUsernameEverywhere = async (from, to) => {
  await Promise.all([
    Booking.updateMany({ username: from }, { $set: { username: to } }),
    Payment.updateMany({ username: from }, { $set: { username: to } }),
    Reservation.updateMany({ username: from }, { $set: { username: to } }),
    VisitedPlaces.updateMany({ username: from }, { $set: { username: to } }),
    Preference.updateMany({ user: from }, { $set: { user: to } }),
    Message.updateMany({ senderName: from }, { $set: { senderName: to } }),
    Message.updateMany({ receiverName: from }, { $set: { receiverName: to } }),
    Destination.updateMany(
      { "ratings.user": from },
      { $set: { "ratings.$[r].user": to } },
      { arrayFilters: [{ "r.user": from }] }
    ),
  ]);
};

router.get("/edit-account", ensureAuthenticated, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("username email").lean();
    if (!user) return req.session.destroy(() => res.redirect("/login"));
    res.render("edit-account", { title: "Edit account", account: user });
  } catch (err) {
    next(err);
  }
});

router.get("/edit/get-user", ensureAuthenticated, (req, res) => {
  res.json({ username: req.user.username, email: req.user.email });
});

router.post("/edit/update-account", ensureAuthenticated, async (req, res) => {
  try {
    const username = (req.body.username || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const { password, currentPassword } = req.body;

    if (!USERNAME_RE.test(username)) {
      return res.status(400).json({ error: "Username must be 3-30 characters: letters, numbers, dot, dash or underscore." });
    }
    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
    if (password && password.length < 6) return res.status(400).json({ error: "New password must be at least 6 characters." });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (password) {
      if (!currentPassword || !(await bcrypt.compare(currentPassword, user.password))) {
        return res.status(400).json({ error: "Enter your current password to set a new one." });
      }
    }

    const [emailTaken, usernameTaken] = await Promise.all([
      User.findOne({ email, _id: { $ne: user._id } }),
      User.findOne({ username, _id: { $ne: user._id } }),
    ]);
    if (emailTaken) return res.status(400).json({ error: "Email already in use." });
    if (usernameTaken) return res.status(400).json({ error: "Username already taken." });

    const oldUsername = user.username;
    user.email = email;
    user.username = username;
    if (password) user.password = await bcrypt.hash(password, 10);
    await user.save();

    if (oldUsername !== username) await renameUsernameEverywhere(oldUsername, username);

    req.session.user.email = user.email;
    req.session.user.username = user.username;
    res.json({ success: true, message: "Account updated successfully!" });
  } catch (err) {
    console.error("Error updating account:", err);
    res.status(500).json({ error: "Server error. Try again." });
  }
});

router.get("/delete-account", ensureAuthenticated, (req, res) => {
  res.render("delete-account", { title: "Delete account" });
});

const deleteAccount = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    const { username } = user;

    await Promise.all([
      Booking.deleteMany({ username }),
      Payment.deleteMany({ username }),
      Reservation.deleteMany({ username }),
      VisitedPlaces.deleteMany({ username }),
      Preference.deleteMany({ user: username }),
      Message.deleteMany({ $or: [{ senderName: username }, { receiverName: username }] }),
      SearchHistory.deleteMany({ user: user._id }),
    ]);
    // Reviews stay so destination ratings remain meaningful, but they no longer name the user.
    await Destination.updateMany(
      { "ratings.user": username },
      { $set: { "ratings.$[r].user": "former traveller" } },
      { arrayFilters: [{ "r.user": username }] }
    );
    await User.deleteOne({ _id: user._id });

    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ success: true, message: "Your account has been deleted.", redirectUrl: "/" });
    });
  } catch (err) {
    console.error("Error deleting account:", err);
    res.status(500).json({ error: "Server error. Try again." });
  }
};

router.delete("/delete-account", ensureAuthenticated, deleteAccount);
router.delete("/edit/delete-account", ensureAuthenticated, deleteAccount);

module.exports = router;
