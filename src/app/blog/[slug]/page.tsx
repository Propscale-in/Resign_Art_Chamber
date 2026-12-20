import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import LiteYouTube from "@/components/lite-youtube";
import ProductCard from "@/components/product-card";
import { articles } from "@/data/articles";
import { collections } from "@/data/collections";
import { products, type Product } from "@/data/products";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

function getRelatedProducts(slugs: string[]) {
  return slugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => product !== undefined);
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const imageProduct = article.relatedProductSlugs?.[0]
    ? products.find(
        (product) => product.slug === article.relatedProductSlugs?.[0],
      )
    : undefined;

  return pageMetadata({
    title:
      article.metaTitle ??
      (article.title.length > 52
        ? article.title
        : `${article.title} | Resin Art Chamber`),
    description: article.metaDescription ?? article.meta,
    path: `/blog/${article.slug}/`,
    image: imageProduct?.img ?? "floral-teardrop-resin-pendant",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const href = `/blog/${article.slug}/`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog/" },
    { name: article.title, href },
  ];
  const selectedCollections = (
    article.shopCollections ?? article.links
  )
    .map((collectionSlug) =>
      collections.find((collection) => collection.slug === collectionSlug),
    )
    .filter((collection) => collection !== undefined);
  const relatedProducts = article.relatedProductSlugs
    ? getRelatedProducts(article.relatedProductSlugs)
    : getRelatedProducts(
        selectedCollections
          .flatMap((collection) =>
            products.filter(collection.match).map((product) => product.slug),
          )
          .filter((productSlug, index, list) => list.indexOf(productSlug) === index)
          .slice(0, 4),
      );
  const keepReading = articles
    .filter((other) => other.slug !== article.slug)
    .slice(0, 3);
  const image = relatedProducts[0]?.img ?? "floral-teardrop-resin-pendant";
  const articleSchema = {
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription ?? article.meta,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: site.locale,
    mainEntityOfPage: new URL(href, `${site.url}/`).toString(),
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    image: new URL(`/assets/img/${image}.webp`, `${site.url}/`).toString(),
  };
  const faqSchema = article.faqs
    ? {
        "@type": "FAQPage",
        mainEntity: article.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }
    : undefined;

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <article className="band top">
        <div className="wrap narrow prose">
          <h1>{article.title}</h1>
          <p className="byline">
            {article.byline ?? "By Resin Art Chamber · 20 December 2026"}
          </p>
          <p className="answer">{article.lead}</p>
          {article.sections.map(([heading, html]) => (
            <Fragment key={heading}>
              <h2>{heading}</h2>
              <div dangerouslySetInnerHTML={{ __html: html }} />
              {article.youtube && heading === "Watch the process" && (
                <LiteYouTube
                  id={article.youtube.id}
                  title={article.youtube.title}
                />
              )}
            </Fragment>
          ))}
          <aside className="aside">
            <h2 className="h3">
              {article.shopCollections
                ? "Shop handmade resin jewellery"
                : "Shop related pieces"}
            </h2>
            <p>
              {selectedCollections.map((collection, index) => (
                <Fragment key={collection.slug}>
                  {index > 0 && " · "}
                  <Link href={`/collections/${collection.slug}/`}>
                    {collection.name}
                  </Link>
                </Fragment>
              ))}
            </p>
          </aside>
        </div>
      </article>
      <section className="band alt">
        <div className="wrap">
          <div className="grid">
            {relatedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <h2 className="mt">Keep reading</h2>
          <div className="posts">
            {keepReading.map((other) => (
              <Link
                className="post"
                href={`/blog/${other.slug}/`}
                key={other.slug}
              >
                <h3>{other.title}</h3>
                <p>{other.metaDescription ?? other.meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbListSchema(crumbs),
            articleSchema,
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
    </>
  );
}
