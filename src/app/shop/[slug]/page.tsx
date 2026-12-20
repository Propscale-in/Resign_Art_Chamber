import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import AddToCart from "@/components/add-to-cart";
import { site } from "@/data/site";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)return notFound();const wa=site.whatsappNumber?`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Hello, I am interested in "+p.name)}`:undefined;return <div className="detail-layout"><div className="detail-image"><Image src={p.image} alt={p.name} fill priority sizes="50vw"/></div><div className="detail-copy"><span className="eyebrow">{p.category}</span><h1>{p.name}</h1><div className="detail-price">{p.price === undefined ? "Price on request" : `₹${p.price.toLocaleString("en-IN")}`}</div><p>{p.description}</p><p className="muted">Each handmade piece may have subtle variations, making your creation unique.</p>{p.price !== undefined && <AddToCart product={p}/ >}{wa ? <a className="button button-outline" href={wa} target="_blank" rel="noreferrer">Enquire on WhatsApp</a> : <Link className="button button-outline" href="/custom-orders">Request a quote</Link>}</div></div>}