# Awards and photo gallery

The homepage shows all published award highlights in a horizontal carousel after the director section, and six published photo highlights after the campus section. The awards carousel advances every six seconds while visible, pauses on hover or keyboard focus, and supports swipe, horizontal scrolling and previous/next buttons. Reduced-motion preferences disable automatic movement. All published items appear on `/awards` or `/gallery`, linked from the homepage and footer. The awards page retains its full browsing grid. Gallery photos open in a keyboard-accessible viewer with previous/next controls, Escape to close and category filters on the full gallery page. Award photos use contain sizing so certificates are readable without cropping; gallery thumbnails use cover sizing, while the viewer shows the full image.

## Add content

Sign in using the existing admin account, then open **Awards & recognition** or **Photo gallery** in the admin sidebar. Upload a real photo, provide a descriptive title, caption and accessibility description. For awards, supply the awarding organisation, four-digit year and recipient. Awards belonging to an individual should name that individual. Gallery photos can have custom categories such as Workshops, Classroom learning or Student projects.

New items are drafts by default. Select **Published on the website** to make an item public and **Homepage highlight** to include it among homepage selections. Lower display order numbers appear first; newest items break ties. Edit an item to replace its image or change these settings. Clear publication to hide it everywhere; clear highlighting to show it only on the full page. Delete requires a second confirmation. Images retained after deletion or replacement remain in Cloudinary for recovery.

No award claims, stock event photos or mock student photos have been seeded. Before the first publication, both sections display honest empty states. If published items exist but none are highlighted, the corresponding homepage section is hidden.

## Storage and deployment

- A new MongoDB `showcases` collection stores award/photo metadata, Cloudinary URLs, publication state, ordering and timestamps. Mongoose creates it automatically. Existing courses, users, offers and enquiries need no migration.
- Existing MongoDB, JWT and Cloudinary environment variables are reused. No new secrets or services are needed.
- Admin uploads accept JPG, PNG, WebP and AVIF up to 8 MB (subject to any lower request limit imposed by the hosting provider). Images are validated, rotated using EXIF and converted to WebP with a maximum dimension of 1920px. Cloudinary folders are `techjaguar/awards` and `techjaguar/gallery`.
- Authenticated CRUD is exposed through `/api/showcase` and `/api/showcase/[id]`. Public GET requires `kind=award` or `kind=photo` and returns only published records. Admin reads require `admin=1` and the existing bearer authentication. File URLs and public IDs cannot be overridden through the upload form.
- `/awards` and `/gallery` have their own metadata/canonical URLs and are included in `/sitemap.xml` alongside all public courses. Published showcase image URLs are included in the image sitemap. Admin pages inherit noindex metadata.
- Run `node scripts/verify-showcase.mjs` against a local production server on port 3002 to exercise CRUD, publication, validation, Cloudinary and sitemap output. The script creates temporary records/images and cleans them in `finally`.

## Verification

Lint and production build passed. The integration script verified authenticated CRUD, Cloudinary WebP uploads, draft privacy, required metadata, invalid-image rejection, publication, homepage selection, hiding, deletion, canonical metadata and image sitemap output. Browser checks exercised category filtering, arrow-key navigation, Escape dismissal and focus restoration, with populated layouts checked at 1440px, 390px and 320px. Admin forms were also checked at mobile width using a mocked session transport; server authentication was checked separately through the real API. All temporary records and uploaded test images were removed after verification.
