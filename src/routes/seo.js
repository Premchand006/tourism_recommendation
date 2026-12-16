const express = require("express");
const Destination = require("../models/Destination");
const { siteUrl } = require("../middleware/seo");

const router = express.Router();

const xmlEscape = (value) =>
  String(value).replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);

router.get("/robots.txt", (req, res) => {
  res.type("text/plain").send(
    ["User-agent: *", "Allow: /", "Disallow: /api/", "", `Sitemap: ${siteUrl(req)}/sitemap.xml`, ""].join("\n")
  );
});

router.get("/sitemap.xml", async (req, res, next) => {
  try {
    const base = siteUrl(req);
    const destinations = await Destination.find().select("name image").sort({ name: 1 }).lean();
    const urls = [`  <url>\n    <loc>${xmlEscape(base + "/")}</loc>\n  </url>`];
    for (const d of destinations) {
      const image = d.image && /^https?:\/\//.test(d.image)
        ? `\n    <image:image>\n      <image:loc>${xmlEscape(d.image)}</image:loc>\n    </image:image>`
        : "";
      urls.push(`  <url>\n    <loc>${xmlEscape(`${base}/destinations/${d._id}`)}</loc>${image}\n  </url>`);
    }
    res.type("application/xml").send(
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
        urls.join("\n") +
        "\n</urlset>\n"
    );
  } catch (error) {
    next(error);
  }
});

module.exports = router;
