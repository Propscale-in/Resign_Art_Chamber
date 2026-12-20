// Static site generator for Resin Art Chamber. No dependencies.
// Usage: node build.js prod   -> ../dist     (clean URLs, deploy to resignartchamber.in)
//        node build.js preview -> ../preview (relative links, for local/file preview)
const fs = require("fs"), path = require("path");
const { SITE, IMG, COLLECTIONS, PRODUCTS, OCCASIONS, FAQS } = require("./data.js");
const ARTICLES = require("./articles.js");
const MODE = process.argv[2] || "prod";
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, MODE === "preview" ? "preview" : "dist");
const F = SITE.founder;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const abs = p => SITE.url + p;
const inr = n => "₹" + n.toLocaleString("en-IN");
const pUrl = p => `/products/${p.slug}/`;
const cUrl = c => `/collections/${c.slug}/`;
const bUrl = a => `/blog/${a.slug}/`;
COLLECTIONS.forEach(c => (c.items = PRODUCTS.filter(c.match)));
const colOf = p => COLLECTIONS.find(c => c.slug !== "resin-jewellery" && c.match(p)) || COLLECTIONS[0];

// ---------- components ----------
function img(stem, { eager = false, sizes = "(max-width:600px) 50vw, 300px", cls = "", alt } = {}) {
  const [w, h, a] = IMG[stem];
  const big = fs.existsSync(path.join(ROOT, "assets/img", stem + "-400.webp"));
  const srcset = big ? ` srcset="/assets/img/${stem}-400.webp 400w, /assets/img/${stem}.webp ${w}w" sizes="${sizes}"` : "";
  return `<img src="/assets/img/${stem}.webp"${srcset} width="${w}" height="${h}" alt="${esc(alt ?? a)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ""}>`;
}
const priceLabel = p => (p.price ? inr(p.price) : "Price on request");
function card(p) {
  const buy = p.price
    ? `<button class="btn sm" data-add="${p.slug}">Add to cart</button>`
    : `<a class="btn sm ghost" href="/custom-resin-art/?product=${p.slug}">Ask for price</a>`;
  return `<article class="card" data-cat="${esc(p.cat)}" data-price="${p.price || 0}" data-name="${esc(p.name)}" data-text="${esc((p.name + " " + p.cat + " " + p.lead).toLowerCase())}">
<a class="card-img" href="${pUrl(p)}">${img(p.img)}</a>
<button class="wish" data-wish="${p.slug}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
<div class="card-body"><p class="card-cat">${esc(p.cat)}</p><h3><a href="${pUrl(p)}">${esc(p.name)}</a></h3>
<p class="price">${priceLabel(p)}</p><div class="card-actions"><a class="btn sm ghost" href="${pUrl(p)}">View product</a>${buy}</div></div></article>`;
}
const grid = items => `<div class="grid">${items.map(card).join("")}</div>`;
const crumbs = list => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([n, u], i) => i < list.length - 1 ? `<li><a href="${u}">${esc(n)}</a></li>` : `<li aria-current="page">${esc(n)}</li>`).join("")}</ol></nav>`;
const crumbSchema = list => ({ "@type": "BreadcrumbList", itemListElement: list.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: abs(u) })) });
const pending = t => `<p class="pending" role="note"><strong>Awaiting confirmation:</strong> ${t}</p>`;
const faqList = list => `<div class="faq">${list.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div>`;
const field = (id, label, type = "text", extra = "") => `<div class="field"><label for="${id}">${label}</label>${type === "textarea" ? `<textarea id="${id}" name="${id}" rows="5"${extra}></textarea>` : `<input id="${id}" name="${id}" type="${type}"${extra}>`}</div>`;
const formStatus = `<p class="form-status" role="status" aria-live="polite"></p>`;
const icon = {
  search: '<path d="M11 4a7 7 0 1 0 4.4 12.4l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0 0 11 4zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  bag: '<path d="M6 7h12l1 13H5L6 7zm3 0a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 8a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="1.8"/>',
};
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg>`;

// ---------- shared schema ----------
const ORG_ID = SITE.url + "/#organization", WEB_ID = SITE.url + "/#website", FOUNDER_ID = SITE.url + "/founder/#person";
const orgSchema = {
  "@type": "OnlineStore", "@id": ORG_ID, name: SITE.name, url: SITE.url + "/",
  logo: abs("/assets/img/resin-art-chamber-logo.webp"),
  description: "Indian handmade resin art brand making resin jewellery, pendants, bookmarks, accessories and personalised resin gifts, and teaching resin art on YouTube.",
  foundingDate: SITE.founded, founder: { "@id": FOUNDER_ID },
  sameAs: [SITE.youtube, SITE.instagram],
  award: "YouTube Silver Creator Award (100,000 subscribers)",
  ...(SITE.email ? { email: SITE.email } : {}), ...(SITE.phone ? { telephone: SITE.phone } : {}),
};
const personSchema = {
  "@type": "Person", "@id": FOUNDER_ID, name: F.name, jobTitle: F.role,
  worksFor: { "@id": ORG_ID }, url: abs("/founder/"),
  homeLocation: { "@type": "Place", name: "Ghazipur, Uttar Pradesh, India" },
  knowsAbout: ["Resin art", "Epoxy resin", "Resin jewellery", "Floral preservation"],
  ...(F.photo ? { image: abs("/assets/img/" + F.photo) } : {}),
};
const webSchema = {
  "@type": "WebSite", "@id": WEB_ID, url: SITE.url + "/", name: SITE.name, inLanguage: SITE.locale, publisher: { "@id": ORG_ID },
  potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: SITE.url + "/shop/?q={search_term_string}" }, "query-input": "required name=search_term_string" },
};

