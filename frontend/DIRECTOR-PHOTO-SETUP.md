# Director portrait management

Open **Admin → Director photo** (`/admin/director`) to upload, replace or remove the director portrait. Saved photos appear on the homepage and About page without redeploying. An alignment selector previews top/centre/bottom framing. The image description is used for accessibility; the public Person structured data also includes the saved image.

Use a portrait around **800 × 1000 pixels**, with room around the face. JPG, PNG, WebP and AVIF are accepted, with a **3 MB maximum** to leave room for multipart overhead within Vercel's request limits. Uploads are validated, EXIF-rotated, resized within 1200 × 1500 pixels and converted to WebP. Files are saved in `techjaguar/director` in the existing Cloudinary account.

The existing MongoDB connection and JWT authentication are reused. A new `directorphotos` collection contains one record (`_id: director`). Mongoose creates it automatically; no existing records need migration and no new environment variables are required. Removing a portrait deletes the record and restores the initials placeholder. Previously uploaded Cloudinary files are retained for recovery.

`/api/director-photo` requires administrator authentication for GET, PUT and DELETE. PUT accepts multipart form fields `image`, `alt` and `position`. Replacing the file is optional when editing an existing portrait. Clients cannot supply image URLs or Cloudinary public IDs directly.

Run `node scripts/verify-director-photo.mjs` against the local production preview on port 3002 to check authentication, input validation, uploads, replacement, metadata edits, public rendering and removal. The script restores the original singleton record and deletes its temporary Cloudinary uploads in `finally`.
