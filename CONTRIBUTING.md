# Working on this project

Use Node 24. Install with `npm ci` and run `npm run dev`. See README.md for private admin access. Keep generated files, database state, credentials and ZIP archives out of Git.

Run `node --check app.js`, `npm test` and `npm run build` before pushing. Check homepage, catalogue, search, flavours, bag persistence and both test payment paths at desktop and phone sizes. Check checkout on short landscape screens. Verify order status after refreshing and confirm that cancelling restores stock.

For optional browser automation, use a separate disposable database with `npm run dev:qa` after local setup. With Chrome installed and Playwright available to Node, run `node tests/browser.cjs`. It creates QA orders and a sample product on port 5173.

Use short descriptive commits and push verified milestones to GitHub. Use a branch and draft pull request for larger changes. Brand photographs and product data retain their original ownership.

Run `node tests/flavours.cjs` with Playwright, Chrome and the local demo running on port 5180. It checks each catalogue selection at phone width, then exercises the animated desktop switch and bag. When adding a flavour, add its normalized name, surface colour, accent and matching WebP filename to `flavours` in `app.js`. Keep the ingredient photos in `assets/flavours`.
