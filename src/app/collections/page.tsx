import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { IMG, site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Resin Art Collections | Resin Art Chamber";
const description =
  "Browse Resin Art Chamber collections: resin jewellery, earrings, pendants, necklaces, bookmarks, floral pieces, accessories and personalised gifts.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "/collections/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/collections/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function CollectionsPage() {
  const collectionList = {
    "@type": "ItemList",
    name: "Resin art collections",
    numberOfItems: collections.length,
    itemListElement: collections.map((collection, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: new URL(
        `/collections/${collection.slug}/`,
        `${site.url}/`,
      ).toString(),
      name: collection.name,
    })),
  };

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>Resin Art Collections</h1>
            <p>Browse handmade resin art by type, style and occasion.</p>
          </div>
          <div className="cats">
            {collections.map((collection) => {
              const [width, height, alt] = IMG[collection.img];
              const count = products.filter(collection.match).length;
              return (
                <a
                  className="cat"
                  href={`/collections/${collection.slug}/`}
                  key={collection.slug}
                >
                  <span className="cat-img">
                    <Image
                      src={`/assets/img/${collection.img}.webp`}
                      width={width}
                      height={height}
                      alt={alt}
                      sizes="(max-width:600px) 50vw, 300px"
                    />
                  </span>
                  <h2 className="h3">{collection.name}</h2>
                  <p>
                    {collection.short}{" "}
                    <span className="muted">
                      {count} {count === 1 ? "piece" : "pieces"}
                    </span>
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "CollectionPage",
              name: "Resin Art Collections",
              url: new URL("/collections/", `${site.url}/`).toString(),
              mainEntity: collectionList,
            },
            collectionList,
          ],
        }}
      />
    </>
  );
}
