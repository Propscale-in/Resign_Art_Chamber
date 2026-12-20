import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { CartProvider } from "@/components/cart-provider";
import { site } from "@/data/site";
export const metadata:Metadata={title:{default:"Resin Art Chamber | Handmade Resin Art & Jewellery",template:"%s | Resin Art Chamber"},description:site.description, icons:{icon:"/images/rac-logo.webp"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><CartProvider><SiteHeader/><main>{children}</main><SiteFooter/></CartProvider></body></html>}