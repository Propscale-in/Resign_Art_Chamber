import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import { IMG, site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const title = "About Resin Art Chamber | Handmade Resin Art Brand in India";
const description = `Resin Art Chamber is an Indian handmade resin art brand founded in ${site.founded} by ${site.founder.name}, with a 100K+ YouTube community and a Silver Creator Award.`;
const crumbs = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/about-us/",
    image: "youtube-silver-creator-award-resin-art-chamber",
  });
}

export default function AboutUsPage() {
  const [hairWidth, hairHeight, hairAlt] =
    IMG["pressed-flower-resin-hair-clips"];
  const milestones = [
    ["youtube-silver-creator-award-resin-art-chamber", "Silver Creator Award"],
    [
      "resin-art-chamber-100k-subscriber-celebration",
      "Celebrating 100K",
    ],
    ["resin-art-chamber-100k-cake-celebration", "A milestone celebration"],
  ] as const;

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap split">
          <div>
            <h1>About Resin Art Chamber</h1>
            <p className="answer">
              Resin Art Chamber is an Indian handmade resin art brand founded
              in {site.founded} by {site.founder.name}, who grew up in{" "}
              {site.founder.origin}. We make resin jewellery, pendants,
              bookmarks, accessories and personalised gifts, and teach resin
              art to more than 100,000 YouTube subscribers.
            </p>
            <p>
              We believe art doesn&apos;t have to belong in a gallery. It can
              be a pair of earrings, a bookmark in a favourite novel or a
              keychain with someone&apos;s initial. Resin makes that possible:
              it holds colour, light and real flowers, and keeps them for
              years.
            </p>
            <h2>How we make our pieces</h2>
            <p>
              Every piece is mixed, coloured and poured by hand, left to cure,
              then sanded and fitted with care. Because liquid resin behaves
              differently every time, each finished piece is one of a kind.{" "}
              <a href="/blog/how-handmade-resin-jewellery-is-made/">
                See the full process
              </a>
              .
            </p>
            <h2>What we make</h2>
            <p>
              <a href="/collections/resin-jewellery/">Resin jewellery</a>,{" "}
              <a href="/collections/resin-bookmarks/">bookmarks</a>,{" "}
              <a href="/collections/resin-accessories/">accessories</a>,{" "}
              <a href="/collections/spiritual-resin-art/">
                spiritual resin art
              </a>{" "}
              and <a href="/custom-resin-art/">custom pieces</a>.
            </p>
            <p>
              <a className="btn" href="/founder/">
                Meet the founder
              </a>
            </p>
          </div>
          <figure className="tall">
            <Image
              src="/assets/img/pressed-flower-resin-hair-clips.webp"
              width={hairWidth}
              height={hairHeight}
              alt={hairAlt}
              sizes="(max-width:860px) 92vw, 520px"
            />
          </figure>
        </div>
      </section>
      <section className="band dark" id="achievements">
        <div className="wrap">
          <div className="sec-head">
            <h2>Milestones</h2>
            <p>
              In {site.founded} Resin Art Chamber was a new idea. Today the
              YouTube channel has passed 100,000 subscribers and holds
              YouTube&apos;s Silver Creator Award.
            </p>
          </div>
          <div className="milestones">
            {milestones.map(([image, caption]) => {
              const [width, height, alt] = IMG[image];
              return (
                <figure key={image}>
                  <Image
                    src={`/assets/img/${image}.webp`}
                    width={width}
                    height={height}
                    alt={alt}
                    sizes="(max-width:760px) 92vw, 33vw"
                  />
                  <figcaption>{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "AboutPage",
              url: new URL("/about-us/", `${site.url}/`).toString(),
              about: { "@id": `${site.url}/#organization` },
            },
          ],
        }}
      />
    </>
  );
}
