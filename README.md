# Fahim Portfolio CMS

A responsive admin dashboard and JSON-backed content system for the cinematic portfolio.

## Features
- Edit profile details from `/admin`
- Upload achievement photos with title, date and explanation
- Create, edit, draft, publish and delete blog posts
- Advanced JSON editor for skills, projects, experience and certifications
- JSON data persisted in `data/content.json`
- Uploaded images stored in `public/uploads/`
- Password-protected admin session

## Run locally
Requires Node.js 18+.

1. Copy `.env.example` to `.env` and set a strong `ADMIN_PASSWORD` and random `SESSION_SECRET`.
2. Install dependencies: `npm install`
3. Start: `npm start`
4. Open `http://localhost:3000` for the portfolio.
5. Open `http://localhost:3000/admin` for the dashboard.

Set environment variables in your hosting provider instead of committing `.env`.

## Deployment
Deploy as a Node.js web service (Render, Railway, VPS, etc.) with a persistent disk/volume. The app writes `data/content.json` and `public/uploads/`; ephemeral hosting storage may be lost on redeploy unless a persistent disk is attached.

Set:
- `ADMIN_PASSWORD`: strong unique admin password
- `SESSION_SECRET`: long random secret
- `NODE_ENV=production`

Use HTTPS in production. The admin password is checked on the server; it is not embedded in frontend code.

## Notes
This is a single-admin CMS. The blog editor currently accepts plain text with blank lines between paragraphs. Images are limited to 8 MB and common web image formats.
