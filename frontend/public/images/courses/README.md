# Course cover images

Eight original course-specific diagram covers, rendered to 1280 × 720 WebP by `scripts/generate-course-covers.mjs`.

- Full stack: application interface, API terminal and React.
- Data science: a data dashboard, chart and Python.
- Cybersecurity: a network shield and access lock.
- Python: the Python logo and introductory code.
- Java: the Java logo and object-oriented concepts.
- Frontend: desktop/mobile interface mockups, HTML, CSS and React.
- Robotics/IoT: a microcontroller, circuit traces and a connected-device illustration.
- C/C++: a C++ programming emblem and a basic code sample.

Technology logo artwork comes from the existing Devicon assets in `../technologies`; its source license and attribution are retained there. The surrounding compositions and diagrams are original project artwork.

`scripts/update-course-images.mjs --apply` backs up the existing course records, uploads the covers to Cloudinary and changes only image URLs, Cloudinary public IDs and update timestamps. Existing Cloudinary images are retained, and course prices and descriptions are preserved. The preview contact sheet is for design review and is not used by the catalog.
