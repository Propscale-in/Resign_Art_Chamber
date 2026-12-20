import type { Metadata } from "next";
import PolicyContent from "@/components/policy-content";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Return and Refund Policy";
const description =
  "Returns, replacements and refunds for handmade resin art from Resin Art Chamber.";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: `${title} | Resin Art Chamber`,
    description,
    path: "/return-refund-policy/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function ReturnRefundPolicyPage() {
  return (
    <PolicyContent title={title} path="/return-refund-policy/">
      <h2>Handmade variation</h2>
      <p>
        Because every piece is handmade, small differences in colour, bubbles
        and inclusions compared with the photograph are normal and are not
        defects.
      </p>
      <h2>Eligible refunds</h2>
      <p>
        Refunds are accepted if a product arrives broken or does not match your
        order. Personalised and custom pieces are also covered when they arrive
        broken or mismatched.
      </p>
      <h2>Reporting a problem</h2>
      <p>
        Contact us within 48 hours of delivery and provide an unboxing video
        along with photos of the parcel and product as proof of opening and
        condition. You can reach us through our <a href="/contact/">contact page</a>.
      </p>
      <h2>Refund method</h2>
      <p>
        Approved refunds are issued to the original payment method.
      </p>
    </PolicyContent>
  );
}
