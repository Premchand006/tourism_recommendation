const mongoose = require("mongoose");
const Preference = require("../src/models/Preference");
const User = require("../src/models/User"); // Ensure user exists before assigning preferences
const connectDB = require("../src/config/db");
require("dotenv").config();
const seedPreferences = async () => {
  try {
    await connectDB();

    // Clear existing preferences
    await Preference.deleteMany({ user: process.argv[2] || "harinikrishna" });
    console.log("✅ Existing preferences cleared");

    // Find a user to associate preferences (Replace with actual username)
    // Pass the username as an argument: node data/preferences.js <username>
    const username = process.argv[2] || "harinikrishna";
    const user = await User.findOne({ username });

    if (!user) {
      console.error("❌ User not found! Make sure a user exists before adding preferences.");
      mongoose.disconnect();
      return;
    }

    // Create a new preferences document
    const preference = new Preference({
      user: user.username, // Store username instead of ObjectId
      categories: ["beach", "mountain"],
      budget: "low",
      preferredSeasons: ["spring", "summer"],
      preferredActivities: ["hiking"],
    });

    await preference.save();
    console.log("✅ Preferences added to the database");

    mongoose.disconnect();
  } catch (error) {
    console.error(`🔥 Error seeding preferences: ${error.message}`);
    process.exit(1);
  }
};

seedPreferences();
