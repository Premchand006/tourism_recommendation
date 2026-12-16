# Wanderlust — Tourism Recommendation System

A Node.js / Express / MongoDB web app that recommends travel destinations to each user, and lets them book, pay for, rate and share trips.

## Features

- **Personalised recommendations** (`/recommendations`): a hybrid content-based engine (see below) with a preferences form, match scores and the reason behind each match.
- **Similar destinations API**: `GET /api/recommendations/similar/:destinationId`.
- Destination browsing, filtering and nearby search (geospatial `$near`).
- Accounts: register and log in, edit or delete your account, and reset your password with an emailed OTP.
- Favourites, visited places, ratings and reviews with photo upload.
- Booking with hotel and flight quotes. Live hotel prices need an API key; otherwise mock data is used.
- Payments, reservations (reschedule or cancel), payment history and PDF receipts.
- Share destinations with other users, and see what they've shared with you.

## How recommendations work

`src/services/recommendationEngine.js` builds a weighted **taste profile** for the user from:

| Signal | Source | Weight |
| --- | --- | --- |
| Explicit preferences | categories, budget, seasons, activities saved on `/recommendations` | 1.0 per tag |
| Implicit behaviour | destinations the user favourited, visited, or rated 4★ or more | 0.6, spread across those destinations |

Each destination is scored on how much of the profile it covers in each facet, weighted as follows:

| Facet | Weight |
| --- | --- |
| Category | 3 |
| Activities | 2 |
| Budget | 2 |
| Season | 1.5 |
| Community rating | 1.5 |

A facet the user has expressed no interest in counts as neutral. The total is normalised to a **0–100 match score**. Places the user has already visited are left out. With no signals at all (cold start), destinations are ranked by rating.

## Getting started

Requirements: Node.js 18+ and a MongoDB instance (local or Atlas).

```bash
npm install
cp .env.example .env      # then fill in the values
npm run seed              # load the sample destination catalogue
npm start                 # http://localhost:3000
```

Use `npm run dev` for auto-reload while developing.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string (default `mongodb://localhost:27017/tourism-recommendation`) |
| `SESSION_SECRET` | Session signing secret |
| `PORT` | HTTP port (default 3000) |
| `EMAIL`, `EMAIL_PASSWORD` | Gmail account (app password) used for OTP and payment-confirmation emails |
| `MAKCORPS_API_KEY` | Optional hotel price API key; mock data is used without it |

## Tests and lint

```bash
npm test          # mocha + supertest against an in-memory MongoDB
npm run lint
```

The first test run downloads a MongoDB binary for `mongodb-memory-server`. CI runs lint and the test suite on Node 20 and 22 (`.github/workflows/ci.yml`).

## Project layout

```text
src/
  server.js      Express app and startup
  config/        DB connection, passport, multer upload config
  data/          destination seed script
  middleware/    auth guard
  models/        Mongoose models
  routes/        Express routers
  services/      recommendation engine
  views/         EJS templates
scripts/         sample users, preferences and visited places
public/          static assets
test/            mocha test suites
```

## Screenshots

![image](https://github.com/user-attachments/assets/6aa8eb04-d759-4122-8789-141bb586dfc4)
![image](https://github.com/user-attachments/assets/6a0c1917-63f2-4d4c-a1e2-1551febf5e2a)
![image](https://github.com/user-attachments/assets/a9fc28f7-8936-401e-a40f-b5d72a6cf1ee)
![image](https://github.com/user-attachments/assets/3098e1f4-77b5-4ad7-8a51-e6928b8dd00f)
![image](https://github.com/user-attachments/assets/f016f54e-ca87-4c9d-9a1a-17d1560f6fdd)
![image](https://github.com/user-attachments/assets/e0977647-8efb-4bbf-9420-f724ab7e92aa)
![image](https://github.com/user-attachments/assets/f9b6801b-f367-40c2-b6a1-3815ed7e5296)
