import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import { articles } from "@/data/articles";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Resin Art Blog | Guides, Ideas and Care Tips";
const description =
  "Resin art guides from Resin Art Chamber: beginner basics, epoxy vs resin, jewellery care, floral ideas and personalised gift ideas in India.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/blog/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>Resin Art Blog</h1>
            <p>
              Guides, ideas and honest advice on resin art, handmade jewellery
              and personalised gifting.
            </p>
          </div>
          <div className="posts">
            {articles.map((article) => (
              <Link
                className="post"
                href={`/blog/${article.slug}/`}
                key={article.slug}
              >
                <h2 className="h3">{article.title}</h2>
                <p>{article.metaDescription ?? article.meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "Blog",
              url: new URL("/blog/", `${site.url}/`).toString(),
              name: "Resin Art Chamber Blog",
            },
          ],
        }}
      />
    </>
  );
}
