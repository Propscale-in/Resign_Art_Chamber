import { site } from "@/data/site";

const primaryPhone = site.phones[0].replace(/\s/g, "");

export const onlineStoreSchema = {
  "@type": "OnlineStore",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/assets/img/resin-art-chamber-logo.webp`,
  description:
    "Indian handmade resin art brand making resin jewellery, pendants, bookmarks, accessories and personalised resin gifts, and teaching resin art on YouTube.",
  foundingDate: site.founded,
  founder: { "@id": `${site.url}/founder/#person` },
  sameAs: [site.youtube, site.instagram, site.facebook],
  award: "YouTube Silver Creator Award (100,000 subscribers)",
  email: site.email,
  telephone: primaryPhone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  contactPoint: site.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.replace(/\s/g, ""),
    email: site.email,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  })),
};
