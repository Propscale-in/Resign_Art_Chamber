import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import { IMG } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Resin Art Gallery | Handmade Pieces by Resin Art Chamber";
const description =
  "Original photographs of handmade resin jewellery, accessories and milestones from Resin Art Chamber.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Gallery", href: "/gallery/" },
];
const galleryImages = Object.entries(IMG).filter(
  ([stem]) => stem !== "resin-art-chamber-logo",
);

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/gallery/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>Gallery</h1>
            <p>
              Handmade pieces and special moments from Resin Art Chamber, all
              photographed by us.
            </p>
          </div>
          <div className="masonry">
            {galleryImages.map(([stem, [width, height, alt]]) => (
              <figure key={stem}>
                <Image
                  src={`/assets/img/${stem}.webp`}
                  width={width}
                  height={height}
                  alt={alt}
                  sizes="(max-width:700px) 100vw, 25vw"
                />
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbListSchema(crumbs)],
        }}
      />
    </>
  );
}
