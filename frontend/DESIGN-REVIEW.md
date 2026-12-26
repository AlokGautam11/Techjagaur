# TechJaguar design preview

> Historical design notes: the database integration phase is now implemented. Public courses, prices, images, offers and enquiries use the live backend. `/admin/preview` redirects to the authenticated admin dashboard. See [PRODUCTION-SETUP.md](PRODUCTION-SETUP.md) for the current setup, database changes and validation results; the preview-only workflow below is superseded.

Run `npm.cmd run dev` from `frontend`. Use the port printed by Next.js (the current preview is on port 3001).

## Review routes

- `/`: homepage, learning pathways, Rewa campus, FAQs.
- `/courses`: category filters, search, syllabus dialogs and course enquiries.
- `/about`: academy story and approach to learning.
- `/contact`: contact methods, directions, and the preview enquiry form.
- `/admin/preview`: interactive administration design, with no login required. This route has no access to production administration or database operations.

The preview starts with hardcoded content in `src/lib/preview-data.js`. Changes in the preview admin are saved under `techjaguar-design-v1` in localStorage in the current browser only. Student enquiries are also browser-only; they do not send emails, notifications or backend requests. Clearing that storage key restores the sample content. Existing authenticated admin pages and API routes remain separate.

Course outlines, durations, and the illustrated campus map are design content to confirm. No fees, placement statistics, learner testimonials, or job guarantees have been invented. Confirm the final course list, official domain, campus address, phone, email, teaching language, career support, and photography before publishing.

## Database work after design approval

No database schema or stored records were modified in this phase. The existing MongoDB models can be extended rather than replaced:

| Model | Changes needed to support this design |
| --- | --- |
| Course | Add unique slug, category, experience level, skills/tags, project outcome, visual colour/icon, publication state and sort order. Retain title, description, duration, instructor, syllabus and existing pricing fields. Map preview IDs to MongoDB IDs. |
| Offer | Retain title/description/isActive; add CTA label and a validated internal destination. Optional future fields: start/end dates, image URL/alt text, display location, ordering. Map preview text to description and active to isActive. |
| Enquiry | Make email optional if retaining this form; reconcile preview statuses (New, Contacted, Follow up, Closed) with existing statuses (Pending, Contacted, Resolved) through an explicit migration. Link the chosen course where appropriate. |
| SiteSettings (new) | Store academy contact details, address, canonical domain and approved shared content. Use the same source for visible contact details and search metadata. |

After approval, replace the browser store with server reads and authenticated write endpoints. Reuse the existing authentication infrastructure after reviewing server-side authorization for every admin operation. Add server validation, spam protection, persistence and real delivery feedback for enquiries. Keep `/admin/preview` disabled or clearly isolated in production.

## SEO and launch configuration

Page titles, descriptions, canonical links, local keywords, educational organization JSON-LD, sitemap, robots rules, and a generated Open Graph image are included. `NEXT_PUBLIC_SITE_URL` controls the metadata base, sitemap and canonical domain; it currently falls back to the existing sitemap domain `https://www.techjaguar.in`. Confirm the spelling against the academy email domain before launch.

Search markup follows the principles in [Google's organization structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/organization). It describes the academy and its Rewa 486001 address without unverified ratings or outcomes. Search rankings and rich result display are not guaranteed. Verify the real business listing and Search Console ownership at launch.

External Google Fonts have system font fallbacks. The hero, program illustrations and map are CSS/SVG, so no stock photography or image download is required. Replace the illustrated map with verified campus imagery or an approved map integration if desired.

The dependency installation reported 15 audit findings in the existing dependency tree (8 moderate, 3 high, 4 critical). Review and resolve applicable findings before production deployment; no forced upgrades were applied during this design phase.

## Verification completed

- Production build: passed; all 23 static pages generated and dynamic routes compiled.
- ESLint: zero errors; one existing image optimization warning in the original admin course screen.
- Browser checks: category filtering, syllabus opening and Escape dismissal, course selection carried into the enquiry form, browser-only enquiry saving and admin visibility.
- Admin preview checks: announcement editing, show/hide and reload persistence; program creation and confirmed removal.
- Responsive checks: homepage at 375, 768, 1024 and 1440 pixels; mobile navigation; course, contact and admin preview layouts. The admin tabs scroll within their container on small screens.
- Review content: browser test data cleared after interaction checks.
