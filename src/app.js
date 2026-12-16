// Express application: middleware, routes and error handling.
// src/server.js connects to MongoDB and starts listening.
const path = require("path");
const express = require("express");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const mongoose = require("mongoose");

const Destination = require("./models/Destination");
const { isAdmin } = require("./middleware/auth");
const { seo, jsonLd } = require("./middleware/seo");

const isProduction = process.env.NODE_ENV === "production";

const app = express();

// Behind Render/Heroku/Nginx the original protocol arrives in X-Forwarded-Proto;
// trusting the first proxy lets secure cookies work over HTTPS.
app.set("trust proxy", 1);
app.disable("x-powered-by");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/healthz", (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ status: dbUp ? "ok" : "degraded", db: dbUp ? "up" : "down" });
});

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(express.static(path.join(__dirname, "..", "public"), { maxAge: isProduction ? "7d" : 0 }));

// Sessions share mongoose's connection, so there is exactly one MongoDB client.
app.use(
  session({
    name: "connect.sid",
    secret: process.env.SESSION_SECRET || "dev-only-session-secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      clientPromise: new Promise((resolve) => {
        if (mongoose.connection.readyState === 1) return resolve(mongoose.connection.getClient());
        mongoose.connection.once("open", () => resolve(mongoose.connection.getClient()));
      }),
      collectionName: "sessions",
      ttl: 60 * 60 * 24 * 7,
    }),
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: isProduction,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

// Make the logged-in user available to every template.
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.isAdmin = isAdmin(req.session.user);
  // Optional companion apps linked from the dashboard; hidden when not configured.
  res.locals.externalTools = { chatbot: process.env.CHATBOT_URL || "", translator: process.env.TRANSLATOR_URL || "" };
  next();
});
app.use(seo);

if (!isProduction) {
  app.get("/session-check", (req, res) => res.json({ loggedIn: !!req.session.user, user: req.session.user || null }));
}

// Home
app.get("/", async (req, res, next) => {
  try {
    const [featured, topRated, all] = await Promise.all([
      Destination.find({ featured: true }).select("-ratings").lean(),
      Destination.find({ averageRating: { $gt: 0 } }).sort({ averageRating: -1 }).limit(3).select("-ratings").lean(),
      Destination.find().select("name location.city location.country").sort({ name: 1 }).lean(),
    ]);
    const featuredDestinations = featured.length ? featured : await Destination.find().limit(6).select("-ratings").lean();
    const base = res.locals.siteUrl;
    const structuredData = [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Wanderlust",
        url: `${base}/`,
        description: "Personalised travel destination recommendations based on budget, interests and season.",
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Featured destinations",
        itemListElement: featuredDestinations.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${base}/destinations/${d._id}`,
          name: d.name,
        })),
      },
    ];
    res.render("index", {
      title: "Wanderlust: travel destinations picked for you",
      seoDescription: `Tell Wanderlust your budget, interests and travel dates and get destination suggestions from ${all.length} places in India and around the world. Save favourites, book and review trips.`,
      seoImage: featuredDestinations[0] && featuredDestinations[0].image,
      seoJsonLd: jsonLd(structuredData),
      featuredDestinations,
      topRated,
      allDestinations: all,
      destinationCount: all.length,
    });
  } catch (error) {
    next(error);
  }
});

// Routes
app.use("/", require("./routes/seo"));
app.use("/", require("./routes/recommendations"));
app.use("/", require("./routes/auth"));
app.use("/", require("./routes/account"));
app.use("/", require("./routes/searchHistory"));
app.use("/booking", require("./routes/booking"));
app.use("/payment", require("./routes/payment"));
app.use("/visited", require("./routes/visited"));
app.use("/destinations", require("./routes/destinations"));
app.use("/api/destinations", require("./routes/destinations"));
app.use("/", require("./routes/favorites"));
app.use("/favorite", require("./routes/favorite"));
app.use("/friends", require("./routes/friends"));
app.use("/", require("./routes/message"));
app.use("/messages", require("./routes/messages"));
app.use("/", require("./routes/rating"));
app.use("/", require("./routes/reservations"));
app.use("/api/reservations", require("./routes/reservations"));
app.use("/", require("./routes/images"));

// Old links and the singular form of the detail URL
app.get("/destination/:id", (req, res) => res.redirect(301, `/destinations/${encodeURIComponent(req.params.id)}`));
app.get(["/explore", "/search", "/bookings/new"], (req, res) => {
  const q = typeof req.query.q === "string" && req.query.q.trim() ? `?q=${encodeURIComponent(req.query.q.trim())}` : "";
  res.redirect(`/dashboard${q}`);
});
app.get("/payment-success", (req, res) => res.redirect("/payment/history"));

// 404
app.use((req, res) => {
  if (req.accepts(["html", "json"]) === "json") return res.status(404).json({ success: false, error: "Not found" });
  res.status(404).render("error", { title: "Page not found", status: 404, message: "We couldn't find the page you were looking for." });
});

// Errors
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  const status = err.status || err.statusCode || 500;
  if (res.headersSent) return;
  if (req.accepts(["html", "json"]) === "json") return res.status(status).json({ success: false, error: "Something went wrong" });
  res.status(status).render("error", { title: "Something went wrong", status, message: "Something went wrong on our side. Please try again." });
});

module.exports = app;
