# ApplyLog

ApplyLog is a small MERN application for tracking internship applications. It replaces a scattered set of notes with one list: add a company and role, move the application through four statuses, and filter the list to see what needs attention. The seeded records are fictional.

## Run locally

Prerequisites: Node.js 22.12 or later and a running MongoDB instance. Docker is optional if MongoDB is already available.

```bash
npm ci
cp .env.example .env  # PowerShell: Copy-Item .env.example .env
docker compose up -d mongo   # skip if MongoDB is already running
npm run seed                 # optional; safe to repeat
npm run build
npm start
```

Open **http://127.0.0.1:3001**. For development, use `npm run dev` and open **http://127.0.0.1:5173**. Vite forwards `/api` to port 3001; if you change the API port for development, update the proxy too. Keep database credentials only in your local `.env`.

## How it works

```text
React form and list → same-origin JSON API (Express/Node) → MongoDB
```

- `src/`: the React form, filter, list, loading and error states.
- `shared/statuses.js`: the statuses used by both the UI and the API.
- `server/app.js`: REST routes, input checks, and JSON errors.
- `server/store.js`: MongoDB connection, queries, indexes, and ID conversion.
- `test/`: HTTP contract and MongoDB integration checks.

| Route | Purpose |
| --- | --- |
| `GET /api/applications?status=Interview` | List newest records, optionally filtered. |
| `POST /api/applications` | Create with JSON fields `company`, `role`, and `status`. |
| `PATCH /api/applications/:id` | Update only `status`. |

MongoDB stores `company`, `role`, `status`, and `createdAt` with its generated `_id`. The API returns that ID as a string. Status changes are atomic updates. Trimmed company and role are required and limited to 80 characters. Invalid input returns 400; an unknown valid ID returns 404.

## Demo and checks

![ApplyLog desktop view with fictional applications and the Interview status](docs/applylog-desktop.png)

[View mobile screenshot](docs/applylog-mobile.png). Verified the production build against MongoDB with four passing automated tests and an end-to-end browser run covering add, update, filtering, reload persistence, and mobile layout.

1. Add a fictional company and role, such as **Willow Robotics / Platform Intern**.
2. Change its status from Saved to Interview, then filter to Interview.
3. Reload and verify that the record still shows Interview.

```bash
npm test
APPLYLOG_TEST_MONGO_URI=mongodb://127.0.0.1:27017 npm test
```

The second command enables a test that creates an isolated database, reconnects, verifies records and filters, then deletes only that test database. In PowerShell, set `$env:APPLYLOG_TEST_MONGO_URI = "mongodb://127.0.0.1:27017"` before running `npm test`.

Optional browser check: install Python Playwright (`python -m pip install playwright` and `python -m playwright install chromium`), start the production build with a freshly seeded demo database, then run `python docs/browser-check.py`. This adds a demo record to that database.

## Known limitations

This is a single-user localhost demo, not a hosted service. It has no authentication, editing of company/role, deletion, or pagination. The API returns up to 200 results per query. It should not be publicly hosted without access controls.

## AI usage status

This starter was built with AI assistance. **Frigga Code0 usage is not yet verified, and this package is not an assessment submission.** See [the Code0 review and evidence checklist](docs/CODE0-REVIEW.md). Add only genuine, independently verified examples before submitting.
