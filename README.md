# Clinical Photonics Group — website starter

This is a static, editable starter website built with plain HTML, CSS and JavaScript. No WordPress, Node, database or external service is required. All illustration placeholders are local SVG files; no stock photography is included. Draft text, project details, member information, publication entries and contact details must be checked before publishing. The group leader name and role are carried over from the draft page; confirm them before going live. The sample logo is temporary. Font stacks use locally installed Inter/Montserrat when present, otherwise system fonts. No font downloads are required.

## Open in VS Code (Ubuntu)
1. Extract the ZIP. Open the **clinical-photonics-group** folder with File > Open Folder in VS Code (not just one file).
2. In Explorer, right-click `index.html` > Open with Live Server (Ritwick Dey extension). The browser opens at a local address, usually `http://127.0.0.1:5500/`.
3. Edit, save with Ctrl+S and see updates in your browser. Alternatively open `index.html` directly in a browser.

## Where to edit
- `index.html`: home banner text, research tiles and introduction.
- `people.html`: team profiles. The PI layout uses a 240px maximum image column and 30px gap, controlled in `.pi-profile` in `css/style.css`.
- `profile.html`: sample profile page. Duplicate and rename this file for each real profile; update the links in `people.html`.
- `about.html`, `research.html`, `projects.html`, `publications.html`, `facilities.html`, `news.html`, `opportunities.html`, `contact.html`: content for each page.
- `css/style.css`: shared header, typography, colours, banner heights, layouts. Colour variables are at the top.
- `css/responsive.css`: tablet/mobile adjustments.
- `js/main.js`: mobile menu, year and simple client-side publication filtering.
- `images/`: replace placeholders with approved photos. Update the corresponding HTML `src` or CSS `url` with the exact relative file name. For the home hero, edit the `.hero` background in `css/style.css`. For the logo, replace `images/logo/logo.svg` with an approved logo and update references if using another file extension.

## Navigation
The header/footer are repeated in each HTML file deliberately: it makes every page work as a standalone static page without a build system or JavaScript includes. When changing navigation or header branding, apply the same change to all HTML pages (VS Code Find in Files: Ctrl+Shift+F). Keep `aria-current="page"` on only the active page link. CSS updates apply to every page automatically.

## Before publishing
Replace all draft text, portraits, illustrations, sample publication and contact placeholders; verify university branding and permission to use images. Add any necessary privacy/accessibility information. The contact page has no working form or mail link because no verified group address or backend has been supplied. The publication search works on manually added entries, not a live publication database. Static hosting such as GitHub Pages is suitable; no site has been published.

Design direction: image-led research tiles inspired by https://greengroupresearch.org/; this is an original starter, not a copy of that site's code or assets.
