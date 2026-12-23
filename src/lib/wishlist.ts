export const WISHLIST_CHANGE_EVENT = "rac-wishlist-change";

export function readWishlist(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem("rac-wish") ?? "[]");
    return Array.isArray(stored)
      ? stored.filter((slug): slug is string => typeof slug === "string")
      : [];
  } catch (error) {
    console.error("Failed to load the wishlist from local storage.", error);
    return [];
  }
}

export function writeWishlist(slugs: string[]): boolean {
  try {
    localStorage.setItem("rac-wish", JSON.stringify(slugs));
    window.dispatchEvent(new Event(WISHLIST_CHANGE_EVENT));
    return true;
  } catch (error) {
    console.error("Failed to save the wishlist to local storage.", error);
    return false;
  }
}
