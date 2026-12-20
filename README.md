# Resin Art Chamber

A responsive Next.js storefront and brand website starter for Resin Art Chamber.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import that repository at https://vercel.com/new.
3. Keep the detected Next.js settings and deploy.

## Before accepting real orders
- Replace sample prices and descriptions in `src/data/products.ts`.
- Add a real WhatsApp business number in `src/data/site.ts` (international format, digits only).
- Connect contact/custom order forms to a trusted backend or form service. Current forms validate in the browser and show a demo confirmation only.
- Add actual YouTube video IDs in `src/data/site.ts`.

The cart is a browser-local demo using localStorage. No payment processing or order database is connected.
