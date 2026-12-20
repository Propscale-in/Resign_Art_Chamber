/* Resin Art Chamber — progressive enhancement. All content works without this file. */
{
const R = window.RAC || { catalog: {} };
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const script = $$("script[src]").find(s => /assets\/site\.js/.test(s.src));
const BASE = script ? script.src.replace(/assets\/site\.js.*$/, "") : "/";
const link = u => BASE + u.replace(/^\//, "") + (R.preview && u.endsWith("/") ? "index.html" : "");
const imgSrc = i => BASE + "assets/img/" + i + ".webp";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const inr = n => "₹" + n.toLocaleString("en-IN");
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let cart = store.get("rac-cart", {}), wish = store.get("rac-wish", []);

function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
  document.body.append(t); setTimeout(() => t.remove(), 2600);
}
function counts() {
  const c = Object.values(cart).reduce((a, b) => a + b, 0);
  $$("[data-cart-count]").forEach(e => { e.textContent = c; e.hidden = !c; });
  $$("[data-wish-count]").forEach(e => { e.textContent = wish.length; e.hidden = !wish.length; });
  $$("[data-wish]").forEach(b => b.setAttribute("aria-pressed", wish.includes(b.dataset.wish)));
}
function saveCart() { store.set("rac-cart", cart); counts(); renderCart(); }

// navigation
const menuBtn = $(".menu-btn"), nav = $("#nav");
menuBtn?.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); menuBtn.setAttribute("aria-label", o ? "Close menu" : "Open menu"); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav?.classList.contains("open")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); menuBtn.focus(); } });
$$(".sub-toggle").forEach(b => b.addEventListener("click", () => { const li = b.parentElement, o = li.classList.toggle("open"); b.setAttribute("aria-expanded", o); }));
const sb = $(".search-bar");
$("[data-open-search]")?.addEventListener("click", () => { sb.hidden = !sb.hidden; if (!sb.hidden) $("input", sb).focus(); });

// cart + wishlist buttons
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const s = add.dataset.add, item = R.catalog[s]; if (!item || !item.p) return;
    const q = add.dataset.qtyFrom ? Math.max(1, Math.min(10, parseInt($("#" + add.dataset.qtyFrom).value) || 1)) : 1;
    cart[s] = Math.min(10, (cart[s] || 0) + q); saveCart(); toast(`${item.n} added to your cart`);
  }
  const w = e.target.closest("[data-wish]");
  if (w) {
    const s = w.dataset.wish, i = wish.indexOf(s);
    i > -1 ? wish.splice(i, 1) : wish.push(s); store.set("rac-wish", wish); counts(); renderWish();
    toast(i > -1 ? "Removed from wishlist" : "Saved to wishlist");
  }
  const qb = e.target.closest("[data-qty]");
  if (qb) { const inp = $("input", qb.parentElement); inp.value = Math.max(1, Math.min(10, (parseInt(inp.value) || 1) + +qb.dataset.qty)); }
  const cq = e.target.closest("[data-cq]");
  if (cq) { const s = cq.dataset.slug; cart[s] = Math.max(0, Math.min(10, (cart[s] || 0) + +cq.dataset.cq)); if (!cart[s]) delete cart[s]; saveCart(); }
  const rm = e.target.closest("[data-rm]");
  if (rm) { delete cart[rm.dataset.rm]; saveCart(); }
});

