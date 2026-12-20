# BigMuscles Nutrition

A responsive storefront and private order desk built with JavaScript, Cloudflare Workers and a SQLite-backed Durable Object. This unofficial portfolio project runs in **test mode**. The sample inventory, prices and delivery examples are illustrative. No money is collected and no parcels are dispatched.

## Run the store

Use Node.js 24. On Windows, double-click **Start Store.cmd** and leave the window open. On other systems, run `npm ci` followed by `npm run dev`.

- [Storefront](http://127.0.0.1:5180/) supports search, filters, flavour selection, a saved bag and checkout.
- [Store admin](http://127.0.0.1:5180/admin) uses the private key generated on first start. Copy only the value after `ADMIN_TOKEN=` from the local `.dev.vars` file. Keep it private. The admin tab forgets the key on reload.
- Demo stock starts at 25 per available variant and zero for sold-out variants. Stacks have independent stock. Local changes persist in `.wrangler/store`.
- Test a payment with **Buy now → Simulate online payment → Place test order → Simulate payment**. For cash on delivery, use the default option. Test orders use a fixed sample address. Check **My orders** in the footer on the same browser.
- Use **Products** to create a product with an existing pack photo or edit pricing, copy and stock by flavour. Pause sales to keep the page visible and disable purchases. Reload the storefront after changes. Existing variant names are fixed to preserve order history.
- Use **Orders** to pack, ship with a tracking reference, confirm delivery and cash collection, or cancel before shipment. Cancellation returns reserved units. Refunds for real payments require separate processing in Razorpay.

## How it works

The Worker handles `/api/*`. The browser never sets the final price or confirms a real payment. The store checks every variant, quantity and price and reserves inventory in the same transaction as the order. Repeated requests with the same checkout token return the original receipt. Customer receipts exclude address and contact information. Test and live databases use different object names.

The catalogue starts from `catalog.js`. Further changes live in SQLite. Product pages use hash routes such as `#/p/premium-gold-whey`. Direct file previews only support browsing. Uploading `dist` alone omits the backend.

## Deployment and live prerequisites

Run `npm run build` and `npx wrangler deploy --dry-run` to verify the bundle. For an authenticated Cloudflare account, deploy the Worker, assets and bindings together using Wrangler. Set a unique production `ADMIN_TOKEN` secret of at least 32 random characters. Never upload the local key or private settings as static files. The checked-in configuration always selects demo mode.

Before a real launch, confirm the catalogue, seller details, tax-inclusive prices, delivery coverage, returns and privacy terms. Replace concept copy and official-store links with the seller’s verified information. Configure `STORE_MODE=live`, `STORE_ORIGIN` (HTTPS origin without trailing slash), `SELLER`, `SUPPORT_EMAIL`, `DELIVERY_TERMS`, `RETURNS` and a flat `SHIPPING_INR` amount. The live database starts with zero available units. Load verified stock through admin. Enable `COD=enabled` only if cash delivery is supported.

For online checkout set server-side secrets `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` for an activated merchant. The Worker creates a [hosted payment link](https://razorpay.com/docs/api/payments/payment-links/create-standard/) for 30 minutes, then [checks its status](https://razorpay.com/docs/api/payments/payment-links/fetch-id-standard/) on receipt lookup and via a scheduled alarm. Verify a real provider round trip before launch. Automated emails, carrier booking, tax invoices and automated refunds are outside this demo.

All third-party names, photographs and product information retain their original ownership. The scratch-card interaction is a visual demo.
