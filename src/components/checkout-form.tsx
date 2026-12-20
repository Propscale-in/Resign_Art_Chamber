"use client";
// UPI checkout (no payment gateway). Step 1: delivery details. Step 2: pay by UPI QR/app, then enter UTR.

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { getProduct, useCheckoutCart } from "@/lib/checkout-adapter";

const UPI_ID = process.env.NEXT_PUBLIC_UPI_ID || "";
const PAYEE = "Resin Art Chamber";
const SHIPPING = Math.max(0, Number(process.env.NEXT_PUBLIC_SHIPPING_FEE_INR || 0));
const FORM_KEY = "rac-checkout-form";
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const STATES = ["Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"];

type Form = { name: string; email: string; phone: string; address1: string; address2: string; city: string; state: string; pincode: string; notes: string };
const EMPTY: Form = { name: "", email: "", phone: "", address1: "", address2: "", city: "", state: "Uttar Pradesh", pincode: "", notes: "" };

function validate(f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please enter a valid email.";
  if (!/^[6-9]\d{9}$/.test(f.phone)) e.phone = "Enter a 10-digit mobile number.";
  if (f.address1.trim().length < 5) e.address1 = "Please enter your house and street.";
  if (f.city.trim().length < 2) e.city = "Please enter your city.";
  if (!/^\d{6}$/.test(f.pincode)) e.pincode = "Enter a 6-digit PIN code.";
  return e;
}

const newRef = () => "RAC-" + Date.now().toString(36).toUpperCase().slice(-6) + Math.random().toString(36).slice(2, 4).toUpperCase();

