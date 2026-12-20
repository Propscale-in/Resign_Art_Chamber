"use client";

import { useEffect, useState, type FormEvent } from "react";
import { products } from "@/data/products";

type InquiryKind = "contact" | "custom";
type Status = { type: "ok" | "warn"; message: string } | null;

export default function InquiryForm({ kind }: { kind: InquiryKind }) {
  const [productName, setProductName] = useState("");
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (kind !== "custom") return;
    const slug = new URLSearchParams(window.location.search).get("product");
    const product = products.find((item) => item.slug === slug);
    setProductName(product?.name ?? "");
  }, [kind]);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
    if (!endpoint) {
      setStatus({
        type: "warn",
        message:
          "Online forms are not connected yet. Please message us on Instagram.",
      });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
      });
      if (!response.ok) {
        setStatus({
          type: "warn",
          message:
            "We could not send your message. Please try again or message us on Instagram.",
        });
        return;
      }

      setStatus({
        type: "ok",
        message: "Thank you. Your message has been sent.",
      });
      form.reset();
      if (kind === "custom") setProductName("");
    } catch (error) {
      console.error("Failed to submit the enquiry form.", error);
      setStatus({
        type: "warn",
        message:
          "We could not send your message. Please try again or message us on Instagram.",
      });
    } finally {
      setSending(false);
    }
  }

  if (kind === "contact") {
    return (
      <form className="card-form" onSubmit={submitForm}>
        <h2 className="h3">Send a message</h2>
        <div className="field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="contact-phone">Phone (optional)</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <div className="field">
          <label htmlFor="contact-subject">Subject</label>
          <select id="contact-subject" name="subject" required>
            <option>Product question</option>
            <option>Order</option>
            <option>Custom order</option>
            <option>Collaboration</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
          />
        </div>
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </button>
        <p
          className={`form-status${status ? ` ${status.type}` : ""}`}
          role="status"
          aria-live="polite"
        >
          {status?.message}
        </p>
      </form>
    );
  }

  return (
    <form
      className="card-form"
      encType="multipart/form-data"
      onSubmit={submitForm}
    >
      <h2 className="h3">Custom order enquiry</h2>
      <div className="field">
        <label htmlFor="custom-name">Your name</label>
        <input
          id="custom-name"
          name="name"
          type="text"
          autoComplete="name"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="custom-email">Email address</label>
        <input
          id="custom-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="custom-whatsapp">WhatsApp number</label>
        <input
          id="custom-whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
        />
      </div>
      <div className="field">
        <label htmlFor="custom-category">Product category</label>
        <select id="custom-category" name="category" required>
          <option>Resin jewellery</option>
          <option>Keychain</option>
          <option>Bookmark</option>
          <option>Custom gift</option>
          <option>Other</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="custom-product">
          Product you&apos;re asking about (optional)
        </label>
        <input
          id="custom-product"
          name="product"
          type="text"
          value={productName}
          onChange={(event) => setProductName(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="custom-idea">Describe your idea</label>
        <textarea id="custom-idea" name="idea" rows={5} required />
      </div>
      <div className="field">
        <label htmlFor="custom-reference">Reference image (optional)</label>
        <input
          id="custom-reference"
          name="reference"
          type="file"
          accept="image/*"
        />
      </div>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send enquiry"}
      </button>
      <p
        className={`form-status${status ? ` ${status.type}` : ""}`}
        role="status"
        aria-live="polite"
      >
        {status?.message}
      </p>
    </form>
  );
}
