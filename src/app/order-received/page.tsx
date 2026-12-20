import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Order received | Resin Art Chamber",
  description: "Thank you for your order.",
  robots: { index: false, follow: false },
};

export default async function OrderReceived({ searchParams }: { searchParams: Promise<{ ref?: string; utr?: string }> }) {
  const sp = await searchParams;
  const ref = (sp.ref || "").replace(/[^A-Z0-9-]/gi, "").slice(0, 20);
  const utr = (sp.utr || "").replace(/\D/g, "").slice(0, 12);
  return (
    <section className="band top">
      <div className="wrap narrow center order-ok">
        <div className="ok-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
        <h1>Thank you! We've received your order</h1>
        {ref && <p className="pay-id">Order <strong>{ref}</strong>{utr && <><br /><small>UTR {utr}</small></>}</p>}
        <p className="lede">We'll verify your UPI payment and confirm on WhatsApp or email, usually within a few hours.</p>
        <p>A copy of your order has been sent to your email. Each piece is handmade with care before dispatch.</p>
        <p className="muted">Questions? Email <a href="mailto:resinartchamber@gmail.com">resinartchamber@gmail.com</a> or call <a href="tel:+918178703729">+91 81787 03729</a> / <a href="tel:+917905214251">+91 79052 14251</a>.</p>
        <div className="actions center">
          <Link className="btn" href="/shop/">Continue shopping</Link>
          <a className="btn ghost" href="https://www.youtube.com/@ResinArtChamber" target="_blank" rel="noopener">Watch our tutorials</a>
        </div>
      </div>
    </section>
  );
}
