import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { CartProvider } from "@/components/cart-provider";
import JsonLd from "@/components/json-ld";
import { onlineStoreSchema } from "@/data/organization-schema";
import { site } from "@/data/site";

export const metadata:Metadata={title:{default:"Resin Art Chamber | Handmade Resin Art & Jewellery",template:"%s | Resin Art Chamber"},description:site.description, icons:{icon:"/assets/img/resin-art-chamber-logo.webp"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap" /></head><body suppressHydrationWarning><CartProvider><SiteHeader/><main id="main">{children}</main><SiteFooter/><JsonLd data={{"@context":"https://schema.org",...onlineStoreSchema}}/></CartProvider></body></html>}