// ---------- layout ----------
const NAV = [
  ["Home", "/"],
  ["Shop", "/shop/", COLLECTIONS.map(c => [c.name, cUrl(c)])],
  ["Collections", "/collections/"],
  ["Personalised Gifts", "/collections/personalised-gifts/"],
  ["Custom Orders", "/custom-resin-art/"],
  ["Resin Art Tutorials", "/resin-art-tutorials/", [["Tutorials", "/resin-art-tutorials/"], ["Blog", "/blog/"], ["FAQs", "/faq/"]]],
  ["About Us", "/about-us/", [["Our story", "/about-us/"], ["Meet the founder", "/founder/"], ["Gallery", "/gallery/"]]],
  ["Contact Us", "/contact/"],
];
function header(cur) {
  const li = ([n, u, sub]) => sub
    ? `<li class="has-sub"><a href="${u}"${cur === u ? ' aria-current="page"' : ""}>${n}</a><button class="sub-toggle" aria-expanded="false" aria-label="Show ${n} menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><ul class="sub">${sub.map(([sn, su]) => `<li><a href="${su}">${esc(sn)}</a></li>`).join("")}</ul></li>`
    : `<li><a href="${u}"${cur === u ? ' aria-current="page"' : ""}>${n}</a></li>`;
  return `<a class="skip" href="#main">Skip to content</a>
<div class="announce"><p>Handcrafted with Care <span aria-hidden="true">·</span> Personalised Creations <span aria-hidden="true">·</span> Custom Orders Available</p></div>
<header class="site-head"><div class="wrap head-row">
<button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
<a class="brand" href="/" aria-label="Resin Art Chamber home">${img("resin-art-chamber-logo", { eager: true, alt: "" })}<span>Resin Art<br>Chamber</span></a>
<nav id="nav" class="nav" aria-label="Main"><ul>${NAV.map(li).join("")}</ul></nav>
<div class="tools">
<button class="tool" data-open-search aria-label="Search">${svg("search")}</button>
<a class="tool" href="/wishlist/" aria-label="Wishlist">${svg("heart")}<span class="count" data-wish-count hidden></span></a>
<a class="tool" href="/cart/" aria-label="Shopping cart">${svg("bag")}<span class="count" data-cart-count hidden></span></a>
<a class="tool hide-sm" href="/account/" aria-label="My account">${svg("user")}</a>
</div></div>
<form class="search-bar" action="/shop/" method="get" role="search" hidden><div class="wrap"><label class="sr" for="q-top">Search resin art</label><input id="q-top" name="q" type="search" placeholder="Search earrings, pendants, bookmarks…"><button class="btn sm">Search</button></div></form>
</header>`;
}
function footer() {
  const col = (h, links) => `<div><h2>${h}</h2><ul>${links.map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join("")}</ul></div>`;
  const contact = [SITE.email && `<li>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></li>`, SITE.phone && `<li>Phone: <a href="tel:${SITE.phone}">${SITE.phone}</a></li>`, SITE.city && `<li>${esc(SITE.city)}</li>`].filter(Boolean).join("");
  return `<footer class="site-foot"><div class="wrap foot-grid">
<div class="foot-brand"><p class="foot-name">Resin Art Chamber</p><p>An Indian handmade resin art brand founded in ${SITE.founded} by ${F.name}. We make resin jewellery, bookmarks, accessories and personalised gifts, and teach resin art to a YouTube community of more than 100,000 creators.</p>
<p class="social"><a href="${SITE.youtube}" rel="noopener me">YouTube</a><a href="${SITE.instagram}" rel="noopener me">Instagram</a></p></div>
${col("Shop", COLLECTIONS.slice(0, 6).map(c => [c.name, cUrl(c)]))}
${col("Brand", [["About the brand", "/about-us/"], ["About the founder", "/founder/"], ["Resin art tutorials", "/resin-art-tutorials/"], ["Blog", "/blog/"], ["Gallery", "/gallery/"], ["FAQs", "/faq/"]])}
<div><h2>Help</h2><ul><li><a href="/contact/">Contact us</a></li><li><a href="/custom-resin-art/">Custom orders</a></li><li><a href="/shipping-policy/">Shipping policy</a></li><li><a href="/return-refund-policy/">Return &amp; refund policy</a></li><li><a href="/privacy-policy/">Privacy policy</a></li><li><a href="/terms-and-conditions/">Terms &amp; conditions</a></li>${contact}</ul></div>
</div><div class="wrap foot-base"><p>© <span data-year>2026</span> Resin Art Chamber. All rights reserved.</p><p>Designed &amp; Developed by PropScale.</p></div></footer>`;
}
function page({ path: p, title, desc, body, schema = [], noindex = false, ogImage = "floral-teardrop-resin-pendant", ogType = "website", preload }) {
  const graph = { "@context": "https://schema.org", "@graph": [orgSchema, webSchema, { "@type": "WebPage", "@id": abs(p) + "#webpage", url: abs(p), name: title, description: desc, isPartOf: { "@id": WEB_ID }, inLanguage: SITE.locale }, ...schema] };
  const og = abs(`/assets/img/${ogImage}.webp`);
  return { p, html: `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(desc)}">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(p)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="${ogType}"><meta property="og:site_name" content="Resin Art Chamber"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${abs(p)}"><meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${og}">
<meta name="theme-color" content="#34493C">
<link rel="icon" href="/assets/img/resin-art-chamber-logo.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap">
${preload ? `<link rel="preload" as="image" href="/assets/img/${preload}.webp" fetchpriority="high">` : ""}
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
</head><body>
${header(p)}
<main id="main">${body}</main>
${footer()}
<script src="/assets/catalog.js" defer></script><script src="/assets/site.js" defer></script>
</body></html>` };
}

// ---------- pages ----------
const pages = [];
const featured = PRODUCTS.filter(p => p.featured);

