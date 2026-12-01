Dr. Eslam Shabana portfolio website (static site, no build step)

Open: needs a web server for the photo list to load (browsers block local JSON). Easiest:
  - Upload this whole folder to any static host (GitHub Pages, Netlify Drop, Cloudflare Pages, any web hosting). index.html is the entry point.
  - Or test locally: run "python3 -m http.server" inside this folder and open http://localhost:8000

Files
  index.html        the page
  style.css         design (charcoal, near-white, teal), light and dark themes
  app.js            theme switch, language switch, case rendering, scroll animation
  config.js         name, links (WhatsApp, phone, email, Facebook), location
  i18n.js           English and Arabic interface text
  cases-ar.js       Arabic titles and captions for every case
  cases.json        the 65 cases: sections, order, titles, captions, photo names
  img/              case photos
  fonts.css, fonts/ self-hosted fonts (no external requests)
  certificates/     certificate images (see below)

Language and theme
  Top right: EN / AR switch and a sun/moon theme switch. Arabic switches the page to right-to-left.
  Default theme follows the visitor's system setting and the choice is remembered.

Cases
  cases.json holds the 65 cases (sections, order, titles, captions) and img/ holds the photos.
  Case 1 in Endodontics is "Re-restoration and root canal treatment (upper 4)".

Certificates
  Put each real certificate image in certificates/ and list it in certificates/certificates.json, for example:
    [{"file":"orthodontics-course.jpg","title":"Orthodontics course","issuer":"Dr. Amr Askar","date":"2022"}]
  While the list is empty the Certificates section and its menu link stay hidden, so nothing empty shows on the page.

Contact
  config.js holds the WhatsApp number, phone, email, Facebook page and location text. Edit there to change them.

v5: redesigned. Dark and light themes, English and Arabic with full right-to-left layout, self-hosted fonts,
animations on scroll, all contact links filled (WhatsApp, call, email, Facebook, El-Senbellawein, Egypt),
mobile menu, certificates section hidden until real images are added.
