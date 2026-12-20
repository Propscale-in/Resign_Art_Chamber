import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import ShopCatalog from "@/components/shop-catalog";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Shop Resin Art Online | Handmade Resin Jewellery & Gifts";
const description =
  "Buy resin art online from Resin Art Chamber: handmade resin earrings, pendants, necklaces, bookmarks, hair clips and personalised gifts made in India.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/shop/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function ShopPage() {
  const itemList = {
    "@type": "ItemList",
    name: "All resin art",
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: new URL(`/products/${product.slug}/`, `${site.url}/`).toString(),
      name: product.name,
    })),
  };

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>Shop Handmade Resin Art</h1>
            <p>
              All {products.length} pieces in the Resin Art Chamber collection.
              Prices are shown where they are fixed; for one-of-a-kind and
              made-to-order pieces, ask for a price and we will reply with
              details.
            </p>
          </div>
          <ShopCatalog />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbListSchema(crumbs), itemList],
        }}
      />
    </>
  );
}