// HOME
{
  const cats = ["resin-jewellery", "resin-earrings", "resin-pendants", "resin-necklaces", "resin-bookmarks", "personalised-gifts", "floral-resin-jewellery", "spiritual-resin-art"].map(s => COLLECTIONS.find(c => c.slug === s));
  const homeFaq = FAQS.filter((_, i) => [0, 1, 3, 6, 7, 9, 11, 13].includes(i));
  const body = `
<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy"><p class="eyebrow">Art That Tells Your Story</p>
<h1>Handmade Resin Art, Crafted to Be Treasured</h1>
<p class="lede">Discover a beautiful collection of handmade resin art, jewellery, floral pendants, bookmarks and personalised gifts. Thoughtfully handcrafted in India, each piece brings together creativity, craftsmanship and a little bit of your personality.</p>
<div class="actions"><a class="btn" href="/shop/">Shop Resin Art</a><a class="btn ghost" href="/custom-resin-art/">Create Your Custom Piece</a></div></div>
<div class="hero-art"><figure class="hero-main">${img("floral-teardrop-resin-pendant", { eager: true, sizes: "(max-width:900px) 90vw, 560px" })}</figure>
<figure class="hero-a">${img("preserved-daisy-resin-pendant")}</figure><figure class="hero-b">${img("pressed-flower-resin-hair-clips")}</figure></div>
</div></section>

<section class="trust" aria-label="Why shop with us"><ul class="wrap">
<li><strong>Handcrafted with Care</strong><span>Poured and finished by hand</span></li>
<li><strong>Unique Artistic Designs</strong><span>No two pieces are identical</span></li>
<li><strong>Personalised Creations</strong><span>Initials, colours and flowers</span></li>
<li><strong>100K+ YouTube Community</strong><span>Silver Creator Award holder</span></li></ul></section>

<section class="band"><div class="wrap">
<div class="sec-head"><h2>Explore Our Handmade Resin Art Collection</h2><p>From delicate floral jewellery to meaningful personalised keepsakes, discover resin art products that make everyday moments a little more beautiful.</p></div>
<div class="cats">${cats.map(c => `<a class="cat" href="${cUrl(c)}"><span class="cat-img">${img(c.img)}</span><h3>${esc(c.name)}</h3><p>${esc(c.short)}</p></a>`).join("")}</div></div></section>

<section class="band alt"><div class="wrap">
<div class="sec-head row"><div><h2>Discover Your Next Favourite Resin Art Piece</h2><p>Some pieces catch your eye. Others hold a special meaning. Explore our handcrafted collection and find something that feels uniquely yours.</p></div><a class="link" href="/shop/">View all ${PRODUCTS.length} pieces</a></div>
${grid(featured)}</div></section>

<section class="band custom"><div class="wrap split">
<div><h2>Custom Resin Art That Makes Your Memories Last</h2>
<p>A favourite flower, a meaningful colour or a design that reminds you of someone special — sometimes the smallest details hold the biggest memories.</p>
<p>At Resin Art Chamber, we help turn your ideas into personalised resin creations. Whether you're looking for custom jewellery, a thoughtful gift or an artistic keepsake, we help create something that reflects your story.</p>
<a class="btn light" href="/custom-resin-art/">Request a Custom Order</a></div>
<ol class="steps"><li><h3>Share Your Idea</h3><p>Tell us what the piece is for and send a reference photo if you have one.</p></li>
<li><h3>Personalise Your Creation</h3><p>We agree the format, colours, flowers or initials with you before anything is poured.</p></li>
<li><h3>Bring Your Idea to Life</h3><p>Your piece is poured, cured and finished by hand, then packed for you.</p></li></ol></div></section>

<section class="band"><div class="wrap">
<div class="sec-head"><h2>What Makes Resin Art Chamber Different?</h2></div>
<div class="values">
<div><h3>Individually Handcrafted Creations</h3><p>Every piece is mixed, poured, sanded and finished by hand in our own studio. Nothing is mass-produced.</p></div>
<div><h3>Inspired by Nature and Everyday Life</h3><p>Daisies, ferns, leaves, moons and waves. Our designs start with things you notice on an ordinary walk.</p></div>
<div><h3>Personalisation with Purpose</h3><p>We personalise when it adds meaning, such as an initial, a festival symbol or a flower from a special day.</p></div>
<div><h3>Attention to Every Little Detail</h3><p>Smooth edges, clean colour fades and fittings chosen to suit each design.</p></div>
<div><h3>A Community Built on Creativity</h3><p>More than 100,000 people learn resin art with us on YouTube. The same knowledge goes into every piece we sell.</p></div></div></div></section>

<section class="band alt"><div class="wrap">
<div class="sec-head"><h2>Handmade Resin Art Gifts for Every Occasion</h2></div>
<div class="occasions">${OCCASIONS.map(([n, s, t]) => `<a class="occ" href="${s.startsWith("/") ? s : "/collections/" + s + "/"}"><h3>${n}</h3><p>${t}</p><span aria-hidden="true">→</span></a>`).join("")}</div></div></section>

<section class="band"><div class="wrap split story">
<div class="story-imgs"><figure>${img("pink-shimmer-resin-bangle")}</figure><figure>${img("translucent-leaf-resin-earrings")}</figure></div>
<div><h2>Your Online Destination for Handmade Resin Art in India</h2>
<p>Resin Art Chamber is an Indian handmade resin art brand specialising in resin jewellery, artistic pendants, bookmarks, personalised gifts and custom resin creations.</p>
<p>Our journey began in ${SITE.founded} with a love for art and the endless creative possibilities of resin. What started as a passion for making beautiful things has grown into a creative community that appreciates handmade craftsmanship and artistic expression.</p>
<p>For us, art doesn't have to belong in a gallery. It can be something you wear, something you gift or something you carry with you every day.</p>
<a class="link" href="/about-us/">Read our story</a></div></div></section>

<section class="band founder-band"><div class="wrap split">
<figure class="founder-photo">${F.photo ? `<img src="/assets/img/${F.photo}" alt="${F.name}, founder of Resin Art Chamber" loading="lazy">` : img("resin-art-chamber-100k-subscriber-celebration")}<figcaption>${F.photo ? F.name : "The Resin Art Chamber team celebrating 100,000 YouTube subscribers"}</figcaption></figure>
<div><h2>Meet the Artist Behind Resin Art Chamber</h2>
<p class="founder-name">${F.name}<span>${F.role}</span></p>
<p>Behind every handcrafted piece at Resin Art Chamber is a passion for creativity, craftsmanship and meaningful artistic expression. ${F.name} grew up in ${F.origin}, and started Resin Art Chamber in ${SITE.founded} with a simple belief: art becomes more special when it connects with people's lives and memories.</p>
<p>From experimenting with resin techniques to creating personalised jewellery and sharing artistic knowledge with more than 100,000 YouTube subscribers, the journey continues to be shaped by curiosity, dedication and a genuine love for handmade art.</p>
<div class="actions"><a class="btn" href="/founder/">Read ${F.name.split(" ")[0]}'s story</a><a class="btn ghost" href="${SITE.youtube}" rel="noopener">Watch on YouTube</a></div></div></div></section>

<section class="band dark"><div class="wrap">
<div class="sec-head"><h2>More Than a Resin Art Store. A Community of Creators.</h2>
<p>Resin Art Chamber's YouTube channel has passed 100,000 subscribers and received YouTube's Silver Creator Award. The channel is where we share resin techniques, project ideas and finished pieces, and the reason many customers first found us.</p></div>
<div class="milestones">
<figure>${img("youtube-silver-creator-award-resin-art-chamber")}<figcaption>YouTube Silver Creator Award, presented to Resin Art Chamber for passing 100,000 subscribers</figcaption></figure>
<figure>${img("resin-art-chamber-100k-subscriber-celebration")}<figcaption>Celebrating the 100K milestone</figcaption></figure>
<figure>${img("resin-art-chamber-100k-cake-celebration")}<figcaption>A thank-you cake for the community</figcaption></figure></div>
<p class="center"><a class="btn light" href="${SITE.youtube}" rel="noopener">Visit the YouTube channel</a></p></div></section>

<section class="band"><div class="wrap narrow center">
<h2>Loved for the Little Details</h2>
<p>We only publish genuine reviews from real customers. If you own a Resin Art Chamber piece, we would love to hear how it's going. Tag <a href="${SITE.instagram}" rel="noopener">@resinartchamber</a> on Instagram or <a href="/contact/">send us your feedback</a>.</p>
</div></section>

<section class="band alt"><div class="wrap split info">
<div><h2>What Is Resin Art?</h2>
<p class="answer">Resin art is artwork and objects made by mixing liquid resin, usually two-part epoxy or UV resin, with pigments or inclusions such as dried flowers, pouring it into a mould or bezel and letting it cure into a hard, glass-like finish. It is used for jewellery, bookmarks, keychains and decorative pieces.</p>
<h3>How are handmade resin products created?</h3><p>Resin and hardener are measured and mixed, coloured, poured in layers, left to cure, then demoulded, sanded and fitted by hand. Read <a href="/blog/how-handmade-resin-jewellery-is-made/">how handmade resin jewellery is created</a>.</p>
<h3>What makes resin art unique?</h3><p>Liquid resin moves as it cures, so colours and inclusions never settle the same way twice. Every handmade piece is one of a kind.</p></div>
<div><h3>Common resin art applications</h3><p>Jewellery and accessories such as <a href="/collections/resin-earrings/">resin earrings</a>, <a href="/collections/resin-pendants/">resin pendants</a> and <a href="/collections/resin-accessories/">hair clips and keychains</a>; stationery such as <a href="/collections/resin-bookmarks/">resin bookmarks</a>; and keepsakes that preserve flowers.</p>
<h3>Resin art for personalised gifting</h3><p>Resin can hold an initial, a name, a colour or a flower, which is why it is popular for <a href="/collections/personalised-gifts/">personalised gifts</a>.</p>
<h3>Where to buy handmade resin art in India</h3><p>Shop handmade resin art online at Resin Art Chamber, or <a href="/custom-resin-art/">request a custom piece</a>. New to the craft? Start with <a href="/blog/what-is-resin-art/">our beginner's guide</a>.</p></div></div></section>

<section class="band"><div class="wrap">
<div class="sec-head row"><div><h2>Explore Resin Art Ideas, Tutorials and Inspiration</h2></div><a class="link" href="/blog/">All articles</a></div>
<div class="posts">${[["Resin Art for Beginners", "what-is-resin-art"], ["Creative Resin Art Ideas", "resin-art-ideas-for-beginners"], ["Resin Art Techniques", "common-resin-art-mistakes"], ["Resin Jewellery Making", "how-handmade-resin-jewellery-is-made"], ["Resin Art Care and Maintenance", "how-to-care-for-resin-jewellery"], ["Personalised Gift Ideas", "personalised-resin-gift-ideas-india"]].map(([n, s]) => { const a = ARTICLES.find(x => x.slug === s); return `<a class="post" href="${bUrl(a)}"><p class="card-cat">${n}</p><h3>${esc(a.title)}</h3><p>${esc(a.meta)}</p></a>`; }).join("")}</div></div></section>

<section class="band alt"><div class="wrap narrow">
<h2>Frequently Asked Questions About Resin Art</h2>${faqList(homeFaq)}<p><a class="link" href="/faq/">See all questions</a></p></div></section>

<section class="band final"><div class="wrap narrow center">
<h2>Find a Little Art to Call Your Own</h2>
<p>Something beautiful for yourself. Something meaningful for someone special. Or something inspired entirely by your imagination.</p>
<p>Discover the creative possibilities of handmade resin art with Resin Art Chamber.</p>
<div class="actions center"><a class="btn light" href="/shop/">Shop Resin Art</a><a class="btn ghost-light" href="/custom-resin-art/">Request a Custom Order</a></div></div></section>

<section class="band news"><div class="wrap narrow center">
<h2>A Little Creativity in Your Inbox</h2>
<p>Discover new collections, creative inspiration, personalised gift ideas and updates from Resin Art Chamber.</p>
<form class="inline-form" data-form="newsletter"><label class="sr" for="news-email">Email address</label><input id="news-email" name="email" type="email" required placeholder="Your email address" autocomplete="email"><button class="btn">Subscribe</button></form>${formStatus}</div></section>`;
  pages.push(page({ path: "/", title: "Resin Art Online India | Handmade Gifts & Jewellery", desc: "Shop handmade resin art online in India at Resin Art Chamber. Explore floral resin jewellery, bookmarks, personalised gifts and custom resin creations.", body, preload: "floral-teardrop-resin-pendant",
    schema: [personSchema, { "@type": "ItemList", name: "Featured resin art", itemListElement: featured.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(pUrl(p)), name: p.name })) }] }));
}

