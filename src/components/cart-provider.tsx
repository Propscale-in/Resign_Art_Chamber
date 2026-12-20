"use client";
import { createContext,useContext,useEffect,useMemo,useState } from "react";
type Item={slug:string;name:string;price:number;image:string;qty:number};
type Ctx={items:Item[];add:(item:Omit<Item,"qty">)=>void;remove:(slug:string)=>void;setQty:(slug:string,qty:number)=>void;clear:()=>void};
const CartContext=createContext<Ctx|null>(null);
export function CartProvider({children}:{children:React.ReactNode}){const [items,setItems]=useState<Item[]>([]);
useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("rac-cart")||"[]"))}catch{}},[]);
useEffect(()=>{localStorage.setItem("rac-cart",JSON.stringify(items))},[items]);
const value=useMemo<Ctx>(()=>({items,add:item=>setItems(old=>{const found=old.find(x=>x.slug===item.slug);return found?old.map(x=>x.slug===item.slug?{...x,qty:x.qty+1}:x):[...old,{...item,qty:1}]}),remove:slug=>setItems(old=>old.filter(x=>x.slug!==slug)),setQty:(slug,qty)=>setItems(old=>old.map(x=>x.slug===slug?{...x,qty:Math.max(1,qty)}:x)),clear:()=>setItems([])}),[items]);
return <CartContext.Provider value={value}>{children}</CartContext.Provider>}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used inside CartProvider");return value}
