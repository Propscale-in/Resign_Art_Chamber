import type { Metadata } from "next";
import PolicyContent from "@/components/policy-content";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Privacy Policy";
const description =
  "How Resin Art Chamber collects, uses and protects your personal information.";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: `${title} | Resin Art Chamber`,
    description,
    path: "/privacy-policy/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function PrivacyPolicyPage() {
  return (
    <PolicyContent title={title} path="/privacy-policy/">
      <h2>What we collect</h2>
      <p>
        We collect only the information you choose to send us through our
        forms: your name, email address, phone or WhatsApp number, PIN code,
        your message and any reference image you upload.
      </p>
      <h2>How we use it</h2>
      <p>
        We use it to reply to you, to discuss and fulfil your order or custom
        request, and, if you subscribe, to send our newsletter. We do not sell
        your information.
      </p>
      <h2>Cart and wishlist</h2>
      <p>
        Your cart and wishlist are stored in your own browser (local storage)
        and are not sent to us until you submit an order request.
      </p>
      <h2>Third parties</h2>
      <p>
        Our website loads fonts from Google Fonts. Form submissions are handled
        by our form provider so that they reach us. Links to YouTube and
        Instagram are governed by those platforms&apos; policies.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us to update or delete your information, or unsubscribe
        from our newsletter at any time, by{" "}
        <a href="/contact/">contacting us</a>.
      </p>
    </PolicyContent>
  );
}