// SHOP
{
  const cats = [...new Set(PRODUCTS.map(p => p.cat))];
  const cr = [["Home", "/"], ["Shop", "/shop/"]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap">
<div class="sec-head"><h1>Shop Handmade Resin Art</h1><p>All ${PRODUCTS.length} pieces in the Resin Art Chamber collection. Prices are shown where they are fixed; for one-of-a-kind and made-to-order pieces, ask for a price and we will reply with details.</p></div>
<div class="filters" role="search"><div class="field"><label for="q">Search</label><input id="q" type="search" placeholder="Search the collection"></div>
<div class="field"><label for="f-cat">Category</label><select id="f-cat"><option value="">All categories</option>${cats.map(c => `<option>${esc(c)}</option>`).join("")}</select></div>
<div class="field"><label for="f-sort">Sort by</label><select id="f-sort"><option value="">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A to Z</option></select></div></div>
<p class="result-count" aria-live="polite" data-count>${PRODUCTS.length} pieces</p>
<div data-shop>${grid(PRODUCTS)}</div>
<p class="empty" data-empty hidden>Nothing matches that search. Try another word, or <a href="/custom-resin-art/">ask us to make it</a>.</p></div></section>`;
  pages.push(page({ path: "/shop/", title: "Shop Resin Art Online | Handmade Resin Jewellery & Gifts", desc: "Buy resin art online from Resin Art Chamber: handmade resin earrings, pendants, necklaces, bookmarks, hair clips and personalised gifts made in India.", body,
    schema: [crumbSchema(cr), { "@type": "ItemList", name: "All resin art", numberOfItems: PRODUCTS.length, itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(pUrl(p)), name: p.name })) }] }));
}

// COLLECTIONS INDEX + EACH
{
  const cr = [["Home", "/"], ["Collections", "/collections/"]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap"><div class="sec-head"><h1>Resin Art Collections</h1><p>Browse handmade resin art by type, style and occasion.</p></div>
<div class="cats">${COLLECTIONS.map(c => `<a class="cat" href="${cUrl(c)}"><span class="cat-img">${img(c.img)}</span><h2 class="h3">${esc(c.name)}</h2><p>${esc(c.short)} <span class="muted">${c.items.length} ${c.items.length === 1 ? "piece" : "pieces"}</span></p></a>`).join("")}</div></div></section>`;
  pages.push(page({ path: "/collections/", title: "Resin Art Collections | Resin Art Chamber", desc: "Browse Resin Art Chamber collections: resin jewellery, earrings, pendants, necklaces, bookmarks, floral pieces, accessories and personalised gifts.", body, schema: [crumbSchema(cr)] }));
  for (const c of COLLECTIONS) {
    const cr2 = [...cr, [c.name, cUrl(c)]];
    const others = COLLECTIONS.filter(o => o !== c).slice(0, 5);
    const guide = { "resin-earrings": "resin-earrings-vs-traditional-earrings", "resin-bookmarks": "how-to-choose-resin-bookmark", "personalised-gifts": "guide-to-personalised-resin-gifts", "floral-resin-jewellery": "floral-resin-art-ideas", "resin-jewellery": "how-to-choose-handmade-resin-jewellery", "resin-pendants": "how-handmade-resin-jewellery-is-made", "resin-necklaces": "how-to-care-for-resin-jewellery", "spiritual-resin-art": "personalised-resin-gift-ideas-india", "resin-accessories": "floral-resin-art-ideas" }[c.slug];
    const ga = ARTICLES.find(a => a.slug === guide);
    const body2 = `${crumbs(cr2)}<section class="band top"><div class="wrap"><div class="sec-head"><h1>${esc(c.name)}</h1><p>${esc(c.intro)}</p></div>
${grid(c.items)}
<div class="col-foot"><div><h2 class="h3">Looking for something else?</h2><p>Any piece can be adapted in colour or style. <a href="/custom-resin-art/">Request a custom ${esc(c.name.toLowerCase())} piece</a>${ga ? `, or read <a href="${bUrl(ga)}">${esc(ga.title)}</a>` : ""}.</p></div>
<div><h2 class="h3">More collections</h2><p class="pills">${others.map(o => `<a href="${cUrl(o)}">${esc(o.name)}</a>`).join("")}</p></div></div></div></section>`;
    pages.push(page({ path: cUrl(c), title: c.title, desc: c.meta, body: body2, ogImage: c.img,
      schema: [crumbSchema(cr2), { "@type": "CollectionPage", "@id": abs(cUrl(c)) + "#collection", name: c.name, url: abs(cUrl(c)), mainEntity: { "@type": "ItemList", numberOfItems: c.items.length, itemListElement: c.items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(pUrl(p)), name: p.name })) } }] }));
  }
}

