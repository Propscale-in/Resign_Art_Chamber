"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
const links = [["Home","/"],["Shop","/shop"],["About","/about"],["Gallery","/gallery"],["Tutorials","/tutorials"],["Custom Orders","/custom-orders"],["Contact","/contact"]];
export default function SiteHeader() {
  const [open,setOpen] = useState(false);
  return <header className="site-header"><div className="announcement">Handmade with care · Personalised resin creations</div><div className="nav-wrap">
    <Link href="/" className="brand"><Image src="/images/rac-logo.webp" alt="Resin Art Chamber logo" width={52} height={52}/><span>RESIN ART CHAMBER<small>HANDMADE • PERSONALised • CREATIVE</small></span></Link>
    <nav className={open ? "nav-links open" : "nav-links"}>{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}</nav>
    <div className="nav-actions"><Link className="cart-link" href="/cart" aria-label="Shopping cart"><ShoppingBag size={19}/></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>
  </div></header>;
}