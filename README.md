# Wanderlust

Wanderlust is a travel recommendation web app. You tell it what kind of trips you like, your budget and when you want to travel, and it ranks 41 destinations in India and abroad by how well they fit. From there you can save places, book a trip, pay for it, download a receipt, review the place afterwards and share it with friends on the site.

It is a server-rendered Node.js app (Express, EJS and MongoDB). It started as a final-year project and has since been cleaned up to run as a small production service.

![Wanderlust landing page](docs/screenshots/home.jpg)

## What you can do

- Save your travel preferences and get a ranked list of destinations with a match score and the reasons for each match.
- Browse and search the catalogue on the dashboard, filter by category, budget, season and activity, and see similar places on each destination page.
- Keep favourites and a search history you can rerun or share.
- Book a stay. Hotel and flight options on the booking page are generated sample data, not live prices.
- Pay through Razorpay, or through a built-in demo checkout when no Razorpay keys are set. Each payment gives you a PDF receipt, a reservation you can reschedule or cancel, and an entry in your payment history.
- Rate and review places you have visited, with an optional photo.
- Send a destination to another user and read what others have sent you.
- Edit or delete your account, or reset a forgotten password with a code sent by email.

## How the recommendations work

The engine lives in [src/services/recommendationEngine.js](src/services/recommendationEngine.js). It builds a taste profile for each user from two sources:

| Signal | Where it comes from | Weight |
| --- | --- | --- |
| Stated preferences | categories, budget, seasons and activities saved on `/recommendations` | 1.0 per tag |
| Behaviour | places the user saved, visited or rated 4 stars or more | 0.6 in total, split across those places |

A place rated below 4 stars is treated as a dislike and does not feed the profile, unless it is also a favourite.

Every destination is then scored on how much of the profile it covers in each facet:

| Facet | Weight |
| --- | --- |
| Category | 3 |
| Activities | 2 |
| Budget | 2 |
| Season | 1.5 |
| Average community rating | 1.5 |

If the user has said nothing about a facet, that facet scores half marks for every destination, so it neither helps nor hurts. The total is scaled to a 0 to 100 match score. Places the user has already visited are left out. A new user with no preferences and no history gets the catalogue sorted by rating.

"Similar destinations" on a detail page uses a separate score: Jaccard overlap of categories, activities and seasons, plus a bonus for the same budget level and for being in the same country group.

## Screenshots

| Recommendations | Dashboard |
| --- | --- |
| ![Recommendations ranked by match score](docs/screenshots/recommendations.jpg) | ![Dashboard with search and favourites](docs/screenshots/dashboard.jpg) |
| Destination page | Checkout (demo mode) |
| ![Destination page for Paris](docs/screenshots/destination.jpg) | ![Checkout page in demo mode](docs/screenshots/checkout.jpg) |

## Running it locally

You need Node.js 20 or newer and a MongoDB database. A local `mongod` works, and so does a free MongoDB Atlas cluster.

```bash
git clone https://github.com/Premchand006/tourism_recommendation.git
cd tourism_recommendation
npm install
cp .env.example .env   # then set MONGO_URI
npm run dev
```

Open http://localhost:3000. On first start the app sees an empty database and loads the destination catalogue by itself. To reload the catalogue later, run `npm run seed`.

The scripts in [scripts/](scripts/) add a few sample users, preferences and visited places if you want data to click through.

## Configuration

All settings come from environment variables. [.env.example](.env.example) lists them with comments.

| Variable | Needed | What it does |
| --- | --- | --- |
| `MONGO_URI` | yes | MongoDB connection string |
| `SESSION_SECRET` | in production | signs the session cookie; the app refuses to start in production without it |
| `SITE_URL` | recommended | public address, used for canonical links, `robots.txt` and `sitemap.xml` |
| `EMAIL`, `EMAIL_PASSWORD` | no | Gmail address and app password for password-reset codes and payment emails. Without them, password reset is switched off and payments skip the email. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | no | turn on real Razorpay checkout. Without them the app uses the demo checkout. |
| `ADMIN_USERS` | no | comma-separated usernames allowed to add, edit and delete destinations |
| `CHATBOT_URL`, `TRANSLATOR_URL` | no | links to companion apps shown on the dashboard. They are separate projects and are hidden when unset. |
| `PORT` | no | defaults to 3000 |

## Deploying

GitHub Pages only serves static files, so it cannot run this app: it needs a Node server and a database. The repository includes a [render.yaml](render.yaml) Blueprint for [Render](https://render.com), which has a free tier for web services.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Premchand006/tourism_recommendation)

1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas). Add a database user and allow access from `0.0.0.0/0`, since Render's free tier has no fixed outbound IP. Copy the connection string and add a database name to it, for example `.../wanderlust?retryWrites=true&w=majority`.
2. In Render, choose New, then Blueprint, and pick this repository.
3. Paste the connection string into `MONGO_URI` when asked. Render generates `SESSION_SECRET` itself. Fill in the optional variables you want, or leave them empty.
4. Once the service is live, set `SITE_URL` to its address (for example `https://wanderlust.onrender.com`) and redeploy.

Render checks `/healthz` to decide whether a deploy is healthy. Free services sleep after about 15 minutes without traffic, so the first request after a quiet spell takes a few seconds.

## Tests

```bash
npm test
npm run lint
```

The tests run against an in-memory MongoDB (mongodb-memory-server), so they need no database of their own. They drive the real app over HTTP: signing up, searching, saving favourites, booking, paying through both the demo and a stubbed Razorpay, reviewing, sharing, and the SEO endpoints. GitHub Actions runs lint and tests on Node 20 and 22 for every push and pull request.

## Project layout

```
src/
  app.js            Express app: middleware, routes, error pages
  server.js         connects to MongoDB, seeds an empty catalogue, starts listening
  config/           database, mailer and upload settings
  data/             destination catalogue and the seed script
  middleware/       login and admin guards, SEO helpers
  models/           Mongoose models
  routes/           one router per area (auth, booking, payment, ...)
  services/         recommendation engine
  views/            EJS templates
public/             CSS, client scripts, icons
scripts/            optional sample data
test/               Mocha and Supertest suites
docs/               image credits and screenshots
```

## Search engines

The landing page and the 41 destination pages are the only public content, so they are the only pages offered for indexing. They carry a meta description, a canonical link, Open Graph tags and JSON-LD (`WebSite` and `ItemList` on the home page, `TouristDestination` and `BreadcrumbList` on each destination). `/sitemap.xml` lists them with their main photo. Every other page sends `X-Robots-Tag: noindex`.

## Photo credits

Destination photos come from Wikimedia Commons and are used under their Creative Commons or public domain licences. [docs/IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md) lists the author and licence of each one.
