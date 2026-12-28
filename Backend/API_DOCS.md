# Portfolio API Documentation

Base URL: `http://localhost:5000/api` (or your deployed backend URL)

## Health Check
- `GET /health` — Returns `{ status: "ok", timestamp }`

## Public Endpoints
- `GET /public/portfolio` — Aggregate public portfolio payload (`profile`, `socialLinks`, `skills`, `education`, `projects`, `featuredProjects`, `experience`, `certifications`, `testimonials`, `publishedBlogsCount`)
- `GET /public/projects` — All published projects
- `GET /public/blogs` — All published blogs
- `GET /public/blogs/:slug` — Single published blog by slug
- `GET /public/testimonials` — Published & consented testimonials only
- `GET /public/github` — Cached GitHub profile, public repos, and recent activity for configured username (`SrihariWebDeveloper`)
- `POST /public/contact` — Submit contact enquiry (`{ name, email, subject, message }`, rate-limited)

## Webhooks
- `POST /webhooks/tally` — Receives submissions from Tally (`https://tally.so/r/yXDRKx`).
  - Verifies `tally-signature` header when `TALLY_SIGNING_SECRET` is configured.
  - Deduplicates by `tallySubmissionId`.
  - Saves new submissions with `status: "pending"` and `isPublished: false`.

## Admin Authentication (`/admin/auth`)
- `POST /admin/auth/login` — Authenticates single admin, sets `httpOnly` cookie (rate-limited: 10 req / 15 min)
- `POST /admin/auth/logout` — Clears auth cookie
- `GET /admin/auth/me` — Returns authenticated admin profile (requires cookie)
- `PUT /admin/auth/account` — Updates admin name, email, or password (requires `currentPassword`)

## Admin Management (`/admin/*`, requires `httpOnly` auth cookie)
- `GET /admin/overview` — Dashboard counts, recent enquiries, recent testimonials, GitHub sync status
- `POST /admin/upload` — Multipart image upload (`field: image`), returns `{ url: "/uploads/..." }`
- `GET /admin/profile` & `PUT /admin/profile` — Profile, About Me, Always Learning, Contact & Footer settings
- `GET|POST /admin/social-links`, `PUT|DELETE /admin/social-links/:id`
- `GET|POST /admin/skills`, `PUT|DELETE /admin/skills/:id`
- `GET|POST /admin/education`, `PUT|DELETE /admin/education/:id`
- `GET|POST /admin/experience`, `PUT|DELETE /admin/experience/:id`
- `GET|POST /admin/projects`, `PUT|DELETE /admin/projects/:id`
- `GET|POST /admin/certifications`, `PUT|DELETE /admin/certifications/:id`
- `GET|POST /admin/blogs`, `PUT|DELETE /admin/blogs/:id`
- `GET|POST /admin/testimonials`, `PUT|DELETE /admin/testimonials/:id`
  - Server enforces: `isPublished: true` is rejected unless `status === "approved"`, `testimonialPermission === true`, and `publicDisplayConsent === true`.
- `GET /admin/messages`, `PATCH /admin/messages/:id`, `DELETE /admin/messages/:id`
- `GET|PUT /admin/github`, `POST /admin/github/refresh`
