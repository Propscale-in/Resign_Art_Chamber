import type { Metadata } from "next";
import PolicyContent from "@/components/policy-content";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Shipping Policy";
const description =
  "How Resin Art Chamber ships handmade resin art within India.";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: `${title} | Resin Art Chamber`,
    description,
    path: "/shipping-policy/",
    image: "floral-teardrop-resin-pendant",
    robots: { index: false, follow: true },
  });
}

export default function ShippingPolicyPage() {
  return (
    <PolicyContent title={title} path="/shipping-policy/">
      <p className="pending" role="note">
        <strong>Awaiting confirmation:</strong> this policy needs your delivery
        areas, courier, dispatch time for ready pieces, typical custom-order
        time, shipping charges and any free-shipping threshold. The page is
        hidden from search engines until these are filled in.
      </p>
      <h2>Where we deliver</h2>
      <p>
        Please contact us with your PIN code before ordering and we will
        confirm whether we can deliver to you.
      </p>
      <h2>Charges and timelines</h2>
      <p>
        Shipping charges and the expected delivery date are confirmed with you
        before you pay.
      </p>
      <h2>Packaging</h2>
      <p>
        Each piece is packed to protect it from scratches and pressure in
        transit.
      </p>
      <h2>Questions</h2>
      <p>
        <a href="/contact/">Contact us</a> about any order.
      </p>
    </PolicyContent>
  );
}
