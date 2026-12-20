"use client";
import { useCart } from "./cart-provider";
import type { Product } from "@/data/products";
export default function AddToCart({product}:{product:Product}){const {add}=useCart();const price=product.price;if(price===undefined)return null;return <button className="button button-dark" onClick={()=>{add({slug:product.slug,name:product.name,price,image:product.image});alert("Added to your demo cart.");}}>Add to cart</button>}