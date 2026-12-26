# Search visibility and course pages

Every published course has a server-rendered page at `/courses/{slug}`. Course names, descriptions, images, instructor, syllabus, entry requirements and outcomes come from MongoDB. The homepage and course catalog use real links to these pages. Hidden or missing courses return 404; requests using a course ID redirect permanently to its canonical slug.

Each course page includes a unique title and description, canonical URL, Open Graph/Twitter preview using its Cloudinary cover, visible breadcrumbs, Course/BreadcrumbList JSON-LD, a course-specific enquiry link and related courses. Prices are absent from the visible course pages and structured data. The catalog includes ItemList markup. This follows the patterns in Google's [course list](https://developers.google.com/search/docs/appearance/structured-data/course) and [breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) guidance; it does not promise a particular rich result or ranking.

`/sitemap.xml` reads published course URLs, modification dates, course covers and showcase images from MongoDB on request. It includes every current public page: Home, Courses, About, Contact, Awards, Gallery and all eight published course pages (14 URLs with the current course collection). Publishing or hiding a course automatically updates its sitemap entry; publishing or hiding an award or photo updates the corresponding page's image entries. Admin pages, API routes and duplicate course filter URLs are excluded from the sitemap; admin pages also have noindex metadata.

## Launch steps

1. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS production origin. It currently falls back to `https://www.techjaguar.in`. Choose one www/non-www origin and redirect the other at the host.
2. Add and verify the actual domain in Google Search Console; confirm the existing verification code belongs to the account managing the site.
3. Submit `/sitemap.xml`, inspect representative course URLs, and test their structured data with Google's Rich Results Test.
4. Keep the Rewa address, phone, course syllabus and availability accurate. Publish original course content through the admin editor and use distinct course images.
5. Keep established course slugs stable. Editing a slug changes its URL; deliberate future slug changes should also have a redirect from the old address.

Search Console submission, Google indexing, hosting redirects and Google Business Profile management are external deployment steps; they were not performed from the local workspace.

Verified locally: all eight course pages returned 200 with structured data; missing courses returned 404; course-ID aliases returned 308; all eight URLs appeared in the 12-entry sitemap; mobile detail pages fit without horizontal overflow. Build and lint passed.