// PRODUCTS
for (const p of PRODUCTS) {
  const col = colOf(p);
  const cr = [["Home", "/"], ["Shop", "/shop/"], [col.name, cUrl(col)], [p.name, pUrl(p)]];
  const related = [...PRODUCTS.filter(o => o !== p && o.cat === p.cat), ...PRODUCTS.filter(o => o !== p && o.cat !== p.cat && (o.floral === p.floral))].slice(0, 4);
  const [w, h] = IMG[p.img];
  const buy = p.price
    ? `<div class="qty"><label for="qty">Quantity</label><div class="qty-ctl"><button type="button" data-qty="-1" aria-label="Decrease quantity">−</button><input id="qty" type="number" min="1" max="10" value="1" inputmode="numeric"><button type="button" data-qty="1" aria-label="Increase quantity">+</button></div></div>
<div class="actions"><button class="btn" data-add="${p.slug}" data-qty-from="qty">Add to cart</button><button class="btn ghost" data-wish="${p.slug}" aria-pressed="false">Save to wishlist</button></div>`
    : `<p class="note">This piece is priced individually because colours, inclusions and fittings vary. Ask and we will reply with the current price and availability.</p>
<div class="actions"><a class="btn" href="/custom-resin-art/?product=${p.slug}">Ask for price</a><button class="btn ghost" data-wish="${p.slug}" aria-pressed="false">Save to wishlist</button></div>`;
  const wa = SITE.whatsapp ? `<a class="link" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in the " + p.name)}" rel="noopener">Chat about this piece on WhatsApp</a>` : "";
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap product">
<div class="gallery"><figure class="g-main">${img(p.img, { eager: true, sizes: "(max-width:900px) 92vw, 520px" })}</figure></div>
<div class="p-info"><p class="card-cat"><a href="${cUrl(col)}">${esc(col.name)}</a></p><h1>${esc(p.name)}</h1>
<p class="p-price">${priceLabel(p)}</p><p class="p-lead">${esc(p.lead)}</p>
${buy}${wa}
<div class="p-desc"><h2 class="h3">About this piece</h2>${p.body.map(t => `<p>${esc(t)}</p>`).join("")}</div>
<dl class="specs"><div><dt>Category</dt><dd>${esc(p.cat)}</dd></div><div><dt>Made by</dt><dd>Handmade by Resin Art Chamber, India</dd></div>
<div><dt>Personalisation</dt><dd>${p.personal || p.custom ? "Available. Tell us your initial, name or colours when you order." : "Colour variations can be requested as a custom order."}</dd></div>
<div><dt>Variation</dt><dd>Each handmade piece may differ slightly from the photograph.</dd></div>
<div><dt>Size</dt><dd>Ask us for exact measurements before you order.</dd></div></dl>
<details class="care"><summary>Care instructions</summary><p>Keep away from water, perfume and sanitiser. Wipe with a soft dry cloth, store separately and avoid long exposure to direct sunlight or heat. <a href="/blog/how-to-care-for-resin-jewellery/">Full care guide</a>.</p></details>
<details class="care"><summary>Delivery and returns</summary><p>Delivery charges and timelines are confirmed with you before payment. See our <a href="/shipping-policy/">shipping policy</a> and <a href="/return-refund-policy/">return policy</a>.</p></details>
</div></div></section>
<section class="band alt"><div class="wrap"><h2>You may also like</h2>${grid(related)}</div></section>`;
  const schema = [crumbSchema(cr)];
  if (p.price) schema.push({ "@type": "Product", "@id": abs(pUrl(p)) + "#product", name: p.name, description: p.lead + " " + p.body[0], image: abs(`/assets/img/${p.img}.webp`), sku: "RAC-" + p.slug, category: p.cat,
    brand: { "@type": "Brand", name: SITE.name }, manufacturer: { "@id": ORG_ID },
    offers: { "@type": "Offer", url: abs(pUrl(p)), priceCurrency: "INR", price: p.price.toFixed(2), itemCondition: "https://schema.org/NewCondition", seller: { "@id": ORG_ID } } });
  pages.push(page({ path: pUrl(p), title: `${p.name} | Resin Art Chamber`, desc: `${p.lead} Handmade in India by Resin Art Chamber. ${p.price ? inr(p.price) + "." : "Price on request."}`.slice(0, 160), body, ogImage: p.img, ogType: "product", preload: p.img, schema }));
}

// CUSTOM ORDERS
{
  const cr = [["Home", "/"], ["Custom Resin Art", "/custom-resin-art/"]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap split">
<div><h1>Custom Resin Art, Made Around Your Story</h1>
<p class="answer">To order custom resin art from Resin Art Chamber, fill in the form with your idea, the type of piece and an optional reference image. We reply to discuss the design, price and timeline, and only start once you approve.</p>
<ol class="steps light"><li><h2 class="h3">Share Your Idea</h2><p>Describe the piece, who it is for and any date you are working towards.</p></li>
<li><h2 class="h3">Personalise Your Creation</h2><p>We confirm format, colours, inclusions, initials, price and timeline with you.</p></li>
<li><h2 class="h3">Bring Your Idea to Life</h2><p>We pour, cure and finish your piece by hand.</p></li></ol>
<h2 class="h3">What can we make?</h2><p>Resin jewellery, initial keychains, bookmarks and keepsakes. If you have a different idea, ask anyway. See our <a href="/collections/personalised-gifts/">personalised gifts</a> for inspiration.</p></div>
<form class="card-form" data-form="custom-order" enctype="multipart/form-data">
<h2 class="h3">Custom order enquiry</h2>
${field("name", "Your name", "text", ' required autocomplete="name"')}${field("email", "Email address", "email", ' required autocomplete="email"')}${field("whatsapp", "WhatsApp number", "tel", ' autocomplete="tel" inputmode="tel"')}
<div class="field"><label for="category">Product category</label><select id="category" name="category"><option>Resin jewellery</option><option>Keychain</option><option>Bookmark</option><option>Custom gift</option><option>Other</option></select></div>
${field("product", "Product you're asking about (optional)", "text")}${field("idea", "Describe your idea", "textarea", " required")}
<div class="field"><label for="reference">Reference image (optional)</label><input id="reference" name="reference" type="file" accept="image/*"></div>
<button class="btn">Send enquiry</button>${formStatus}</form></div></section>`;
  pages.push(page({ path: "/custom-resin-art/", title: "Custom Resin Art India | Personalised Resin Orders", desc: "Order custom resin art from Resin Art Chamber: personalised jewellery, initial keychains, bookmarks and keepsakes made to your idea in India.", body, ogImage: "mosaic-letter-resin-keychain",
    schema: [crumbSchema(cr), { "@type": "Service", name: "Custom resin art", provider: { "@id": ORG_ID }, areaServed: "IN", serviceType: "Custom handmade resin art and personalised resin gifts" }] }));
}

