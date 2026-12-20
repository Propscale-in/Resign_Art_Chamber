import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMetadata({
  title,
  description,
  path,
  image,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  robots?: Metadata["robots"];
}): Metadata {
  const url = new URL(path, `${site.url}/`).toString();
  const imageUrl = new URL(`/assets/img/${image}.webp`, `${site.url}/`).toString();

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      url,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
