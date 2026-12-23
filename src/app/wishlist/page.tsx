import type { Metadata } from "next";
import WishlistView from "@/components/wishlist-view";

export const metadata: Metadata = {
  title: "Your Wishlist",
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return <WishlistView />;
}
