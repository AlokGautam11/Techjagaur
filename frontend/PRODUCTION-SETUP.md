# TechJaguar live course management

The website now reads course records and active offers from MongoDB. Course image uploads are optimised to WebP and stored in Cloudinary. The working backend is implemented in Next.js API routes under `src/app/api`; the top-level `backend` folder is not the running API.

## Run and deploy

Run commands from `frontend`:

```sh
npm ci
npm run build
npm run start
```

Configure these server environment variables on the production host (local `.env.local` is not automatically deployed):

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | Connection to the intended MongoDB database; allow the host to reach it. |
| `JWT_SECRET` | Strong private signing secret for existing administrator sessions. No fallback secret is used. |
| `CLOUDINARY_CLOUD_NAME` | Academy Cloudinary account. |
| `CLOUDINARY_API_KEY` | Server-side upload API key. |
| `CLOUDINARY_API_SECRET` | Server-side upload secret. Never expose it through a `NEXT_PUBLIC_` variable. |
| `NEXT_PUBLIC_SITE_URL` | Confirmed HTTPS website origin for canonical links, sitemap and social metadata. |

Use HTTPS for the deployed site. Administrator access is at `/admin/login`; existing MongoDB administrator accounts remain in place. Password recovery uses the reset script below and generates credentials rather than shipping a default password. After resetting or updating a password, sign in again.

### Reseeding courses and recovering admin access

`npm run db:seed` adds missing course records and display fields without overwriting existing fees, descriptions or images.

If the administrator forgets their password, run `npm run admin:reset` from a trusted environment with access to the configured database. This resets the existing sole administrator account, generates a strong random password, stores only its bcrypt hash, and prints the new password once. Previous sessions are invalidated by the password-change timestamp. If multiple administrators exist, select the account using `npm run admin:reset -- --email admin@example.com`.

The reset script attempts login verification against the local app on port 3002; use `--verify-url http://localhost:3001` to check a different local port. Never commit generated passwords or add them to source files.

## What the admin controls

- `/admin/courses`: create and edit course names, descriptions, instructors, durations, categories, skill tags, syllabus, audience, prerequisites, outcomes, projects, regular/discounted prices, images, publication and homepage featuring.
- `/admin/offers`: create, edit, activate, hide and delete offers; the most recently updated active offer is used for the site banner. Hide every offer to remove the banner.
- `/admin/enquiries`: view real submissions and set Pending, Contacted or Resolved.
- `/admin/settings`: change the administrator password.

Prices are INR and remain editable in the admin panel. Public course cards and detail dialogs do not display prices, discounts or fee placeholders. In the admin panel, a missing or zero regular price displays **Contact for fees**, while a valid lower discounted price shows both the discounted and regular price. All six pre-existing prices were preserved. Python Programming and Frontend Development were added with fees unset for the administrator to finalise.

Image uploads accept JPG, PNG, WebP and AVIF up to 8 MB. Images are decoded, resized and converted to WebP before uploading to `techjaguar/courses`. Existing Cloudinary URLs from this account can also be used. Historical course records shared an image, so replacing or deleting a course deliberately retains previous Cloudinary assets; it does not risk deleting another course's image. The current eight courses now have distinct course-specific WebP covers hosted on Cloudinary.

## Database changes applied

- Added missing course display fields: category, level, tags, colour/icon, project, audience, preparation, outcomes, publication state, homepage featuring and display order. The model also supports Cloudinary public IDs and optional slugs.
- Preserved the original six course records, descriptions, images and prices. Added two missing course pathways rather than duplicating existing courses with similar names.
- Made enquiry email optional to match the enquiry form. Existing enquiry status names remain unchanged.
- Added optional offer button label/destination and an optional user password-change timestamp.
- Saved a pre-migration course snapshot in the ignored `.migration-backups/` directory.

The migration is additive and repeatable. `node scripts/migrate-courses.mjs` previews it; `node scripts/migrate-courses.mjs --apply` applies missing fields without replacing existing values. The migration needs database access but does not upload or delete images.

## Data refresh and failure handling

Public course and banner data are rendered from the database on the server. Public API responses use `no-store`. Admin saves update the current tab, and other open tabs refresh when focused. Reloading always fetches current records. Browser-only design data and the previous localStorage preview no longer control the public website; `/admin/preview` redirects to the live admin dashboard.

Enquiry success appears only after MongoDB confirms the save. Enquiries do not currently send email, SMS or WhatsApp notifications; administrators review them in the dashboard. Contact details, general academy copy and technology-strip topics remain site content, rather than editable database fields.

## Verification

`node scripts/verify-integration.mjs` checks the live application at `http://127.0.0.1:3002` by default. Set `INTEGRATION_BASE_URL` to change it. It uses the configured database and creates temporary course, offer and enquiry records plus one temporary Cloudinary image, then cleans up its own test items. Run it only against an environment you intend to test.

Verified: authenticated course CRUD, Cloudinary upload and WebP conversion, price and discount persistence, publication filtering, invalid input rejection, protected admin endpoints, active banner selection, real enquiry submission and status updates, and preservation of existing courses. Browser checks confirmed all eight images load, public pricing and course selection work, admin routes redirect unauthenticated visitors, and mobile layouts fit.

The per-process login/enquiry limiter is basic protection. For a multi-instance deployment, add a shared rate limiter and configure trusted proxy headers. The current dependency tree reports 15 audit findings; review the applicable advisories before publishing. No forced dependency upgrades were applied.
