export type SiteData = {
  name: string; url: string; locale: string; tagline: string; youtube: string; instagram: string;
  email: string; phones: string[]; whatsapp: string; city: string; facebook: string; founded: string;
  founder: { name: string; role: string; origin: string; photo: string; short: string; story: [string, string][] };
};
export type ImageInfo = readonly [width: number, height: number, alt: string];

const SITE: SiteData = {
  name: "Resin Art Chamber",
  url: "https://resignartchamber.in",
  locale: "en-IN",
  tagline: "Handmade resin art, jewellery and personalised gifts, crafted in India",
  youtube: "https://www.youtube.com/@ResinArtChamber",
  instagram: "https://www.instagram.com/resinartchamber/",
  email: "resinartchamber@gmail.com",
  phones: ["+91 81787 03729", "+91 79052 14251"],
  whatsapp: "",         // digits only with country code, e.g. 9198xxxxxxxx
  city: "Varanasi, Uttar Pradesh",
  facebook: "https://www.facebook.com/p/Resin-Art-Chamber-61580320521629/",
  founded: "2022",
  founder: {
    name: "Sudhir Singh",
    role: "Founder & Resin Artist",
    origin: "a small village in Ghazipur, Uttar Pradesh",
    photo: "", // PENDING: add a portrait (e.g. sudhir-singh-founder-resin-art-chamber.webp)
    short: "Sudhir Singh grew up in a small village in Ghazipur, Uttar Pradesh, and started Resin Art Chamber in 2022. What began as one person experimenting with resin has grown into a handmade brand and a YouTube community of more than 100,000 creators.",
    story: [
      ["Where it began", "Sudhir Singh comes from a small village in Ghazipur, Uttar Pradesh. Village life teaches you to notice small things: a wild flower at the edge of a field, the colour of the evening sky, the care that goes into anything made by hand. Those details stayed with him, and they still shape the pieces Resin Art Chamber makes today."],
      ["The first pour", "In 2022 Sudhir started Resin Art Chamber with a simple idea: art should not only hang on gallery walls. It can be worn, gifted and carried through an ordinary day. Resin was the perfect material for that, because it can hold a pressed flower, a favourite colour or a meaningful symbol and keep it for years."],
      ["Learning in public", "Resin is unforgiving. Bubbles, sticky cures and cloudy finishes are part of every resin artist's early work. Sudhir chose to share what he learned. His videos on resin techniques and finished pieces found an audience on YouTube, and the channel grew into a community of more than 100,000 subscribers, recognised by YouTube with a Silver Creator Award."],
      ["How he works", "Every piece starts with a small idea, whether that's a daisy, a crescent moon, an initial or an Om. The resin is mixed, coloured and poured by hand, cured and then sanded and finished. Because each pour behaves a little differently, no two pieces are exactly alike, and that is the point."],
      ["A note to you", "\"Whether you are buying your first pair of resin earrings or learning to pour your first mould, thank you for being part of this journey. Every order and every comment helps a small-village dream keep growing.\" — Sudhir Singh"],
    ],
  },
};

export const site = { ...SITE, description: SITE.tagline, whatsappNumber: SITE.whatsapp };

export const IMG: Record<string, ImageInfo> = {
  "floral-teardrop-resin-pendant": [800, 800, "Teardrop resin pendant with a tiny yellow pressed flower on violet shimmer, in a gold-tone bezel"],
  "om-resin-pendant": [800, 800, "Yellow resin pendant with a black splash-art Om symbol hanging from a copper-tone chain"],
  "krishna-resin-bookmark": [800, 800, "Clear resin bookmark with a hand-illustrated Krishna playing the flute and lilac star sequins"],
  "amber-swirl-resin-earrings": [262, 320, "Spiral resin earrings fading from clear to yellow and amber on silver-tone hooks"],
  "purple-wave-resin-earrings": [256, 378, "Long zigzag resin drop earrings in deep violet fading to clear"],
  "mosaic-moon-resin-pendant": [238, 388, "Crescent moon resin pendant with blue and pink glitter mosaic on a gold-tone chain"],
  "green-cluster-resin-earrings": [225, 367, "Green shimmer resin ear jackets with three bead drops on gold-tone wires"],
  "preserved-daisy-resin-pendant": [248, 342, "Round resin pendant holding a white daisy on a deep navy background, silver-tone chain"],
  "purple-cluster-resin-earrings": [247, 370, "Fan-shaped earrings with navy resin drops on silver-tone spokes around a magenta centre"],
  "red-flower-resin-studs": [256, 367, "Five-petal resin flower stud earrings in red fading to white with black centres"],
  "pink-shimmer-resin-bangle": [245, 370, "Round resin bangle in pink shimmer fading to a pale mint section, held in a hand"],
  "mosaic-square-resin-pendant": [253, 366, "Square resin pendant split diagonally into pink and blue glitter with a gold line"],
  "silver-leaf-resin-earrings": [246, 377, "Vine earrings of small clear resin leaves with grey-gold shimmer on silver-tone hooks"],
  "mosaic-letter-resin-keychain": [258, 375, "Letter G resin keychain filled with yellow, orange, green and black chips"],
  "translucent-leaf-resin-earrings": [253, 381, "Frosted translucent leaf-shaped resin earrings with visible veins"],
  "blue-purple-wave-resin-earrings": [256, 376, "Wavy resin drop earrings shading from blue to a purple teardrop"],
  "amethyst-drop-resin-necklace": [251, 372, "Necklace of nine purple-to-clear resin teardrops on a fine silver-tone chain"],
  "pressed-flower-resin-hair-clips": [248, 363, "Three clear resin hair clips with pressed yellow and lilac daisies and ferns, worn in dark hair"],
  "botanical-triangle-resin-pendant": [246, 380, "Long triangle resin pendant with a white daisy and yellow fern on red and purple shimmer"],
  "youtube-silver-creator-award-resin-art-chamber": [800, 800, "YouTube Silver Creator Award presented to Resin Art Chamber for passing 100,000 subscribers, beside the YouTube letter"],
  "resin-art-chamber-100k-subscriber-celebration": [800, 800, "Resin Art Chamber team holding the Silver Creator Award and YouTube letter in front of 100K balloons"],
  "resin-art-chamber-100k-cake-celebration": [800, 800, "Resin Art Chamber team cutting a 100K thank-you cake beside the Silver Creator Award"],
  "resin-art-chamber-logo": [160, 160, "Resin Art Chamber logo"],
};