export default function CheckoutForm() {
  const router = useRouter();
  const { items, ready, clear } = useCheckoutCart();
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [ref, setRef] = useState("");
  const [qr, setQr] = useState("");
  const [utr, setUtr] = useState("");
  const [hp, setHp] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{ kind: "" | "warn" | "info"; msg: string }>({ kind: "", msg: "" });

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(FORM_KEY) || "null"); if (s) setF({ ...EMPTY, ...s }); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(FORM_KEY, JSON.stringify(f)); } catch {} }, [f]);

  const lines = useMemo(() => items.map((it) => ({ ...it, p: getProduct(it.slug) })).filter((l) => l.p), [items]);
  const subtotal = lines.reduce((s, l) => s + l.p!.price * l.qty, 0);
  const total = subtotal + SHIPPING;
  const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(PAYEE)}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent(ref)}`;

  useEffect(() => {
    if (step === 2 && UPI_ID) QRCode.toDataURL(upiLink, { width: 260, margin: 1, color: { dark: "#263B32", light: "#FFFFFF" } }).then(setQr).catch(() => setQr(""));
  }, [step, upiLink]);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    let v = e.target.value;
    if (k === "phone") v = v.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").slice(0, 10);
    if (k === "pincode") v = v.replace(/\D/g, "").slice(0, 6);
    setF((x) => ({ ...x, [k]: v }));
  };

  function toPayment(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) { setStatus({ kind: "warn", msg: "Please fix the highlighted fields." }); return; }
    if (!UPI_ID) { setStatus({ kind: "warn", msg: "UPI payment is not set up yet. Please message us on WhatsApp or Instagram to order." }); return; }
    setRef(newRef()); setStatus({ kind: "", msg: "" }); setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    const clean = utr.replace(/\s/g, "");
    if (!/^\d{12}$/.test(clean)) { setStatus({ kind: "warn", msg: "Enter the 12-digit UPI transaction ID (UTR / UPI Ref No.) from your payment app." }); return; }
    setBusy(true); setStatus({ kind: "info", msg: "Placing your order…" });
    try {
      const res = await fetch("/api/checkout/upi-order", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, utr: clean, items: lines.map((l) => ({ slug: l.slug, qty: l.qty })), customer: f, website: hp }),
      });
      const out = await res.json();
      if (!res.ok || !out.ok) throw new Error(out.error || "Could not place the order.");
      clear();
      router.push(`/order-received/?ref=${encodeURIComponent(ref)}&utr=${clean}`);
    } catch (err) {
      setBusy(false);
      setStatus({ kind: "warn", msg: (err as Error).message });
    }
  }

  async function copyUpi() {
    try { await navigator.clipboard.writeText(UPI_ID); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  }

  if (!ready) return <div className="checkout-skeleton" aria-busy="true" />;
  if (!lines.length) return (
    <div className="cart-empty"><h2>Your cart is empty</h2><p>Add a handmade piece to your cart before checking out.</p><Link className="btn" href="/shop/">Shop Resin Art</Link></div>
  );

  const field = (k: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={`field${errors[k] ? " has-error" : ""}`}>
      <label htmlFor={`co-${k}`}>{label}</label>
      <input id={`co-${k}`} name={k} value={f[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <p className="field-err">{errors[k]}</p>}
    </div>
  );

  const summary = (
    <aside className="cart-summary">
      <h2 className="h3">Order summary</h2>
      <ul className="sum-items">
        {lines.map((l) => (
          <li key={l.slug}><img src={`/assets/img/${l.p!.img}.webp`} alt="" width={56} height={70} /><span className="sum-name">{l.p!.name}<small>Qty {l.qty}</small></span><span>{inr(l.p!.price * l.qty)}</span></li>
        ))}
      </ul>
      <div className="sum-row"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
      <div className="sum-row"><span>Shipping</span><span>{SHIPPING ? inr(SHIPPING) : "Free"}</span></div>
      <div className="sum-row total"><span>Total</span><span>{inr(total)}</span></div>
      <Link className="link" href="/cart/">Edit cart</Link>
    </aside>
  );

  return (
    <>
      <ol className="co-steps" aria-label="Checkout steps">
        <li className={step === 1 ? "on" : "done"}><span>1</span> Delivery details</li>
        <li className={step === 2 ? "on" : ""}><span>2</span> Pay with UPI</li>
      </ol>

      <div className="checkout-layout">
        {step === 1 ? (
          <form className="card-form" onSubmit={toPayment} noValidate>
            <h2 className="h3">Contact details</h2>
            {field("name", "Full name", { autoComplete: "name" })}
            <div className="two">
              {field("email", "Email address", { type: "email", autoComplete: "email" })}
              {field("phone", "Mobile number (WhatsApp)", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", placeholder: "10-digit mobile" })}
            </div>
            <h2 className="h3 mt-s">Delivery address</h2>
            {field("address1", "House / flat, street", { autoComplete: "address-line1" })}
            {field("address2", "Area, landmark (optional)", { autoComplete: "address-line2" })}
            <div className="three">
              {field("city", "City", { autoComplete: "address-level2" })}
              <div className="field"><label htmlFor="co-state">State</label>
                <select id="co-state" value={f.state} onChange={set("state")} autoComplete="address-level1">{STATES.map((s) => <option key={s}>{s}</option>)}</select></div>
              {field("pincode", "PIN code", { inputMode: "numeric", autoComplete: "postal-code" })}
            </div>
            <div className="field"><label htmlFor="co-notes">Order notes (optional)</label>
              <textarea id="co-notes" rows={3} value={f.notes} onChange={set("notes")} placeholder="Gift message, personalisation details…" /></div>
            <button className="btn block pay-btn">Continue to payment · {inr(total)}</button>
            {status.msg && <p className={`form-status ${status.kind}`} role="status">{status.msg}</p>}
          </form>
        ) : (
          <form className="card-form upi-pay" onSubmit={placeOrder} noValidate>
            <h2 className="h3">Pay {inr(total)} with UPI</h2>
            <p className="muted">Order reference <strong>{ref}</strong>. Pay the <strong>exact amount</strong>, then enter your transaction ID below.</p>

            <div className="upi-box">
              <div className="upi-qr">
                {qr ? <img src={qr} alt={`UPI QR code to pay ${inr(total)} to ${PAYEE}`} width={220} height={220} /> : <div className="qr-wait" />}
                <p>Scan with any UPI app</p>
              </div>
              <div className="upi-alt">
                <a className="btn block upi-app" href={upiLink}>Pay {inr(total)} with UPI app</a>
                <p className="upi-apps">Google Pay · PhonePe · Paytm · BHIM</p>
                <div className="upi-id"><span>UPI ID</span><strong>{UPI_ID}</strong><button type="button" className="link-btn" onClick={copyUpi}>{copied ? "Copied ✓" : "Copy"}</button></div>
                <p className="upi-amt">Amount: <strong>{inr(total)}</strong></p>
              </div>
            </div>

            <div className="field utr">
              <label htmlFor="co-utr">UPI transaction ID (UTR / UPI Ref No.)</label>
              <input id="co-utr" inputMode="numeric" placeholder="12-digit number, e.g. 412345678901" value={utr} onChange={(e) => setUtr(e.target.value.replace(/[^\d ]/g, "").slice(0, 14))} />
              <p className="hint">Find it in your UPI app under the payment details after paying.</p>
            </div>
            <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} name="website" />
            <button className="btn block pay-btn" disabled={busy}>{busy ? "Please wait…" : "I have paid · Place order"}</button>
            <button type="button" className="link-btn back" onClick={() => setStep(1)}>← Edit delivery details</button>
            <p className="secure">We dispatch after your payment is verified. We'll confirm on WhatsApp or email.</p>
            {status.msg && <p className={`form-status ${status.kind}`} role="status" aria-live="polite">{status.msg}</p>}
          </form>
        )}
        {summary}
      </div>
    </>
  );
}
