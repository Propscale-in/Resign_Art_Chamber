# Resin Art Chamber website rebuild — changelog

Built 20 December 2026. Static, prerendered HTML: every page is complete without JavaScript.

## What's in this package
- `dist/` — production build for resignartchamber.in (upload this folder as the site root).
- `src/data.js` — all business info, products, collections, FAQs. **Fill in the PENDING fields here.**
- `src/articles.js` — the 15 blog articles.
- `src/build.js` — generator. Run `node src/build.js prod` after any edit (needs Node 18+ only, no npm install).
- `assets/` — CSS, JS and optimised WebP images.

## Why a static build
Your old code wasn't available here, only the live site, so I couldn't check whether it uses React/Vite. Prerendered HTML gives crawlers and AI engines the full content with no JavaScript dependency, the fastest possible first paint, and hosting on any server. If the live site is React/Vite, the pages, CSS and JSON-LD can be moved into it, or `dist/` can replace it outright.

## Pages (63)
Home · Shop (search, category filter, sort) · Collections index + 9 collections · 20 product pages · Custom resin art (enquiry form) · About us (with milestones) · Founder (Sudhir Singh) · Gallery · Resin art tutorials · Blog index + 15 articles · FAQ (14 Q&As) · Contact · Cart (order request) · Wishlist · Account · Shipping, Returns, Privacy, Terms · custom 404.

## SEO / AEO / GEO
- Unique title, meta description and canonical on every page. One H1 per page (checked by script). `en-IN`. Open Graph + Twitter cards.
- JSON-LD on every page: OnlineStore (Organization), WebSite + SearchAction, WebPage, BreadcrumbList. Plus Person (Sudhir Singh), Product + Offer (the 4 priced items only), ItemList/CollectionPage, Article, FAQPage, AboutPage, ProfilePage, ContactPage, Service. All 63 pages parse as valid JSON.
- Not added on purpose: ratings/reviews (none verified), MerchantReturnPolicy and OfferShippingDetails (policies not confirmed), VideoObject (no video IDs yet), and Product markup on "price on request" items (Google needs a price).
- Answer-first paragraphs on the key pages, question-based FAQ headings, and comparison tables in three articles.
- The keyword map spreads terms across pages so they don't compete: home → resin art online India; shop → buy resin art online; each collection → its product keyword; custom page → custom resin art; blog → informational queries.
- `sitemap.xml` (with image entries) and `robots.txt` (cart/account/wishlist disallowed). Pending policy pages are `noindex` until filled in.
- 301 redirects for every old URL (`/shop/<product>`, `/about`, `/custom-orders`, `/tutorials`, `/achievements`) in `_redirects` (Netlify), `vercel.json` and `.htaccess` (Apache/cPanel).

## Images
- 20 product photos + Silver Award + two 100K celebration photos + logo. They were taken from your live site because the uploaded zip was empty.
- New SEO filenames, WebP, width/height on every image (no layout shift), lazy-loading below the fold, hero preloaded with `fetchpriority=high`, 400px variants for the large images.
- **Most product photos on the live site are only about 250 px wide.** Please send the original high-resolution photos; quality is the biggest visual upgrade still available.

## Needs your approval / information
1. **Founder story** (`src/data.js` → `founder.story`). I wrote it from your brief (village in Ghazipur, started 2022). The quote in "A note to you" is a draft in Sudhir's voice: please confirm or rewrite it. I assumed Ghazipur, **Uttar Pradesh**.
2. **Founder portrait.** The founder section currently uses the 100K celebration photo. Add a portrait and set `founder.photo`.
3. **Contact details:** email, phone, WhatsApp number, city (`SITE.email/phone/whatsapp/city`). WhatsApp buttons appear automatically once the number is set.
4. **Shipping policy and return/refund policy:** delivery areas, charges, dispatch times, return window, exclusions. Two FAQ answers (custom order time, delivery across India) are deliberately non-committal until these are confirmed.
5. **Prices** for the 16 "price on request" pieces, plus **sizes/materials** (hook and chain metal) for every product.
6. **Custom Resin Keepsake (₹699)** uses the floral pendant photo, as your current site does. Please send a photo that matches it.
7. **YouTube video links** (4–6) to embed on the tutorials page, with VideoObject markup.
8. **Genuine customer reviews** with permission, for the testimonials section.
9. **Article authorship.** Articles are credited to the brand. Once Sudhir has reviewed them, they can be credited to him as author.

## Integrations needing credentials
- **Forms** (contact, custom order, newsletter, order request): set `formEndpoint` in the generated `assets/catalog.js` (or in `build.js`), e.g. a Formspree, Web3Forms or your own API URL. Until then the forms honestly say they aren't connected and point people to Instagram. No fake success messages.
- **Payments/checkout:** not connected. The cart sends an order *request* and states clearly that nothing is charged. Razorpay or Shopify checkout needs your merchant keys.
- **Accounts/order tracking:** need a backend (e.g. Shopify, WooCommerce or custom). The account page says so honestly.
- **Newsletter:** connect the form endpoint to Mailchimp, Brevo or similar.

## Tested
- Link check: 0 broken internal links across 63 pages. JSON-LD parses on every page. No duplicate titles or descriptions.
- Rendered at 1366, 820 and 390 px in Chrome: no horizontal overflow and no script errors.
- Cart quantity/subtotal, wishlist, shop search/filter/sort and the form states were tested in the browser.
- Core Web Vitals were **not measured**. Run PageSpeed Insights after deployment. The page weight is low: about 20 KB CSS+JS, and product images are 10–55 KB each.

## Competitor benchmark (observed 20 Dec 2026)
| | resinartstore.in | resinart.in | epoxyartindia.com | Resin Art Chamber (new) |
|---|---|---|---|---|
| What they sell | Finished resin + candles | Finished custom pieces | Resin **supplies** | Finished handmade pieces |
| H1 | None found | Keyword-stuffed | Not confirmed | One clear H1 on every page |
| JSON-LD | None seen | None seen | None seen | 15+ schema types, all validated |
| Prices shown | "From ₹199" | None | Yes | 4 fixed, 16 on request |
| Founder / E-E-A-T | One-line founder mention | None | None | Founder page, Person schema, Silver Award, 100K community |
| FAQ / AEO content | Link only | None | None | 14 FAQs + 15 answer-first articles |
| Content quality issues | Reused images, dummy phone, typos | Duplicated copy, mislabelled products | Mismatched slugs and titles, copy-paste descriptions | Unique copy for every product |
| Policies / contact | Yes | Phone + address | Shipping/COD info | **Still pending: the biggest gap** |

**Remaining gaps that could stop you outranking them:** (1) no visible business contact details or address, which competitors have; (2) unconfirmed shipping and return policies; (3) no real checkout or payment; (4) low-resolution product photos; (5) no reviews; (6) domain spelling "resign" vs "resin": keep the brand name consistent everywhere and link the site from the YouTube and Instagram bios; (7) a new site needs backlinks. Your YouTube channel is the strongest lever: put the product link in each video description.
