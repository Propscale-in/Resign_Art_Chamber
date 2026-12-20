import { products } from "@/data/products";

export { products };

export function getServerProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function serverPrice(
  slug: string,
): { name: string; price: number } | null {
  const product = products.find((candidate) => candidate.slug === slug);
  if (
    !product ||
    typeof product.price !== "number" ||
    !Number.isFinite(product.price) ||
    product.price <= 0
  ) {
    return null;
  }
  return { name: product.name, price: product.price };
}

const configuredShippingFee = process.env.SHIPPING_FEE_INR;
const shippingFee =
  configuredShippingFee === undefined || configuredShippingFee.trim() === ""
    ? 0
    : Number(configuredShippingFee);

if (!Number.isFinite(shippingFee) || shippingFee < 0) {
  throw new Error("SHIPPING_FEE_INR must be a non-negative number.");
}

export const SHIPPING_FEE = shippingFee;
