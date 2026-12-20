import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout | Resin Art Chamber",
  description: "Complete your Resin Art Chamber order and pay by UPI.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol><li><Link href="/">Home</Link></li><li><Link href="/cart/">Cart</Link></li><li aria-current="page">Checkout</li></ol>
      </nav>
      <section className="band top">
        <div className="wrap">
          <h1>Checkout</h1>
          <p className="muted">Enter your delivery details, then pay by UPI and share your transaction ID.</p>
          <CheckoutForm />
        </div>
      </section>
    </>
  );
}
