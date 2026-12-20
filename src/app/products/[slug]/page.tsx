import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import ProductCard from "@/components/product-card";
import ProductPurchase from "@/components/product-purchase";
import WishlistButton from "@/components/wishlist-button";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { IMG, site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

function getProductCollection(product: (typeof products)[number]) {
  return (
    collections.find(
      (collection) =>
        collection.slug !== "resin-jewellery" && collection.match(product),
    ) ?? collections[0]
  );
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  const description =
    `${product.lead} Handmade in India by Resin Art Chamber. ${product.price === undefined ? "Price on request." : `₹${product.price.toLocaleString("en-IN")}.`}`.slice(
      0,
      160,
    );

  return pageMetadata({
    title: `${product.name} | Resin Art Chamber`,
    description,
    path: `/products/${product.slug}/`,
    image: product.img,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getProductCollection(product);
  const collectionHref = `/collections/${collection.slug}/`;
  const productHref = `/products/${product.slug}/`;
  const [width, height, alt] = IMG[product.img];
  const related = [
    ...products.filter(
      (other) => other !== product && other.cat === product.cat,
    ),
    ...products.filter(
      (other) =>
        other !== product &&
        other.cat !== product.cat &&
        other.floral === product.floral,
    ),
  ].slice(0, 4);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop/" },
    { name: collection.name, href: collectionHref },
    { name: product.name, href: productHref },
  ];
  const productSchema = {
    "@type": "Product",
    "@id": new URL(`${productHref}#product`, `${site.url}/`).toString(),
    name: product.name,
    description: `${product.lead} ${product.body[0]}`,
    image: new URL(
      `/assets/img/${product.img}.webp`,
      `${site.url}/`,
    ).toString(),
    sku: `RAC-${product.slug}`,
    category: product.cat,
    brand: { "@type": "Brand", name: site.name },
    manufacturer: { "@id": `${site.url}/#organization` },
    offers:
      product.price === undefined
        ? undefined
        : {
            "@type": "Offer",
            url: new URL(productHref, `${site.url}/`).toString(),
            priceCurrency: "INR",
            price: product.price.toFixed(2),
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": `${site.url}/#organization` },
          },
  };

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap product">
          <div className="gallery">
            <figure className="g-main">
              <Image
                src={`/assets/img/${product.img}.webp`}
                alt={alt}
                width={width}
                height={height}
                priority
                unoptimized
                sizes="(max-width:900px) 92vw, 520px"
              />
            </figure>
          </div>
          <div className="p-info">
            <p className="card-cat">
              <a href={collectionHref}>{collection.name}</a>
            </p>
            <h1>{product.name}</h1>
            <p className="p-price">
              {product.price === undefined
                ? "Price on request"
                : `₹${product.price.toLocaleString("en-IN")}`}
            </p>
            <p className="p-lead">{product.lead}</p>
            {product.price === undefined ? (
              <>
                <p className="note">
                  This piece is priced individually because colours, inclusions
                  and fittings vary. Ask and we will reply with the current
                  price and availability.
                </p>
                <div className="actions">
                  <a
                    className="btn"
                    href={`/custom-resin-art/?product=${product.slug}`}
                  >
                    Ask for price
                  </a>
                  <WishlistButton
                    productSlug={product.slug}
                    productName={product.name}
                    variant="action"
                  />
                </div>
              </>
            ) : (
              <ProductPurchase product={product} />
            )}
            <div className="p-desc">
              <h2 className="h3">About this piece</h2>
              {product.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="specs">
              <div>
                <dt>Category</dt>
                <dd>{product.cat}</dd>
              </div>
              <div>
                <dt>Made by</dt>
                <dd>Handmade by Resin Art Chamber, India</dd>
              </div>
              <div>
                <dt>Personalisation</dt>
                <dd>
                  {product.personal || product.custom
                    ? "Available. Tell us your initial, name or colours when you order."
                    : "Colour variations can be requested as a custom order."}
                </dd>
              </div>
              <div>
                <dt>Variation</dt>
                <dd>
                  Each handmade piece may differ slightly from the photograph.
                </dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>Ask us for exact measurements before you order.</dd>
              </div>
            </dl>
            <details className="care">
              <summary>Care instructions</summary>
              <p>
                Keep away from water, perfume and sanitiser. Wipe with a soft
                dry cloth, store separately and avoid long exposure to direct
                sunlight or heat.{" "}
                <a href="/blog/how-to-care-for-resin-jewellery/">
                  Full care guide
                </a>
                .
              </p>
            </details>
            <details className="care">
              <summary>Delivery and returns</summary>
              <p>
                Delivery charges and timelines are confirmed with you before
                payment. See our <a href="/shipping-policy/">shipping policy</a>{" "}
                and <a href="/return-refund-policy/">return policy</a>.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap">
          <h2>You may also like</h2>
          <div className="grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbListSchema(crumbs), productSchema],
        }}
      />
    </>
  );
}
