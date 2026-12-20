export type Product = {
  slug: string; name: string; category: string; price?: number;
  image: string; description: string; featured?: boolean;
};
export const products: Product[] = [
  { slug: "om-resin-pendant", name: "Om Resin Pendant", category: "Pendants", price: 499, image: "/images/om-pendant.webp", description: "A vibrant handmade resin pendant featuring an Om-inspired design.", featured: true },
  { slug: "krishna-resin-bookmark", name: "Krishna Resin Bookmark", category: "Bookmarks", price: 399, image: "/images/krishna-bookmark.webp", description: "A personalised resin bookmark featuring a devotional artwork design.", featured: true },
  { slug: "floral-resin-pendant", name: "Floral Resin Pendant", category: "Pendants", price: 599, image: "/images/floral-pendant.webp", description: "A delicate floral keepsake preserved in a glossy resin pendant.", featured: true },
  { slug: "custom-resin-gift", name: "Custom Resin Keepsake", category: "Custom Gifts", price: 699, image: "/images/floral-pendant.webp", description: "A made-to-order resin keepsake. Contact us to discuss your idea." },
  { slug: "amber-swirl-earrings", name: "Amber Swirl Resin Earrings", category: "Earrings", image: "/images/amber-swirl-earrings.png", description: "Handmade resin drop earrings with warm amber swirls and a silver-tone finish." },
  { slug: "purple-wave-earrings", name: "Purple Wave Resin Earrings", category: "Earrings", image: "/images/purple-wave-earrings.png", description: "Statement resin earrings with a flowing purple-and-clear wave design." },
  { slug: "mosaic-moon-pendant", name: "Colorful Mosaic Moon Pendant", category: "Pendants", image: "/images/mosaic-moon-pendant.png", description: "A crescent-shaped pendant filled with bright, multicoloured resin." },
  { slug: "green-cluster-earrings", name: "Green Cluster Resin Earrings", category: "Earrings", image: "/images/green-cluster-earrings.png", description: "Playful green resin drops arranged in a delicate cluster design." },
  { slug: "daisy-pendant", name: "Preserved Daisy Resin Pendant", category: "Pendants", image: "/images/daisy-pendant.png", description: "A resin pendant featuring a preserved daisy against a dark background." },
  { slug: "purple-cluster-earrings", name: "Purple Cluster Statement Earrings", category: "Earrings", image: "/images/purple-cluster-earrings.png", description: "A pair of statement earrings with glossy purple and clear resin drops." },
  { slug: "red-flower-earrings", name: "Red Flower Resin Studs", category: "Earrings", image: "/images/red-flower-earrings.png", description: "Bright red flower-shaped resin studs with dark centres." },
  { slug: "pink-resin-bangle", name: "Pink Shimmer Resin Bangle", category: "Bracelets", image: "/images/pink-resin-bangle.png", description: "A glossy circular bangle with a soft pink and lilac shimmer." },
  { slug: "mosaic-square-pendant", name: "Colorful Mosaic Square Pendant", category: "Pendants", image: "/images/mosaic-square-pendant.png", description: "A geometric resin pendant with a vivid multicoloured mosaic design." },
  { slug: "silver-leaf-earrings", name: "Silver Leaf Resin Earrings", category: "Earrings", image: "/images/silver-leaf-earrings.png", description: "Light-catching silver-tone earrings with a cascading leaf-inspired shape." },
  { slug: "mosaic-letter-keychain", name: "Mosaic Letter Resin Keychain", category: "Keychains", image: "/images/mosaic-letter-keychain.png", description: "A personalised initial keychain with a colourful resin mosaic and metal ring." },
  { slug: "translucent-leaf-earrings", name: "Translucent Leaf Resin Earrings", category: "Earrings", image: "/images/translucent-leaf-earrings.png", description: "Delicate translucent resin earrings shaped like fine-veined leaves." },
  { slug: "blue-purple-wave-earrings", name: "Blue and Purple Wave Earrings", category: "Earrings", image: "/images/blue-purple-wave-earrings.png", description: "Slim resin drop earrings blending deep blue into violet." },
  { slug: "amethyst-drop-necklace", name: "Amethyst Drop Necklace", category: "Necklaces", image: "/images/amethyst-drop-necklace.png", description: "A necklace featuring a row of glossy purple resin drops." },
  { slug: "pressed-flower-hair-clips", name: "Pressed Flower Resin Hair Clips", category: "Hair Accessories", image: "/images/pressed-flower-hair-clips.png", description: "Resin hair clips decorated with delicate pressed flowers." },
  { slug: "botanical-triangle-pendant", name: "Botanical Triangle Resin Pendant", category: "Pendants", image: "/images/botanical-triangle-pendant.png", description: "A triangular resin pendant with a colourful botanical floral design." },
];
