# GridWatch GH - Frontend

CS3139 Web Technologies End of Semester Project - Question 1: Community Power Outage Log & Backup Planner.

GridWatch GH lets people in Ghana report power outages in their area, confirm reports from neighbours, read safety tips, and lets admins verify reports and post advisories. This repo is the frontend, built with HTML, CSS and JavaScript and hosted on GitHub Pages.

## Links

- Live website: https://isaacobichukwu-bit.github.io/gridwatch-web/
- Backend API: https://gridwatch-api.onrender.com
- Frontend repo: https://github.com/isaacobichukwu-bit/gridwatch-web
- Backend repo: https://github.com/isaacobichukwu-bit/gridwatch-api

Note: the backend is on Render's free plan, so the first request after it has been idle can take up to a minute while the server wakes up.

## Login Details

| Role | Email | Password |
|------|-------|----------|
| User | testuser@example.com | password123 |
| Admin | admin@gridwatch.com | Admin@123 |

## Features

### 1. Accounts & Location Profiles
- [x] Register and login (passwords hashed with bcrypt, JWT tokens)
- [x] Choose area/neighbourhood (city is set from the area)
- [x] Choose backup setup (Inverter, Solar, Power Bank, Generator, None)
- [x] Edit profile

### 2. Outage & Power Status Feed
- [x] Post a report with area, status (Power On / Outage / Low Voltage), estimated duration, notes and time
- [x] Filter reports by area
- [x] Filter reports by status
- [x] Filter reports by time (last 1 hour, 6 hours, 24 hours, 7 days)
- [x] Delete your own report

### 3. Community Advisories, Tips & Verification
- [x] Confirm reports in your own area (only reports from the last 24 hours, not your own, once per user)
- [x] Safety & energy-saving tips with category filter
- [x] Bookmark tips and see them on your profile
- [x] Area summary for the last 24 hours (outage, low voltage and power on counts, confirmations, latest status)

### 4. Admin Moderation & Insights
- [x] Admin-only routes checked on the server
- [x] Verify reports
- [x] Remove false reports
- [x] Publish, edit and delete advisories
- [x] Stats: total reports, active outage areas, registered users

An "active outage area" is an area whose latest report in the last 6 hours is "Outage".

## Pages

- `index.html` - post reports, filter the feed, confirm reports, advisories
- `area.html` - area summary
- `tips.html` - tips and bookmarks
- `login.html` / `register.html`
- `profile.html` - edit profile and see saved tips
- `admin.html` - admin dashboard
- `app.js` - shared code (API calls, login storage, nav bar)
- `style.css` - styles

## How to Run Locally

1. Start the backend first (see the gridwatch-api repo).
2. Open this folder in VS Code and use the Live Server extension to open `index.html`.
3. When running on localhost the site uses the local backend automatically.

## Deployment

Hosted on GitHub Pages from the `main` branch. The backend URL is set in `app.js` (`LIVE_API`).

## AI Accountability & Attribution Log

| AI tool | What I used it for | What I changed or checked myself |
|---------|--------------------|----------------------------------|
| Claude (Anthropic) | Generated the code for the backend and frontend, and the first draft of this README | (write what you tested, changed or fixed) |

**Reflection:** (write 2–3 sentences in your own words about a bug you fixed or a decision you made, e.g. the Render deployment error caused by missing folders on GitHub, or why users can only confirm reports in their own area)
