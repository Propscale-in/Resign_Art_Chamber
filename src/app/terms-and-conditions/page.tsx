import type { Metadata } from "next";
import PolicyContent from "@/components/policy-content";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Terms and Conditions";
const description =
  "Terms for using the Resin Art Chamber website and ordering handmade resin art.";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: `${title} | Resin Art Chamber`,
    description,
    path: "/terms-and-conditions/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function TermsAndConditionsPage() {
  return (
    <PolicyContent title={title} path="/terms-and-conditions/">
      <h2>About these terms</h2>
      <p>
        By using resignartchamber.in you agree to these terms. Resin Art
        Chamber is an Indian handmade resin art brand.
      </p>
      <h2>Products and photographs</h2>
      <p>
        All products are handmade. Colours, inclusions and sizes can vary
        slightly from the photographs, which are our own.
      </p>
      <h2>Prices and orders</h2>
      <p>
        Prices are in Indian rupees. Where a price is not shown, it is given on
        request. An order is confirmed only when we have confirmed availability,
        delivery charges and payment with you.
      </p>
      <h2>Custom orders</h2>
      <p>
        Custom designs are agreed in writing with you before production. Please
        check spellings, names and dates carefully, as these are reproduced
        exactly.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Designs, photographs, text and videos on this website belong to Resin
        Art Chamber and may not be reused without permission.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through our{" "}
        <a href="/contact/">contact page</a>.
      </p>
    </PolicyContent>
  );
}
