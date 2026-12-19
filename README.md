# BigMuscles Nutrition

Live site: https://bigmuscles-nutrition.fahisfaris08.workers.dev/

Published using Cloudflare Workers Static Assets through the dashboard's
static file upload flow. To update the live site, run `npm run build`,
open the `bigmuscles-nutrition` Worker in Cloudflare, choose New deployment,
and upload the contents of `dist`.

Mobile review covered browser viewports of 320×568, 390×844, 640×360, and
667×375. The landscape header stays on one line, and the short-screen bag
uses the full height with compact footer actions so its item controls remain
accessible. Search, flavour selection, quantity changes, sorting, stock
filtering, and demo checkout were exercised on the live site. These checks
used browser emulation, without testing on physical iOS or Android devices.

## Cloudflare Pages

Run `npm run build` to prepare the `dist` folder for Cloudflare Pages.
The file `BigMuscles-Cloudflare-Pages.zip` contains the same deployable site
with `index.html` at the archive root.

For Direct Upload, open Workers & Pages in the Cloudflare dashboard, create a
Pages application, and upload this ZIP or the `dist` folder. Choose a project
name and deploy. Cloudflare provides the live URL after deployment.

For a Git-connected Pages project, use `npm run build` as the build command
and `dist` as the output directory. No framework preset is needed.

Open `index.html` directly in a browser. Keep `styles.css`, `app.js`, and the
`assets` folder alongside it.

For a local web server, run `npm run dev` with Node.js installed and open
[the homepage](http://127.0.0.1:5173/). No package installation or build step
is required. Press Ctrl+C to stop the server.

## Editing the site

- `index.html` contains the homepage, navigation, bag, and footer.
- `styles.css` controls the typography, responsive layouts, and transitions.
- `app.js` contains the catalogue, rendering, animation, and interaction code.
  Search for `CATS` to edit categories, `P = [` to edit products, and
  `BEST_IDS` to change the homepage carousel.
- `assets/cut` contains product images, `assets/img` contains photography, and
  `assets/fonts` contains the local fonts.

Shop and product URLs use hash routes such as `#/shop` and
`#/p/premium-gold-whey`. The bag is stored locally in the browser.

This is an unofficial design concept. Product details, prices, reviews, and
availability come from the supplied export. Checkout, stock alerts, and the
scratch-card reveal are demonstrations. Links to the official store and
support channels open external services.
