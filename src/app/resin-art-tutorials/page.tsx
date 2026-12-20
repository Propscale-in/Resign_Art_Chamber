import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import VideoGrid from "@/components/video-grid";
import { site } from "@/data/site";
import { VIDEOS } from "@/data/videos";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Resin Art Tutorials | Resin Art Chamber";
const description =
  "Watch Resin Art Chamber tutorials on resin jewellery, decorative pieces and handmade resin art.";
const crumbs = [
  { name: "Home", href: "/" },
  { name: "Resin Art Tutorials", href: "/resin-art-tutorials/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/resin-art-tutorials/",
    image: "floral-teardrop-resin-pendant",
  });
}

export default function ResinArtTutorialsPage() {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap">
          <div className="sec-head">
            <h1>Resin Art Tutorials</h1>
            <p className="answer">
              Learn resin art with Resin Art Chamber through step-by-step
              tutorials on handmade jewellery, decorative pieces and more.
            </p>
            <p>
              <a className="btn" href={site.youtube} rel="noopener">
                Visit YouTube channel
              </a>
            </p>
          </div>
          <VideoGrid videos={VIDEOS} />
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
