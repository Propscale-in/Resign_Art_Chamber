"use client";
import Link from "next/link";
import { createContext,useContext,useEffect,useMemo,useRef,useState } from "react";
type Item={slug:string;name:string;price:number;image:string;qty:number};
type CartToast={id:number;productName:string};
type Ctx={items:Item[];loaded:boolean;add:(item:Omit<Item,"qty">,qty?:number)=>void;remove:(slug:string)=>void;setQty:(slug:string,qty:number)=>void;clear:()=>void};
function clampQuantity(qty:number){return Math.max(1,Math.min(10,Math.floor(Number.isFinite(qty)?qty:1)))}
function isItem(value:unknown):value is Item{
  if(typeof value!=="object"||value===null)return false;
  const item=value as Record<string,unknown>;
  return typeof item.slug==="string"&&typeof item.name==="string"&&typeof item.price==="number"&&Number.isFinite(item.price)&&typeof item.image==="string"&&typeof item.qty==="number"&&Number.isFinite(item.qty);
}
const CartContext=createContext<Ctx|null>(null);
export function CartProvider({children}:{children:React.ReactNode}){
const [items,setItems]=useState<Item[]>([]);
const [loaded,setLoaded]=useState(false);
const [toast,setToast]=useState<CartToast|null>(null);
const toastId=useRef(0);
useEffect(()=>{
  try{
    const stored=localStorage.getItem("rac-cart");
    const parsed:unknown=stored?JSON.parse(stored):[];
    if(!Array.isArray(parsed)||!parsed.every(isItem))throw new TypeError("Stored cart has an invalid format.");
    setItems(parsed.map(item=>({...item,qty:clampQuantity(item.qty)})));
  }catch(error){
    console.error("Failed to load the cart from local storage.",error);
  }finally{
    setLoaded(true);
  }
},[]);
useEffect(()=>{
  if(!loaded)return;
  try{
    localStorage.setItem("rac-cart",JSON.stringify(items));
  }catch(error){
    console.error("Failed to save the cart to local storage.",error);
  }
},[items,loaded]);
useEffect(()=>{
  if(!toast)return;
  const timeout=window.setTimeout(()=>setToast(null),2500);
  return ()=>window.clearTimeout(timeout);
},[toast]);
const value=useMemo<Ctx>(()=>({
  items,
  loaded,
  add:(item,qty=1)=>{
    const amount=clampQuantity(qty);
    setItems(old=>{
      const found=old.find(x=>x.slug===item.slug);
      return found
        ?old.map(x=>x.slug===item.slug?{...x,qty:clampQuantity(x.qty+amount)}:x)
        :[...old,{...item,qty:amount}];
    });
    setToast({id:++toastId.current,productName:item.name});
  },
  remove:slug=>setItems(old=>old.filter(x=>x.slug!==slug)),
  setQty:(slug,qty)=>setItems(old=>old.map(x=>x.slug===slug?{...x,qty:clampQuantity(qty)}:x)),
  clear:()=>setItems([]),
}),[items,loaded]);
return (
  <CartContext.Provider value={value}>
    {children}
    {toast&&(
      <div className="cart-toast" role="status">
        <span>{toast.productName} added to your cart</span>
        <Link href="/cart/" onClick={()=>setToast(null)}>View cart</Link>
      </div>
    )}
  </CartContext.Provider>
)}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used inside CartProvider");return value}
