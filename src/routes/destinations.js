// Mounted at /destinations (pages) and /api/destinations (JSON).
const express = require("express");
const { jsonLd } = require("../middleware/seo");
const mongoose = require("mongoose");
const router = express.Router();
const Destination = require("../models/Destination");
const User = require("../models/User");
const { ensureAdmin } = require("../middleware/auth");
const { recordSearch } = require("./searchHistory");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const favoriteIdsFor = async (sessionUser) => {
  if (!sessionUser) return new Set();
  const me = await User.findById(sessionUser.id).select("favorites").lean();
  return new Set(((me && me.favorites) || []).map(String));
};

// GET / - all destinations
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json(destinations);
  } catch (error) {
    console.error("Error fetching destinations:", error);
    res.status(500).json({ error: "Failed to fetch destinations" });
  }
});

// GET /featured - destinations for the home page
router.get("/featured", async (req, res) => {
  try {
    let featured = await Destination.find({ featured: true }).select("-ratings");
    if (!featured.length) featured = await Destination.find().limit(6).select("-ratings");
    res.json(featured);
  } catch (error) {
    console.error("Error fetching featured destinations:", error);
    res.status(500).json({ error: "Failed to fetch featured destinations" });
  }
});

// GET /nearby?lat=&lng=&maxDistance= (metres)
router.get("/nearby", async (req, res) => {
  try {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return res.status(400).json({ message: "Latitude and longitude are required" });
    }
    const maxDistance = Math.min(parseInt(req.query.maxDistance, 10) || 10000, 20000000);

    const nearbyDestinations = await Destination.find({
      "location.coordinates": {
        $near: { $geometry: { type: "Point", coordinates: [lng, lat] }, $maxDistance: maxDistance },
      },
    })
      .select("-ratings")
      .limit(10);

    res.status(200).json({ message: "Nearby destinations fetched successfully", data: nearbyDestinations });
  } catch (error) {
    console.error("Error fetching nearby destinations:", error.message);
    res.status(500).json({ message: "Failed to fetch nearby destinations", error: error.message });
  }
});

function summarise(text, max = 155) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ") > 80 ? cut.lastIndexOf(" ") : cut.length).replace(/[,.;:]$/, "") + "…";
}

const listOf = (items) => {
  const words = (items || []).map((w) => String(w).replace(/_/g, " "));
  return words.length > 1 ? `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}` : words.join("");
};

function describe(destination, place) {
  const parts = [String(destination.description || "").trim().replace(/([^.!?])$/, "$1.")];
  if (destination.bestSeasons && destination.bestSeasons.length) parts.push(`Best time to visit ${place}: ${listOf(destination.bestSeasons)}.`);
  if (destination.category && destination.category.length) parts.push(`Good for ${listOf(destination.category)} trips.`);
  return parts.join(" ");
}

function detailSeo(destination, base) {
  const { city, country } = destination.location || {};
  const place = [destination.name, country].filter(Boolean).join(", ");
  const url = `${base}/destinations/${destination._id}`;
  const [lng, lat] = (destination.location && destination.location.coordinates && destination.location.coordinates.coordinates) || [];
  const images = [destination.image, ...(destination.images || [])].filter((src) => /^https?:\/\//.test(src || ""));
  const placeLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.description,
    url,
    image: images.slice(0, 5),
    address: { "@type": "PostalAddress", addressLocality: city, addressCountry: country },
  };
  if (typeof lat === "number" && typeof lng === "number" && (lat || lng)) {
    placeLd.geo = { "@type": "GeoCoordinates", latitude: lat, longitude: lng };
  }
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: destination.name, item: url },
    ],
  };
  return {
    seoTitle: `${place}: travel guide and best time to visit | Wanderlust`,
    seoDescription: summarise(describe(destination, place)),
    seoImage: images[0] || "",
    seoType: "article",
    seoJsonLd: jsonLd([placeLd, breadcrumbs]),
  };
}

// GET /:id - detail page, or JSON for XHR / API callers
router.get("/:id", async (req, res) => {
  const wantsJson = req.xhr || req.baseUrl.startsWith("/api/") || req.accepts(["html", "json"]) === "json";
  try {
    const destination = mongoose.isValidObjectId(req.params.id) ? await Destination.findById(req.params.id) : null;
    if (!destination) {
      if (wantsJson) return res.status(404).json({ error: "Destination not found" });
      return res.status(404).render("error", {
        title: "Destination not found",
        status: 404,
        message: "That destination doesn't exist or has been removed.",
      });
    }
    if (wantsJson) return res.json(destination);
    const favorites = await favoriteIdsFor(req.session && req.session.user);
    res.render("destination-detail", {
      destination,
      title: destination.name,
      isFavorited: favorites.has(String(destination._id)),
      ...detailSeo(destination, res.locals.siteUrl),
    });
  } catch (error) {
    console.error("Error fetching destination:", error);
    res.status(500).json({ error: "Failed to fetch destination" });
  }
});

// POST /filter - search + facet filters
router.post("/filter", async (req, res) => {
  try {
    const { searchQuery, category, budget, season, activity } = req.body;
    const filterCriteria = {};

    if (typeof searchQuery === "string" && searchQuery.trim()) {
      const rx = { $regex: escapeRegex(searchQuery.trim().slice(0, 100)), $options: "i" };
      filterCriteria.$or = [{ name: rx }, { "location.city": rx }, { "location.country": rx }];
    }
    if (category && category !== "any") filterCriteria.category = String(category);
    if (budget && budget !== "any") filterCriteria.budget = String(budget);
    if (season && season !== "any") filterCriteria.bestSeasons = String(season);
    if (activity && activity !== "any") filterCriteria.preferredActivities = String(activity);

    const sessionUser = req.session && req.session.user;
    const [found, favorites] = await Promise.all([
      Destination.find(filterCriteria).select("-ratings").lean(),
      favoriteIdsFor(sessionUser),
    ]);
    const destinations = found.map((d) => ({ ...d, isFavorited: favorites.has(String(d._id)) }));

    if (sessionUser) recordSearch(sessionUser.id, req.body, destinations.length);

    res.json({ success: true, destinations });
  } catch (error) {
    console.error("Error filtering destinations:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

// Catalogue management: admins only (usernames in ADMIN_USERS).
router.post("/", ensureAdmin, async (req, res) => {
  try {
    const newDestination = new Destination(req.body);
    await newDestination.save();
    res.status(201).json(newDestination);
  } catch (error) {
    console.error("Error adding destination:", error);
    const status = error.name === "ValidationError" ? 400 : 500;
    res.status(status).json({ error: "Failed to add destination" });
  }
});

router.put("/:id", ensureAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: "Destination not found" });
    const updatedDestination = await Destination.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updatedDestination) return res.status(404).json({ error: "Destination not found" });
    res.json(updatedDestination);
  } catch (error) {
    console.error("Error updating destination:", error);
    const status = error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
    res.status(status).json({ error: "Failed to update destination" });
  }
});

router.delete("/:id", ensureAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: "Destination not found" });
    const deletedDestination = await Destination.findByIdAndDelete(req.params.id);
    if (!deletedDestination) return res.status(404).json({ error: "Destination not found" });
    res.json({ message: "Destination deleted successfully" });
  } catch (error) {
    console.error("Error deleting destination:", error);
    res.status(500).json({ error: "Failed to delete destination" });
  }
});

module.exports = router;
