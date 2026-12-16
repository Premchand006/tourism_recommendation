// Search engine helpers: the public base URL, canonical links and an
// X-Robots-Tag header that keeps private pages out of the index.

// Only the landing page and destination pages are worth indexing. Everything
// else is either behind login or a form with no content of its own.
const INDEXABLE = [/^\/$/, /^\/destinations\/[a-f0-9]{24}$/i];

function siteUrl(req) {
  const configured = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");
  if (configured) return configured;
  return `${req.protocol}://${req.get("host")}`;
}

function isIndexable(path) {
  return INDEXABLE.some((rx) => rx.test(path));
}

function seo(req, res, next) {
  const base = siteUrl(req);
  res.locals.siteUrl = base;
  res.locals.canonicalUrl = base + (req.path === "/" ? "/" : req.path);
  if (!isIndexable(req.path)) res.set("X-Robots-Tag", "noindex");
  next();
}

// JSON for a <script type="application/ld+json"> block. Escaping "<" stops a
// value such as "</script>" from closing the tag early.
function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

module.exports = { seo, siteUrl, isIndexable, jsonLd };
