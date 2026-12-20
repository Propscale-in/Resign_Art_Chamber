"use client";

import { useState } from "react";

export default function OrderForm() {
  const [attempted, setAttempted] = useState(false);

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        setAttempted(true);
      }}
    >
      <label>
        Your name
        <input required placeholder="Full name" />
      </label>
      <label>
        Email address
        <input type="email" required placeholder="you@example.com" />
      </label>
      <label>
        WhatsApp number
        <input placeholder="Include country code" />
      </label>
      <label>
        Product category
        <select>
          <option>Resin jewellery</option>
          <option>Keychain</option>
          <option>Bookmark</option>
          <option>Custom gift</option>
          <option>Other</option>
        </select>
      </label>
      <label className="full-field">
        Describe your idea
        <textarea
          required
          rows={5}
          placeholder="Tell us about the design, colours and details you have in mind."
        />
      </label>
      <label className="full-field">
        Reference image (optional)
        <input type="file" accept="image/*" />
      </label>
      <button className="button button-dark" type="submit">
        Send enquiry
      </button>
      {attempted && (
        <p className="form-note" role="status">
          This form cannot submit your enquiry yet. Please use our{" "}
          <a href="/contact/">contact page</a> instead.
        </p>
      )}
    </form>
  );
}
