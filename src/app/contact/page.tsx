import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import InquiryForm from "@/components/inquiry-form";
import JsonLd from "@/components/json-ld";
import SocialLinks from "@/components/social-links";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Contact Resin Art Chamber | Handmade Resin Art India";
const description =
  "Contact Resin Art Chamber about handmade resin jewellery, custom resin orders and collaborations.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact Us", href: "/contact/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/contact/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function ContactPage() {
  const location = `${site.city}, India`;
  const locationHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap split">
          <div>
            <h1>Contact Resin Art Chamber</h1>
            <p>
              Questions about a piece, an order or a collaboration? Send us a
              message and we will reply as soon as we can. For made-to-order
              pieces, use the{" "}
              <a href="/custom-resin-art/">custom order form</a>.
            </p>
            <aside className="band dark contact-card">
              <h2 className="h3" style={{ color: "#fff" }}>
                Get in touch
              </h2>
              <dl className="contact-details">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd className="contact-phone-list">
                    {site.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>
                    <a href={locationHref} rel="noopener">
                      {location}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="contact-follow">
                <h3>Follow us</h3>
                <SocialLinks className="social-icons" />
              </div>
              <a className="btn ghost-light contact-order" href="/custom-resin-art/">
                Custom orders
              </a>
              <p className="contact-reply">
                We usually reply on Instagram or email.
              </p>
            </aside>
          </div>
          <InquiryForm kind="contact" />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "ContactPage",
              url: new URL("/contact/", `${site.url}/`).toString(),
            },
          ],
        }}
      />
    </>
  );
}
