# Cherish Photography

Open `index.html` in a browser, or serve this folder with any static host. All pages, styles, scripts, photographs, and fonts are available locally. Google Maps and WhatsApp use their existing external services.

## Editing the site

| To edit | Open |
| --- | --- |
| Home page | `index.html` |
| About, reviews, studio information, or booking | `about/index.html`, `reviews/index.html`, `location/index.html`, or `book/index.html` |
| Services listing | `services/index.html` |
| Service copy, image order, pricing, or FAQs | `services/<service-name>/index.html` |
| Navigation and footer | The commented sections in each page |
| Palette, typography, spacing, and responsive layout | `css/layout.css` |
| Header, reveal, gallery, FAQ, and booking styles | `css/site.css` |
| Menu, gallery controls, scroll reveals, and booking | `js/site.js` |
| Cover photos and service galleries | `assets/` and `gallery/` |

Each page has its own HTML. To add a service gallery photo, put the image in its `gallery/<service-name>/` folder, copy an existing photo button in that page, and update its image path, labels, and photograph count. The lightbox reads the photos in HTML order. When editing shared navigation or footer copy, apply the same change to each page.

The standalone `gallery.html` page also remains available. Five filenames listed there have no corresponding image in the source repository. Their captions are retained with a photo-unavailable label.

## Hosting

Publish this folder as the site root. Select a static or “Other” preset and leave the build command empty. Configure the host to serve `404.html` for missing paths if it supports a custom 404. For search-engine submission, add the final public site origin to the URLs in `sitemap.xml` once the domain is known.

The booking form opens a prefilled WhatsApp enquiry. The visitor sends the message from WhatsApp.
