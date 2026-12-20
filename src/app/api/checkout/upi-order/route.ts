import { NextResponse } from "next/server";
import { serverPrice, SHIPPING_FEE } from "@/lib/server-catalog";
import { mailerReady, sendMail, esc } from "@/lib/mailer";

export const runtime = "nodejs";

type Customer = { name: string; email: string; phone: string; address1: string; address2?: string; city: string; state: string; pincode: string; notes?: string };
type Body = { ref: string; utr: string; items: { slug: string; qty: number }[]; customer: Customer; website?: string };

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export async function POST(req: Request) {
  if (!mailerReady() || !process.env.ORDER_NOTIFY_EMAIL) {
    return NextResponse.json({ error: "Online ordering is not set up yet. Please message us on WhatsApp or Instagram to place your order." }, { status: 503 });
  }

  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (b.website) return NextResponse.json({ ok: true, ref: "RAC-0" }); // spam bot honeypot: silently ignore

  const c = b.customer || ({} as Customer);
  const ref = String(b.ref || "");
  const utr = String(b.utr || "").replace(/\s/g, "");
  if (!/^RAC-[A-Z0-9]{6,12}$/.test(ref)) return NextResponse.json({ error: "Invalid order reference." }, { status: 400 });
  if (!/^\d{12}$/.test(utr)) return NextResponse.json({ error: "Please enter the 12-digit UPI transaction ID (UTR)." }, { status: 400 });
  if (!c.name || !/^\S+@\S+\.\S+$/.test(c.email || "") || !/^[6-9]\d{9}$/.test(c.phone || "") || !c.address1 || !c.city || !c.state || !/^\d{6}$/.test(c.pincode || "")) {
    return NextResponse.json({ error: "Please check your delivery details." }, { status: 400 });
  }

  const lines: { name: string; qty: number; price: number }[] = [];
  for (const it of Array.isArray(b.items) ? b.items.slice(0, 30) : []) {
    const p = serverPrice(String(it.slug));
    if (!p) return NextResponse.json({ error: "An item in your cart is no longer available." }, { status: 400 });
    lines.push({ name: p.name, qty: Math.min(10, Math.max(1, Math.floor(Number(it.qty) || 1))), price: p.price });
  }
  if (!lines.length) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const total = subtotal + SHIPPING_FEE;
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const addr = [c.address1, c.address2, `${c.city}, ${c.state} ${c.pincode}`].filter(Boolean).map(esc).join("<br>");
  const rows = lines.map((l) => `<tr><td style="padding:6px 8px;border-bottom:1px solid #eee">${esc(l.name)}</td><td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:center">${l.qty}</td><td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">${inr(l.price * l.qty)}</td></tr>`).join("");
  const table = `<table style="border-collapse:collapse;width:100%;max-width:560px;font:14px Arial,sans-serif">${rows}
<tr><td style="padding:6px 8px">Shipping</td><td></td><td style="padding:6px 8px;text-align:right">${SHIPPING_FEE ? inr(SHIPPING_FEE) : "Free"}</td></tr>
<tr><td style="padding:8px;font-weight:bold">Total</td><td></td><td style="padding:8px;text-align:right;font-weight:bold">${inr(total)}</td></tr></table>`;

  const ownerHtml = `<div style="font:14px Arial,sans-serif;color:#263B32">
<h2 style="color:#34493C;margin:0 0 6px">New order ${esc(ref)}: ${inr(total)}</h2>
<p style="margin:0 0 12px;color:#7A3E12;background:#FFF4E5;padding:10px;border-radius:6px"><b>Payment to verify:</b> check your bank/UPI app for <b>${inr(total)}</b> with UTR <b>${esc(utr)}</b> before dispatching.</p>
<p><b>Date:</b> ${when}<br><b>Order ref:</b> ${esc(ref)}<br><b>UTR:</b> ${esc(utr)}</p>${table}
<h3 style="color:#34493C">Customer</h3><p>${esc(c.name)}<br>📞 <a href="tel:+91${esc(c.phone)}">+91 ${esc(c.phone)}</a> · <a href="https://wa.me/91${esc(c.phone)}">WhatsApp</a><br>✉️ ${esc(c.email)}</p>
<h3 style="color:#34493C">Deliver to</h3><p>${addr}</p>${c.notes ? `<h3 style="color:#34493C">Notes</h3><p>${esc(c.notes)}</p>` : ""}</div>`;

  const customerHtml = `<div style="font:14px Arial,sans-serif;color:#263B32;max-width:560px">
<h2 style="color:#34493C;margin:0 0 6px">Thank you, ${esc(c.name.split(" ")[0])}! We've received your order.</h2>
<p>Order reference: <b>${esc(ref)}</b><br>UPI transaction ID (UTR): <b>${esc(utr)}</b></p>
<p>We'll verify your UPI payment and confirm dispatch on WhatsApp or email. Each piece is handmade with care.</p>${table}
<h3 style="color:#34493C">Delivery address</h3><p>${addr}</p>
<p style="color:#62665B">Questions? Reply to this email or call +91 81787 03729 / +91 79052 14251.<br>Resin Art Chamber · Varanasi, Uttar Pradesh</p></div>`;

  try {
    await sendMail(process.env.ORDER_NOTIFY_EMAIL!, `🛍️ New order ${ref}: ${inr(total)} · ${c.name} · UTR ${utr}`, ownerHtml, c.email);
  } catch (e) {
    console.error("Order email failed", (e as Error)?.message);
    return NextResponse.json({ error: "We couldn't submit your order. Please try again, or send your UTR to us on WhatsApp." }, { status: 502 });
  }
  try { await sendMail(c.email, `Your Resin Art Chamber order ${ref} is received`, customerHtml); } catch { /* the owner already has the order */ }

  return NextResponse.json({ ok: true, ref });
}
