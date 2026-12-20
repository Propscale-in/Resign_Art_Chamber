import Image from "next/image";
import Link from "next/link";
import AddToCart from "@/components/add-to-cart";
import WishlistButton from "@/components/wishlist-button";
import { IMG } from "@/data/site";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const [width, height, alt] = IMG[product.img];
  const productHref = `/products/${product.slug}/`;

  return (
    <article
      className="card"
      data-cat={product.cat}
      data-price={product.price ?? 0}
      data-name={product.name}
      data-text={`${product.name} ${product.cat} ${product.lead}`.toLowerCase()}
    >
      <Link className="card-img" href={productHref}>
        <Image
          src={`/assets/img/${product.img}.webp`}
          width={width}
          height={height}
          alt={alt}
          sizes="(max-width:600px) 50vw, 300px"
        />
      </Link>
      <WishlistButton productSlug={product.slug} productName={product.name} />
      <div className="card-body">
        <p className="card-cat">{product.cat}</p>
        <h3>
          <Link href={productHref}>{product.name}</Link>
        </h3>
        <p className="price">
          {product.price === undefined
            ? "Price on request"
            : `₹${product.price.toLocaleString("en-IN")}`}
        </p>
        <div className="card-actions">
          <Link className="btn sm ghost" href={productHref}>
            View product
          </Link>
          {product.price !== undefined ? (
            <AddToCart product={product} />
          ) : (
            <Link
              className="btn sm ghost"
              href={`/custom-resin-art/?product=${product.slug}`}
            >
              Ask for price
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
