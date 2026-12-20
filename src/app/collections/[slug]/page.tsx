import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import ProductCard from "@/components/product-card";
import { articles } from "@/data/articles";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const collectionGuides: Record<string, string> = {
  "resin-earrings": "resin-earrings-vs-traditional-earrings",
  "resin-bookmarks": "how-to-choose-resin-bookmark",
  "personalised-gifts": "guide-to-personalised-resin-gifts",
  "floral-resin-jewellery": "floral-resin-art-ideas",
  "resin-jewellery": "how-to-choose-handmade-resin-jewellery",
  "resin-pendants": "how-handmade-resin-jewellery-is-made",
  "resin-necklaces": "how-to-care-for-resin-jewellery",
  "spiritual-resin-art": "personalised-resin-gift-ideas-india",
  "resin-accessories": "floral-resin-art-ideas",
};

function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};

  return pageMetadata({
    title: collection.title,
    description: collection.meta,
    path: `/collections/${collection.slug}/`,
    image: collection.img,
  });
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const items = products.filter(collection.match);
  const href = `/collections/${collection.slug}/`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections/" },
    { name: collection.name, href },
  ];
  const otherCollections = collections
    .filter((other) => other !== collection)
    .slice(0, 5);
  const guideSlug = collectionGuides[collection.slug];
  const guide = articles.find((article) => article.slug === guideSlug);
  const itemList = {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: new URL(
        `/products/${product.slug}/`,
        `${site.url}/`,
      ).toString(),
      name: product.name,
    })),
  };
  const collectionSchema = {
    "@type": "CollectionPage",
    "@id": new URL(`${href}#collection`, `${site.url}/`).toString(),
    name: collection.name,
    url: new URL(href, `${site.url}/`).toString(),
    mainEntity: itemList,
  };

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>{collection.name}</h1>
            <p>{collection.intro}</p>
          </div>
          <div className="grid">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="col-foot">
            <div>
              <h2 className="h3">Looking for something else?</h2>
              <p>
                Any piece can be adapted in colour or style.{" "}
                <a href="/custom-resin-art/">
                  Request a custom {collection.name.toLowerCase()} piece
                </a>
                {guide && (
                  <>
                    , or read{" "}
                    <a href={`/blog/${guide.slug}/`}>{guide.title}</a>
                  </>
                )}
                .
              </p>
            </div>
            <div>
              <h2 className="h3">More collections</h2>
              <p className="pills">
                {otherCollections.map((other) => (
                  <a
                    href={`/collections/${other.slug}/`}
                    key={other.slug}
                  >
                    {other.name}
                  </a>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbListSchema(crumbs), collectionSchema],
        }}
      />
    </>
  );
}
