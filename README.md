# Erukala Srihari — Dynamic Admin-Managed Portfolio

A full-stack portfolio built with **React + Vite + Tailwind CSS** (`Frontend/`) and **Node.js + Express + MongoDB** (`Backend/`), featuring a private admin dashboard (`/admin`), single-admin cookie authentication, Tally client testimonial webhooks, and cached GitHub integration.

## Project Structure
- `Frontend/` — Public portfolio (UI preserved) + Private Admin Dashboard (`/admin/login`, `/admin`)
- `Backend/` — Express REST API, Mongoose models, auth middleware, Tally webhook handler, GitHub service, and migration seeders
- `render.yaml` — Render blueprint for deploying both Backend and Frontend

---

## Local Setup

### 1. Backend Setup
```bash
cd Backend
npm install
cp .env.example .env
```
Edit `Backend/.env` and set:
- `MONGODB_URI` (local MongoDB or MongoDB Atlas URI)
- `JWT_SECRET` (long random string)
- `ADMIN_EMAIL` & `ADMIN_PASSWORD` (for initial admin creation)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (for persistent Cloudinary image uploads & seeded images)
- Optional: `GITHUB_TOKEN` (increases GitHub API rate limit) and `TALLY_SIGNING_SECRET`

Initialize the single admin account and migrate existing static content into MongoDB:
```bash
npm run seed:admin
npm run seed:content
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd Frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on `http://localhost:5173`.
- Public portfolio: `http://localhost:5173/`
- Admin login: `http://localhost:5173/admin/login`

---

## Tally Webhook Integration
1. Open your Tally form (`https://tally.so/r/yXDRKx`) → **Integrations** → **Webhooks**.
2. Set the endpoint URL to `https://<your-backend-domain>/api/webhooks/tally`.
3. (Optional) Copy the signing secret into `TALLY_SIGNING_SECRET` in `Backend/.env`.
4. New submissions automatically appear in `/admin` → **Testimonials (Tally)** with `Pending` status and duplicate protection via `tallySubmissionId`.
5. Testimonials can only be published when `status === "approved"`, `testimonialPermission === true`, and `publicDisplayConsent === true`.

---

## Deployment (Render / Static + Node)
1. Deploy `Backend/` as a Node Web Service (`npm install`, `npm start`) with all `.env` variables configured (set `NODE_ENV=production` and `FRONTEND_URL=https://your-frontend-url`).
2. Run `npm run seed:admin` and `npm run seed:content` once against your production MongoDB URI.
3. Deploy `Frontend/` as a Static Site (`npm install && npm run build`, publish `dist/`) with `VITE_API_URL=https://your-backend-url` and a rewrite rule `/* -> /index.html` for React Router.

---

## Database Backup & Recovery
- **MongoDB Atlas**: Enable automated Cloud Backups or run `mongodump` / `mongorestore`:
  ```bash
  # Backup
  mongodump --uri="$MONGODB_URI" --out=./backup-$(date +%F)

  # Restore
  mongorestore --uri="$MONGODB_URI" --drop ./backup-YYYY-MM-DD
  ```
- **Uploaded Images**: Back up `Backend/uploads/` (or configure persistent disk / object storage in production).
