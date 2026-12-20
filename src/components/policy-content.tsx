import type { ReactNode } from "react";
import Breadcrumbs, { breadcrumbListSchema } from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";

export default function PolicyContent({
  title,
  path,
  children,
}: {
  title: string;
  path: string;
  children: ReactNode;
}) {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: title, href: path },
  ];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="band top">
        <div className="wrap narrow prose">
          <h1>{title}</h1>
          <p className="byline">
            Last updated <time dateTime="2026-12-20">20 December 2026</time>
          </p>
          {children}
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