// cart page
function renderCart() {
  const box = $("[data-cart-list]"); if (!box) return;
  const items = Object.entries(cart).filter(([s]) => R.catalog[s]);
  const field = $("[data-cart-field]");
  if (!items.length) { box.innerHTML = `<p>Your cart is empty. <a href="${link("/shop/")}">Browse the shop</a>.</p>`; if (field) field.value = ""; return; }
  let sub = 0;
  box.innerHTML = items.map(([s, q]) => { const it = R.catalog[s]; sub += it.p * q;
    return `<div class="cart-item"><img src="${imgSrc(it.i)}" alt="" width="80" height="100"><div><h2><a href="${link(it.u)}">${esc(it.n)}</a></h2><p class="muted">${inr(it.p)} each</p>
<div class="qty-ctl"><button type="button" data-cq="-1" data-slug="${s}" aria-label="Decrease quantity of ${esc(it.n)}">−</button><input value="${q}" readonly aria-label="Quantity"><button type="button" data-cq="1" data-slug="${s}" aria-label="Increase quantity of ${esc(it.n)}">+</button></div></div>
<div><p><strong>${inr(it.p * q)}</strong></p><button class="rm" data-rm="${s}">Remove</button></div></div>`; }).join("")
    + `<div class="subtotal"><span>Subtotal</span><span>${inr(sub)}</span></div><p class="note">Delivery charges are confirmed with you before payment.</p>`;
  if (field) field.value = items.map(([s, q]) => `${R.catalog[s].n} x${q} @ ${inr(R.catalog[s].p)}`).join("; ") + `; subtotal ${inr(sub)}`;
}
function renderWish() {
  const box = $("[data-wish-list]"); if (!box) return;
  const items = wish.filter(s => R.catalog[s]);
  if (!items.length) { box.innerHTML = `<p>Nothing saved yet. Tap the heart on any piece to keep it here.</p>`; return; }
  box.innerHTML = `<div class="grid">${items.map(s => { const it = R.catalog[s];
    return `<article class="card"><a class="card-img" href="${link(it.u)}"><img src="${imgSrc(it.i)}" alt="" loading="lazy"></a><div class="card-body"><h3><a href="${link(it.u)}">${esc(it.n)}</a></h3><p class="price">${it.p ? inr(it.p) : "Price on request"}</p>
<div class="card-actions">${it.p ? `<button class="btn sm" data-add="${s}">Add to cart</button>` : `<a class="btn sm" href="${link("/custom-resin-art/")}?product=${s}">Ask for price</a>`}<button class="btn sm ghost" data-wish="${s}" aria-pressed="true">Remove</button></div></div></article>`; }).join("")}</div>`;
}

// shop filter / sort / search
const shop = $("[data-shop]");
if (shop) {
  const g = $(".grid", shop), cards = $$(".card", g), q = $("#q"), cat = $("#f-cat"), sort = $("#f-sort");
  const params = new URLSearchParams(location.search); if (params.get("q")) q.value = params.get("q");
  const run = () => {
    const term = q.value.trim().toLowerCase(), c = cat.value; let n = 0;
    cards.forEach(el => { const show = (!c || el.dataset.cat === c) && (!term || term.split(/\s+/).every(t => el.dataset.text.includes(t))); el.hidden = !show; if (show) n++; });
    const s = sort.value, sorted = [...cards].sort((a, b) => s === "name" ? a.dataset.name.localeCompare(b.dataset.name) : s === "price-asc" ? (+a.dataset.price || 1e9) - (+b.dataset.price || 1e9) : s === "price-desc" ? +b.dataset.price - +a.dataset.price : cards.indexOf(a) - cards.indexOf(b));
    sorted.forEach(el => g.append(el));
    $("[data-count]").textContent = n + (n === 1 ? " piece" : " pieces"); $("[data-empty]").hidden = n > 0;
  };
  [q, cat, sort].forEach(el => el.addEventListener("input", run)); run();
}

// prefill custom form from ?product=
const prod = new URLSearchParams(location.search).get("product");
if (prod && $("#product") && R.catalog[prod]) { $("#product").value = R.catalog[prod].n; $("#idea").placeholder = `I'd like to know the price and availability of the ${R.catalog[prod].n}.`; }

// forms: post to the configured endpoint; never fake success
$$("form[data-form]").forEach(f => f.addEventListener("submit", async e => {
  e.preventDefault();
  const status = f.querySelector(".form-status") || f.nextElementSibling;
  const say = (msg, cls) => { if (status) { status.className = "form-status " + cls; status.innerHTML = msg; } };
  if (f.hasAttribute("data-needs-cart") && !Object.keys(cart).length) return say("Your cart is empty. Add a piece before sending an order request.", "warn");
  if (!R.formEndpoint) return say(`Online forms are not connected yet. Please message us on <a href="${R.instagram}" rel="noopener">Instagram</a>${R.whatsapp ? ` or <a href="https://wa.me/${R.whatsapp}" rel="noopener">WhatsApp</a>` : ""} and we will reply there.`, "warn");
  const btn = f.querySelector("button[type=submit],button:not([type])"); btn.disabled = true; say("Sending…", "");
  try {
    const fd = new FormData(f); fd.append("form", f.dataset.form); fd.append("page", location.href);
    const res = await fetch(R.formEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(res.status);
    say(f.dataset.form === "newsletter" ? "Thank you for subscribing." : "Thank you. We have received your message and will reply soon.", "ok");
    f.reset(); if (f.dataset.form === "order-request") { cart = {}; saveCart(); }
  } catch { say("Sorry, that didn't send. Please try again, or message us on Instagram.", "warn"); }
  btn.disabled = false;
}));

$$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));
counts(); renderCart(); renderWish();
}
