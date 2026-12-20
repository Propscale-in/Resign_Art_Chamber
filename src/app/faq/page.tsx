import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import { faqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Resin Art FAQs | Resin Art Chamber";
const description =
  "Answers about resin art, epoxy resin, resin jewellery care, custom orders and buying handmade resin art online in India.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "FAQs", href: "/faq/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/faq/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function FAQPage() {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap narrow">
          <h1>Frequently Asked Questions About Resin Art</h1>
          <p>
            Short, direct answers about resin art, our products, custom orders
            and care.
          </p>
          <div className="faq">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  <h3>{question}</h3>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p>
            Still have a question? <a href="/contact/">Contact us</a>.
          </p>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "FAQPage",
              mainEntity: faqs.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: answer,
                },
              })),
            },
          ],
        }}
      />
    </>
  );
}
