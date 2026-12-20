"use client";

import Link from "next/link";
import Breadcrumbs from "@/components/breadcrumbs";
import { useCart } from "@/components/cart-provider";
import { products } from "@/data/products";

const categoryBySlug = new Map(products.map((product) => [product.slug, product.category]));

function getShippingFee() {
  const configuredFee = process.env.NEXT_PUBLIC_SHIPPING_FEE_INR;
  if (configuredFee === undefined || configuredFee.trim() === "") return 0;

  const fee = Number(configuredFee);
  if (!Number.isFinite(fee) || fee < 0) {
    throw new Error("NEXT_PUBLIC_SHIPPING_FEE_INR must be a non-negative number.");
  }
  return fee;
}

const SHIPPING_FEE = getShippingFee();
const formatPrice = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Cart", href: "/cart/" },
];

export default function CartView() {
  const { items, loaded, remove, setQty } = useCart();

  if (!loaded) return null;

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + SHIPPING_FEE;

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="band top">
        <div className="wrap">
          <h1>Your cart</h1>
          <p className="muted">{count} items</p>
          {items.length === 0 ? (
            <div className="cart-empty">
              <h2>Your cart is empty</h2>
              <p>Discover handmade resin jewellery, bookmarks and gifts.</p>
              <Link className="btn" href="/shop/">
                Shop Resin Art
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {items.map((item) => {
                  const productHref = `/products/${item.slug}/`;
                  const quantity = Math.min(10, Math.max(1, item.qty));

                  return (
                    <article className="cart-row" key={item.slug}>
                      <Link className="cart-thumb" href={productHref}>
                        <img
                          src={item.image}
                          alt={item.name}
                          width={110}
                          height={138}
                        />
                      </Link>
                      <div className="cart-info">
                        <p className="card-cat">
                          {categoryBySlug.get(item.slug) ?? "Resin Art"}
                        </p>
                        <h2 className="cart-name">
                          <Link href={productHref}>{item.name}</Link>
                        </h2>
                        <p className="muted">{formatPrice(item.price)} each</p>
                        <div className="cart-actions">
                          <div className="qty-ctl">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              disabled={quantity <= 1}
                              onClick={() => setQty(item.slug, quantity - 1)}
                            >
                              −
                            </button>
                            <input
                              readOnly
                              value={quantity}
                              aria-label="Quantity"
                            />
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              disabled={quantity >= 10}
                              onClick={() => setQty(item.slug, quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            className="link-btn"
                            type="button"
                            onClick={() => remove(item.slug)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <p className="cart-line">
                        {formatPrice(item.price * quantity)}
                      </p>
                    </article>
                  );
                })}
              </div>
              <aside className="cart-summary">
                <h2 className="h3">Order summary</h2>
                <div className="sum-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="sum-row">
                  <span>Shipping</span>
                  <span>
                    {SHIPPING_FEE === 0 ? "Free" : formatPrice(SHIPPING_FEE)}
                  </span>
                </div>
                <div className="sum-row total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <Link className="btn block" href="/checkout/">
                  Proceed to checkout
                </Link>
                <p className="secure">
                  Secure UPI payment by Razorpay. Pay with Google Pay, PhonePe,
                  Paytm or any UPI app.
                </p>
                <Link className="link" href="/shop/">
                  Continue shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
