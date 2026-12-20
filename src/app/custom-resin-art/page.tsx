import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import InquiryForm from "@/components/inquiry-form";
import JsonLd from "@/components/json-ld";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Custom Resin Art India | Personalised Resin Orders";
const description =
  "Order custom resin art from Resin Art Chamber: personalised jewellery, initial keychains, bookmarks and keepsakes made to your idea in India.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Custom Resin Art", href: "/custom-resin-art/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/custom-resin-art/",
    image: "mosaic-letter-resin-keychain",
  });
}

export default function CustomResinArtPage() {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap split">
          <div>
            <h1>Custom Resin Art, Made Around Your Story</h1>
            <p className="answer">
              To order custom resin art from Resin Art Chamber, fill in the
              form with your idea, the type of piece and an optional reference
              image. We reply to discuss the design, price and timeline, and
              only start once you approve.
            </p>
            <ol className="steps light">
              <li>
                <h2 className="h3">Share Your Idea</h2>
                <p>
                  Describe the piece, who it is for and any date you are working
                  towards.
                </p>
              </li>
              <li>
                <h2 className="h3">Personalise Your Creation</h2>
                <p>
                  We confirm format, colours, inclusions, initials, price and
                  timeline with you.
                </p>
              </li>
              <li>
                <h2 className="h3">Bring Your Idea to Life</h2>
                <p>We pour, cure and finish your piece by hand.</p>
              </li>
            </ol>
            <h2 className="h3">What can we make?</h2>
            <p>
              Resin jewellery, initial keychains, bookmarks and keepsakes. If
              you have a different idea, ask anyway. See our{" "}
              <a href="/collections/personalised-gifts/">
                personalised gifts
              </a>{" "}
              for inspiration.
            </p>
          </div>
          <InquiryForm kind="custom" />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "Service",
              name: "Custom resin art",
              provider: { "@id": `${site.url}/#organization` },
              areaServed: "IN",
              serviceType:
                "Custom handmade resin art and personalised resin gifts",
            },
          ],
        }}
      />
    </>
  );
}
