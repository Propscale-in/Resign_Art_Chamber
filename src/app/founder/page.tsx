import { Fragment } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import { IMG, site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

const founder = site.founder;
const title = `${founder.name}, Founder of Resin Art Chamber | Resin Artist`;
const description = `${founder.name} grew up in a village in Ghazipur and founded Resin Art Chamber in ${site.founded}. Read the story behind the brand and its 100K+ YouTube community.`;
const crumbs = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us/" },
  { name: founder.name, href: "/founder/" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title,
    description,
    path: "/founder/",
    image: "resin-art-chamber-100k-subscriber-celebration",
  });
}

export default function FounderPage() {
  const image = founder.photo || "resin-art-chamber-100k-subscriber-celebration";
  const [width, height, alt] = IMG[image];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <article className="band top">
        <div className="wrap split founder-page">
          <div className="sticky">
            <figure className="founder-photo">
              <Image
                src={`/assets/img/${image}.webp`}
                width={width}
                height={height}
                alt={founder.photo ? `${founder.name}, founder of Resin Art Chamber` : alt}
                sizes="(max-width:860px) 92vw, 420px"
              />
              <figcaption>
                {founder.photo
                  ? founder.name
                  : "The Resin Art Chamber team at the 100K celebration"}
              </figcaption>
            </figure>
            {!founder.photo && (
              <p className="pending" role="note">
                <strong>Awaiting confirmation:</strong> add a portrait
                photograph of Sudhir Singh for this page.
              </p>
            )}
            <dl className="specs">
              <div>
                <dt>Name</dt>
                <dd>{founder.name}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{founder.role}</dd>
              </div>
              <div>
                <dt>From</dt>
                <dd>Ghazipur, Uttar Pradesh</dd>
              </div>
              <div>
                <dt>Founded</dt>
                <dd>Resin Art Chamber, {site.founded}</dd>
              </div>
              <div>
                <dt>Recognition</dt>
                <dd>YouTube Silver Creator Award (100,000 subscribers)</dd>
              </div>
            </dl>
            <p className="social">
              <a href={site.youtube} rel="noopener">
                YouTube
              </a>
              <a href={site.instagram} rel="noopener">
                Instagram
              </a>
            </p>
          </div>
          <div className="prose">
            <p className="eyebrow">Meet the founder</p>
            <h1>
              {founder.name}: From a Village in Ghazipur to a Community of
              100,000 Creators
            </h1>
            <p className="answer">{founder.short}</p>
            {founder.story.map(([heading, paragraph]) => (
              <Fragment key={heading}>
                <h2>{heading}</h2>
                <p>{paragraph}</p>
              </Fragment>
            ))}
            <div className="actions">
              <a className="btn" href="/shop/">
                Shop his work
              </a>
              <a className="btn ghost" href="/custom-resin-art/">
                Commission a piece
              </a>
            </div>
          </div>
        </div>
      </article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            {
              "@type": "Person",
              "@id": `${site.url}/founder/#person`,
              name: founder.name,
              jobTitle: founder.role,
              worksFor: { "@id": `${site.url}/#organization` },
            },
            {
              "@type": "ProfilePage",
              url: new URL("/founder/", `${site.url}/`).toString(),
              mainEntity: { "@id": `${site.url}/founder/#person` },
            },
          ],
        }}
      />
    </>
  );
}
