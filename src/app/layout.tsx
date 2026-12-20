import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { CartProvider } from "@/components/cart-provider";
import JsonLd from "@/components/json-ld";
import { onlineStoreSchema } from "@/data/organization-schema";
import { site } from "@/data/site";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500","600","700"],
  variable: "--font-serif",
  display: "swap",
});
const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata:Metadata={title:{default:"Resin Art Chamber | Handmade Resin Art & Jewellery",template:"%s | Resin Art Chamber"},description:site.description, icons:{icon:"/assets/img/resin-art-chamber-logo.webp"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning><body suppressHydrationWarning><CartProvider><SiteHeader/><main id="main">{children}</main><SiteFooter/><JsonLd data={{"@context":"https://schema.org",...onlineStoreSchema}}/></CartProvider></body></html>}