// ABOUT
{
  const cr = [["Home", "/"], ["About Us", "/about-us/"]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap split">
<div><h1>About Resin Art Chamber</h1>
<p class="answer">Resin Art Chamber is an Indian handmade resin art brand founded in ${SITE.founded} by ${F.name}, who grew up in ${F.origin}. We make resin jewellery, pendants, bookmarks, accessories and personalised gifts, and teach resin art to more than 100,000 YouTube subscribers.</p>
<p>We believe art doesn't have to belong in a gallery. It can be a pair of earrings, a bookmark in a favourite novel or a keychain with someone's initial. Resin makes that possible: it holds colour, light and real flowers, and keeps them for years.</p>
<h2>How we make our pieces</h2><p>Every piece is mixed, coloured and poured by hand, left to cure, then sanded and fitted with care. Because liquid resin behaves differently every time, each finished piece is one of a kind. <a href="/blog/how-handmade-resin-jewellery-is-made/">See the full process</a>.</p>
<h2>What we make</h2><p><a href="/collections/resin-jewellery/">Resin jewellery</a>, <a href="/collections/resin-bookmarks/">bookmarks</a>, <a href="/collections/resin-accessories/">accessories</a>, <a href="/collections/spiritual-resin-art/">spiritual resin art</a> and <a href="/custom-resin-art/">custom pieces</a>.</p>
<p><a class="btn" href="/founder/">Meet the founder</a></p></div>
<figure class="tall">${img("pressed-flower-resin-hair-clips")}</figure></div></section>
<section class="band dark" id="achievements"><div class="wrap"><div class="sec-head"><h2>Milestones</h2><p>In ${SITE.founded} Resin Art Chamber was a new idea. Today the YouTube channel has passed 100,000 subscribers and holds YouTube's Silver Creator Award.</p></div>
<div class="milestones"><figure>${img("youtube-silver-creator-award-resin-art-chamber")}<figcaption>Silver Creator Award</figcaption></figure><figure>${img("resin-art-chamber-100k-subscriber-celebration")}<figcaption>Celebrating 100K</figcaption></figure><figure>${img("resin-art-chamber-100k-cake-celebration")}<figcaption>A milestone celebration</figcaption></figure></div></div></section>`;
  pages.push(page({ path: "/about-us/", title: "About Resin Art Chamber | Handmade Resin Art Brand in India", desc: `Resin Art Chamber is an Indian handmade resin art brand founded in ${SITE.founded} by ${F.name}, with a 100K+ YouTube community and a Silver Creator Award.`, body, ogImage: "youtube-silver-creator-award-resin-art-chamber",
    schema: [crumbSchema(cr), personSchema, { "@type": "AboutPage", url: abs("/about-us/"), about: { "@id": ORG_ID } }] }));
}

// FOUNDER
{
  const cr = [["Home", "/"], ["About Us", "/about-us/"], [F.name, "/founder/"]];
  const body = `${crumbs(cr)}<article class="band top"><div class="wrap split founder-page">
<div class="sticky"><figure class="founder-photo">${F.photo ? `<img src="/assets/img/${F.photo}" alt="${F.name}, founder of Resin Art Chamber">` : img("resin-art-chamber-100k-subscriber-celebration")}<figcaption>${F.photo ? F.name : "The Resin Art Chamber team at the 100K celebration"}</figcaption></figure>
${F.photo ? "" : pending("add a portrait photograph of Sudhir Singh for this page.")}
<dl class="specs"><div><dt>Name</dt><dd>${F.name}</dd></div><div><dt>Role</dt><dd>${F.role}</dd></div><div><dt>From</dt><dd>Ghazipur, Uttar Pradesh</dd></div><div><dt>Founded</dt><dd>Resin Art Chamber, ${SITE.founded}</dd></div><div><dt>Recognition</dt><dd>YouTube Silver Creator Award (100,000 subscribers)</dd></div></dl>
<p class="social"><a href="${SITE.youtube}" rel="noopener">YouTube</a><a href="${SITE.instagram}" rel="noopener">Instagram</a></p></div>
<div class="prose"><p class="eyebrow">Meet the founder</p><h1>${F.name}: From a Village in Ghazipur to a Community of 100,000 Creators</h1>
<p class="answer">${esc(F.short)}</p>
${F.story.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join("")}
<div class="actions"><a class="btn" href="/shop/">Shop his work</a><a class="btn ghost" href="/custom-resin-art/">Commission a piece</a></div></div></div></article>`;
  pages.push(page({ path: "/founder/", title: `${F.name}, Founder of Resin Art Chamber | Resin Artist`, desc: `${F.name} grew up in a village in Ghazipur and founded Resin Art Chamber in ${SITE.founded}. Read the story behind the brand and its 100K+ YouTube community.`, body, ogImage: "resin-art-chamber-100k-subscriber-celebration",
    schema: [crumbSchema(cr), personSchema, { "@type": "ProfilePage", url: abs("/founder/"), mainEntity: { "@id": FOUNDER_ID } }] }));
}

// GALLERY
{
  const cr = [["Home", "/"], ["Gallery", "/gallery/"]];
  const stems = Object.keys(IMG).filter(s => s !== "resin-art-chamber-logo");
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap"><div class="sec-head"><h1>Gallery</h1><p>Handmade pieces and special moments from Resin Art Chamber, all photographed by us.</p></div>
<div class="masonry">${stems.map(s => `<figure>${img(s)}<figcaption>${esc(IMG[s][2])}</figcaption></figure>`).join("")}</div></div></section>`;
  pages.push(page({ path: "/gallery/", title: "Resin Art Gallery | Handmade Pieces by Resin Art Chamber", desc: "Original photographs of handmade resin jewellery, accessories and milestones from Resin Art Chamber.", body, schema: [crumbSchema(cr)] }));
}

// TUTORIALS
{
  const cr = [["Home", "/"], ["Resin Art Tutorials", "/resin-art-tutorials/"]];
  const topics = [["Resin Art for Beginners", ["what-is-resin-art", "resin-art-ideas-for-beginners", "common-resin-art-mistakes"]], ["Resin Art Techniques", ["what-is-epoxy-resin-art", "resin-art-vs-epoxy-art", "floral-resin-art-ideas"]], ["Resin Jewellery Making", ["how-handmade-resin-jewellery-is-made", "how-to-choose-handmade-resin-jewellery"]], ["Care and Maintenance", ["how-to-care-for-resin-jewellery", "how-long-does-resin-art-last"]]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap">
<div class="sec-head"><h1>Resin Art Tutorials</h1><p class="answer">Learn resin art with Resin Art Chamber: watch step-by-step videos on our YouTube channel, which has more than 100,000 subscribers, and use the written guides below to understand materials, techniques and care.</p>
<p><a class="btn" href="${SITE.youtube}" rel="noopener">Watch on YouTube</a></p></div>
${pending("send the links of 4 to 6 videos to feature here; we will embed them with VideoObject structured data.")}
${topics.map(([t, list]) => `<h2>${t}</h2><div class="posts">${list.map(s => { const a = ARTICLES.find(x => x.slug === s); return `<a class="post" href="${bUrl(a)}"><h3>${esc(a.title)}</h3><p>${esc(a.meta)}</p></a>`; }).join("")}</div>`).join("")}
</div></section>`;
  pages.push(page({ path: "/resin-art-tutorials/", title: "Resin Art Tutorials for Beginners | Resin Art Chamber", desc: "Free resin art tutorials and guides from Resin Art Chamber, a 100K+ subscriber YouTube channel: beginner basics, epoxy techniques, jewellery making and care.", body, schema: [crumbSchema(cr)] }));
}

// BLOG
{
  const cr = [["Home", "/"], ["Blog", "/blog/"]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap"><div class="sec-head"><h1>Resin Art Blog</h1><p>Guides, ideas and honest advice on resin art, handmade jewellery and personalised gifting.</p></div>
<div class="posts">${ARTICLES.map(a => `<a class="post" href="${bUrl(a)}"><h2 class="h3">${esc(a.title)}</h2><p>${esc(a.meta)}</p></a>`).join("")}</div></div></section>`;
  pages.push(page({ path: "/blog/", title: "Resin Art Blog | Guides, Ideas and Care Tips", desc: "Resin art guides from Resin Art Chamber: beginner basics, epoxy vs resin, jewellery care, floral ideas and personalised gift ideas in India.", body,
    schema: [crumbSchema(cr), { "@type": "Blog", url: abs("/blog/"), name: "Resin Art Chamber Blog", publisher: { "@id": ORG_ID } }] }));
  for (const a of ARTICLES) {
    const cr2 = [...cr, [a.title, bUrl(a)]];
    const cols = a.links.map(s => COLLECTIONS.find(c => c.slug === s));
    const picks = cols.flatMap(c => c.items).filter((p, i, arr) => arr.indexOf(p) === i).slice(0, 4);
    const more = ARTICLES.filter(x => x !== a).slice(0, 3);
    const body2 = `${crumbs(cr2)}<article class="band top"><div class="wrap narrow prose">
<h1>${esc(a.title)}</h1><p class="byline">By <a href="/about-us/">Resin Art Chamber</a> · <time datetime="${a.date}">20 December 2026</time></p>
<p class="answer">${esc(a.lead)}</p>
${a.sections.map(([h, html]) => `<h2>${esc(h)}</h2>${html}`).join("")}
<aside class="aside"><h2 class="h3">Shop related pieces</h2><p>${cols.map(c => `<a href="${cUrl(c)}">${esc(c.name)}</a>`).join(" · ")}</p></aside></div></article>
<section class="band alt"><div class="wrap">${grid(picks)}<h2 class="mt">Keep reading</h2><div class="posts">${more.map(x => `<a class="post" href="${bUrl(x)}"><h3>${esc(x.title)}</h3><p>${esc(x.meta)}</p></a>`).join("")}</div></div></section>`;
    pages.push(page({ path: bUrl(a), title: a.title.length > 52 ? a.title : a.title + " | Resin Art Chamber", desc: a.meta, body: body2, ogType: "article",
      schema: [crumbSchema(cr2), { "@type": "Article", headline: a.title, description: a.meta, datePublished: a.date, dateModified: a.date, inLanguage: SITE.locale, mainEntityOfPage: abs(bUrl(a)), author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, image: abs(`/assets/img/${(picks[0] || PRODUCTS[0]).img}.webp`) }] }));
  }
}

// FAQ
{
  const cr = [["Home", "/"], ["FAQs", "/faq/"]];
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap narrow"><h1>Frequently Asked Questions About Resin Art</h1><p>Short, direct answers about resin art, our products, custom orders and care.</p>${faqList(FAQS)}
<p>Still have a question? <a href="/contact/">Contact us</a>.</p></div></section>`;
  pages.push(page({ path: "/faq/", title: "Resin Art FAQs | Resin Art Chamber", desc: "Answers about resin art, epoxy resin, resin jewellery care, custom orders and buying handmade resin art online in India.", body,
    schema: [crumbSchema(cr), { "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }));
}

// CONTACT
{
  const cr = [["Home", "/"], ["Contact Us", "/contact/"]];
  const details = [SITE.email && `<li><strong>Email:</strong> <a href="mailto:${SITE.email}">${SITE.email}</a></li>`, SITE.phone && `<li><strong>Phone:</strong> <a href="tel:${SITE.phone}">${SITE.phone}</a></li>`, SITE.whatsapp && `<li><strong>WhatsApp:</strong> <a href="https://wa.me/${SITE.whatsapp}" rel="noopener">Message us</a></li>`].filter(Boolean).join("");
  const body = `${crumbs(cr)}<section class="band top"><div class="wrap split">
<div><h1>Contact Resin Art Chamber</h1><p>Questions about a piece, an order or a collaboration? Send us a message and we will reply as soon as we can. For made-to-order pieces, use the <a href="/custom-resin-art/">custom order form</a>.</p>
<ul class="plain">${details}<li><strong>Instagram:</strong> <a href="${SITE.instagram}" rel="noopener">@resinartchamber</a></li><li><strong>YouTube:</strong> <a href="${SITE.youtube}" rel="noopener">@ResinArtChamber</a></li></ul>
${details ? "" : pending("add a business email, phone or WhatsApp number and city so customers and search engines can verify the business.")}</div>
<form class="card-form" data-form="contact"><h2 class="h3">Send a message</h2>${field("c-name", "Your name", "text", ' required autocomplete="name"')}${field("c-email", "Email address", "email", ' required autocomplete="email"')}${field("c-message", "Message", "textarea", " required")}<button class="btn">Send message</button>${formStatus}</form></div></section>`;
  pages.push(page({ path: "/contact/", title: "Contact Resin Art Chamber | Handmade Resin Art India", desc: "Contact Resin Art Chamber about handmade resin jewellery, custom resin orders and collaborations.", body, schema: [crumbSchema(cr), { "@type": "ContactPage", url: abs("/contact/") }] }));
}

// CART, WISHLIST, ACCOUNT (noindex)
pages.push(page({ path: "/cart/", noindex: true, title: "Your Cart | Resin Art Chamber", desc: "Review the handmade resin art in your cart.", body: `${crumbs([["Home", "/"], ["Cart", "/cart/"]])}<section class="band top"><div class="wrap split cart-page">
<div><h1>Your cart</h1><div data-cart-list><p>Your cart is empty. <a href="/shop/">Browse the shop</a>.</p></div></div>
<form class="card-form" data-form="order-request" data-needs-cart><h2 class="h3">Request your order</h2>
<p class="note">Online payment is not switched on yet. Send this request and we will confirm availability, delivery charges and payment options with you. Nothing is charged at this step.</p>
${field("o-name", "Full name", "text", ' required autocomplete="name"')}${field("o-email", "Email address", "email", ' required autocomplete="email"')}${field("o-phone", "Phone or WhatsApp", "tel", ' required autocomplete="tel"')}${field("o-pincode", "PIN code", "text", ' required inputmode="numeric" pattern="[0-9]{6}" autocomplete="postal-code"')}${field("o-notes", "Notes (optional)", "textarea")}
<input type="hidden" name="cart" data-cart-field><button class="btn">Send order request</button>${formStatus}</form></div></section>` }));
pages.push(page({ path: "/wishlist/", noindex: true, title: "Your Wishlist | Resin Art Chamber", desc: "Pieces you've saved from Resin Art Chamber.", body: `${crumbs([["Home", "/"], ["Wishlist", "/wishlist/"]])}<section class="band top"><div class="wrap"><h1>Your wishlist</h1><p>Saved on this device.</p><div data-wish-list><p>Nothing saved yet. Tap the heart on any piece to keep it here.</p></div></div></section>` }));
pages.push(page({ path: "/account/", noindex: true, title: "My Account | Resin Art Chamber", desc: "Your Resin Art Chamber account.", body: `${crumbs([["Home", "/"], ["My Account", "/account/"]])}<section class="band top"><div class="wrap narrow"><h1>My account</h1>
<p>Customer accounts and online order tracking will be available once our checkout is connected. Until then, your <a href="/cart/">cart</a> and <a href="/wishlist/">wishlist</a> are saved on this device, and you can <a href="/contact/">contact us</a> for an update on any order.</p></div></section>` }));

// POLICIES
const policy = (slug, title, desc, html, noindex) => pages.push(page({ path: `/${slug}/`, title: `${title} | Resin Art Chamber`, desc, noindex, body: `${crumbs([["Home", "/"], [title, `/${slug}/`]])}<section class="band top"><div class="wrap narrow prose"><h1>${title}</h1><p class="byline">Last updated <time datetime="2026-12-20">20 December 2026</time></p>${html}</div></section>`, schema: [crumbSchema([["Home", "/"], [title, `/${slug}/`]])] }));
policy("shipping-policy", "Shipping Policy", "How Resin Art Chamber ships handmade resin art within India.",
  `${pending("this policy needs your delivery areas, courier, dispatch time for ready pieces, typical custom-order time, shipping charges and any free-shipping threshold. The page is hidden from search engines until these are filled in.")}
<h2>Where we deliver</h2><p>Please contact us with your PIN code before ordering and we will confirm whether we can deliver to you.</p>
<h2>Charges and timelines</h2><p>Shipping charges and the expected delivery date are confirmed with you before you pay.</p>
<h2>Packaging</h2><p>Each piece is packed to protect it from scratches and pressure in transit.</p>
<h2>Questions</h2><p><a href="/contact/">Contact us</a> about any order.</p>`, true);
policy("return-refund-policy", "Return and Refund Policy", "Returns, replacements and refunds for handmade resin art from Resin Art Chamber.",
  `${pending("state whether returns are accepted, the time window, which items are excluded (for example personalised pieces), how damage in transit is reported, and how refunds are paid. The page is hidden from search engines until confirmed.")}
<h2>Handmade variation</h2><p>Because every piece is handmade, small differences in colour, bubbles and inclusions compared with the photograph are normal and are not defects.</p>
<h2>Damage in transit</h2><p>If your order arrives damaged, contact us as soon as possible with photographs of the parcel and the piece.</p>
<h2>Personalised and custom pieces</h2><p>Personalised pieces are made to your brief. Their return terms will be confirmed with you before you approve the design.</p>`, true);
policy("privacy-policy", "Privacy Policy", "How Resin Art Chamber collects, uses and protects your personal information.",
  `<h2>What we collect</h2><p>We collect only the information you choose to send us through our forms: your name, email address, phone or WhatsApp number, PIN code, your message and any reference image you upload.</p>
<h2>How we use it</h2><p>We use it to reply to you, to discuss and fulfil your order or custom request, and, if you subscribe, to send our newsletter. We do not sell your information.</p>
<h2>Cart and wishlist</h2><p>Your cart and wishlist are stored in your own browser (local storage) and are not sent to us until you submit an order request.</p>
<h2>Third parties</h2><p>Our website loads fonts from Google Fonts. Form submissions are handled by our form provider so that they reach us. Links to YouTube and Instagram are governed by those platforms' policies.</p>
<h2>Your choices</h2><p>You can ask us to update or delete your information, or unsubscribe from the newsletter at any time, by <a href="/contact/">contacting us</a>.</p>`, false);
policy("terms-and-conditions", "Terms and Conditions", "Terms for using the Resin Art Chamber website and ordering handmade resin art.",
  `<h2>About these terms</h2><p>By using resignartchamber.in you agree to these terms. Resin Art Chamber is an Indian handmade resin art brand.</p>
<h2>Products and photographs</h2><p>All products are handmade. Colours, inclusions and sizes can vary slightly from the photographs, which are our own.</p>
<h2>Prices and orders</h2><p>Prices are in Indian rupees. Where a price is not shown, it is given on request. An order is confirmed only when we have confirmed availability, delivery charges and payment with you.</p>
<h2>Custom orders</h2><p>Custom designs are agreed in writing with you before production. Please check spellings, names and dates carefully, as these are reproduced exactly.</p>
<h2>Intellectual property</h2><p>Designs, photographs, text and videos on this website belong to Resin Art Chamber and may not be reused without permission.</p>
<h2>Contact</h2><p>Questions about these terms can be sent through our <a href="/contact/">contact page</a>.</p>`, false);

// 404
const notFound = page({ path: "/404.html", noindex: true, title: "Page Not Found | Resin Art Chamber", desc: "The page you were looking for could not be found.", body: `<section class="band top"><div class="wrap narrow center"><h1>This page has wandered off</h1><p>The link may be old or mistyped. Try the shop, or search for what you were after.</p>
<form action="/shop/" method="get" class="inline-form"><label class="sr" for="q404">Search</label><input id="q404" name="q" type="search" placeholder="Search resin art"><button class="btn">Search</button></form>
<p class="pills center"><a href="/shop/">Shop</a><a href="/collections/">Collections</a><a href="/custom-resin-art/">Custom orders</a><a href="/blog/">Blog</a></p></div></section>` });

// ---------- write ----------
fs.rmSync(OUT, { recursive: true, force: true });
const rel = (from, to) => { // from page path, to root-relative url -> relative url with index.html
  const [u, hash = ""] = to.split("#"); const [pth, q = ""] = u.split("?");
  const fromDir = from.endsWith("/") ? from : path.posix.dirname(from) + "/";
  let r = path.posix.relative(fromDir, pth) || ".";
  if (pth.endsWith("/")) r = (r === "." ? "" : r + "/") + "index.html";
  return r + (q ? "?" + q : "") + (hash ? "#" + hash : "");
};
const fix = (from, html) => MODE !== "preview" ? html : html.replace(/(href|src|action|srcset)="(\/(?!\/)[^"]*)"/g, (m, a, v) => a === "srcset" ? `${a}="${v.split(", ").map(s => { const [u, w] = s.split(" "); return rel(from, u) + " " + w; }).join(", ")}"` : `${a}="${rel(from, v)}"`);
const write = (p, html) => { const f = p.endsWith("/") ? path.join(OUT, p, "index.html") : path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, fix(p, html)); };
for (const pg of pages) write(pg.p, pg.html);
write("/404.html", notFound.html);
fs.mkdirSync(path.join(OUT, "assets/img"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "assets/img"))) fs.copyFileSync(path.join(ROOT, "assets/img", f), path.join(OUT, "assets/img", f));
for (const f of ["site.css", "site.js"]) fs.copyFileSync(path.join(ROOT, "assets", f), path.join(OUT, "assets", f));
const catalog = Object.fromEntries(PRODUCTS.map(p => [p.slug, { n: p.name, p: p.price || 0, i: p.img, u: pUrl(p) }]));
fs.writeFileSync(path.join(OUT, "assets/catalog.js"), `window.RAC=${JSON.stringify({ catalog, preview: MODE === "preview", formEndpoint: "", instagram: SITE.instagram, whatsapp: SITE.whatsapp })};`);

// sitemap, robots, redirects
const indexable = pages.filter(pg => !/noindex/.test(pg.html.slice(0, 1500)));
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${indexable.map(pg => { const pr = PRODUCTS.find(p => pUrl(p) === pg.p); return `<url><loc>${abs(pg.p)}</loc><lastmod>2026-12-20</lastmod>${pr ? `<image:image><image:loc>${abs(`/assets/img/${pr.img}.webp`)}</image:loc></image:image>` : ""}</url>`; }).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /cart/\nDisallow: /account/\nDisallow: /wishlist/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
const redirects = [["/about", "/about-us/"], ["/custom-orders", "/custom-resin-art/"], ["/tutorials", "/resin-art-tutorials/"], ["/achievements", "/about-us/#achievements"], ...PRODUCTS.map(p => [`/shop/${p.slug}`, pUrl(p)])];
fs.writeFileSync(path.join(OUT, "_redirects"), redirects.map(([a, b]) => `${a} ${b} 301`).join("\n") + "\n/* /404.html 404\n");
fs.writeFileSync(path.join(OUT, "vercel.json"), JSON.stringify({ trailingSlash: true, cleanUrls: true, redirects: redirects.filter(([a]) => !a.startsWith("/images")).map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: [{ source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }] }, null, 2));
fs.writeFileSync(path.join(OUT, ".htaccess"), `ErrorDocument 404 /404.html\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\n${redirects.filter(([a]) => !a.startsWith("/images")).map(([a, b]) => `RewriteRule ^${a.slice(1)}/?$ ${b} [L,R=301,NE]`).join("\n")}\n<IfModule mod_expires.c>\nExpiresActive On\nExpiresByType image/webp "access plus 1 year"\nExpiresByType text/css "access plus 1 month"\nExpiresByType application/javascript "access plus 1 month"\n</IfModule>\n`);
console.log(`${MODE}: ${pages.length + 1} pages -> ${OUT}`);
