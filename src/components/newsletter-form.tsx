"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <form
        className="inline-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <label className="sr" htmlFor="news-email">
          Email address
        </label>
        <input
          id="news-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          autoComplete="email"
        />
        <button className="btn" type="submit">
          Subscribe
        </button>
      </form>
      <p
        className={`form-status${submitted ? " warn" : ""}`}
        role="status"
        aria-live="polite"
      >
        {submitted && (
          <>
            Online forms are not connected yet. Please message us on{" "}
            <a href={site.instagram} rel="noopener">
              Instagram
            </a>{" "}
            and we will reply there.
          </>
        )}
      </p>
    </>
  );
}
