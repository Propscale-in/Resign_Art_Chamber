 import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/product-card";
import VideoGrid from "@/components/video-grid";
import NewsletterForm from "@/components/newsletter-form";
import { articles, type Article } from "@/data/articles";
import { collections, occasions, type Collection } from "@/data/collections";
import { faqs } from "@/data/faqs";
import { products } from "@/data/products";
import { IMG, site } from "@/data/site";
import { VIDEOS } from "@/data/videos";

const description =
  "Shop handmade resin art online in India at Resin Art Chamber. Explore floral resin jewellery, bookmarks, personalised gifts and custom resin creations.";
const featuredProducts = products.filter((product) => product.featured).slice(0, 8);
const categorySlugs = [
  "resin-jewellery",
  "resin-earrings",
  "resin-pendants",
  "resin-necklaces",
  "resin-bookmarks",
  "personalised-gifts",
  "floral-resin-jewellery",
  "spiritual-resin-art",
];
const homeCategories = categorySlugs
  .map((slug) => collections.find((collection) => collection.slug === slug))
  .filter((collection): collection is Collection => collection !== undefined);
const homeArticleDetails = [
  ["Resin Art for Beginners", "what-is-resin-art"],
  ["Creative Resin Art Ideas", "resin-art-ideas-for-beginners"],
  ["Resin Art Techniques", "common-resin-art-mistakes"],
  ["Resin Jewellery Making", "how-handmade-resin-jewellery-is-made"],
  ["Resin Art Care and Maintenance", "how-to-care-for-resin-jewellery"],
  ["Personalised Gift Ideas", "personalised-resin-gift-ideas-india"],
];
const homeArticles = homeArticleDetails
  .map(([category, slug]) => ({
    category,
    article: articles.find((item) => item.slug === slug),
  }))
  .filter(
    (entry): entry is { category: string; article: Article } =>
      entry.article !== undefined,
  );
const homeFaqs = faqs.filter((_, index) =>
  [0, 1, 3, 6, 7, 9, 11, 13].includes(index),
);

function AssetImage({
  stem,
  alt,
  priority = false,
  sizes,
}: {
  stem: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [width, height, defaultAlt] = IMG[stem];
  return (
    <Image
      src={`/assets/img/${stem}.webp`}
      width={width}
      height={height}
      alt={alt ?? defaultAlt}
      priority={priority}
      sizes={sizes}
    />
  );
}

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const founderId = `${site.url}/founder/#person`;
const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: site.locale,
      publisher: { "@id": organizationId },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${site.url}/shop/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: `${site.url}/`,
      name: "Resin Art Online India | Handmade Gifts & Jewellery",
      description,
      isPartOf: { "@id": websiteId },
      inLanguage: site.locale,
    },
    {
      "@type": "Person",
      "@id": founderId,
      name: site.founder.name,
      jobTitle: site.founder.role,
      worksFor: { "@id": organizationId },
      url: `${site.url}/founder/`,
      homeLocation: {
        "@type": "Place",
        name: "Ghazipur, Uttar Pradesh, India",
      },
      knowsAbout: [
        "Resin art",
        "Epoxy resin",
        "Resin jewellery",
        "Floral preservation",
      ],
    },
    {
      "@type": "ItemList",
      name: "Featured resin art",
      itemListElement: featuredProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${site.url}/products/${product.slug}/`,
        name: product.name,
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Resin Art Online India | Handmade Gifts & Jewellery",
  description,
  alternates: { canonical: "https://resignartchamber.in/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    title: "Resin Art Online India | Handmade Gifts & Jewellery",
    description,
    url: "https://resignartchamber.in/",
    images: [
      "https://resignartchamber.in/assets/img/floral-teardrop-resin-pendant.webp",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resin Art Online India | Handmade Gifts & Jewellery",
    description,
    images: [
      "https://resignartchamber.in/assets/img/floral-teardrop-resin-pendant.webp",
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Art That Tells Your Story</p>
            <h1>Handmade Resin Art, Crafted to Be Treasured</h1>
            <p className="lede">
              Discover a beautiful collection of handmade resin art, jewellery,
              floral pendants, bookmarks and personalised gifts. Thoughtfully
              handcrafted in India, each piece brings together creativity,
              craftsmanship and a little bit of your personality.
            </p>
            <div className="actions">
              <Link className="btn" href="/shop/">Shop Resin Art</Link>
              <Link className="btn ghost" href="/custom-resin-art/">
                Create Your Custom Piece
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <figure className="hero-main">
              <AssetImage
                stem="floral-teardrop-resin-pendant"
                priority
                sizes="(max-width:900px) 90vw, 560px"
              />
            </figure>
            <figure className="hero-a">
              <AssetImage stem="preserved-daisy-resin-pendant" />
            </figure>
            <figure className="hero-b">
              <AssetImage stem="pressed-flower-resin-hair-clips" />
            </figure>
          </div>
        </div>
      </section>

      <section className="trust" aria-label="Why shop with us"><ul className="wrap">
<li><span className="t-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/></svg></span><div><strong>Handcrafted with Care</strong><small>Poured and finished by hand</small></div></li>
<li><span className="t-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/></svg></span><div><strong>Unique Artistic Designs</strong><small>No two pieces are identical</small></div></li>
<li><span className="t-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.5"/></svg></span><div><strong>Personalised Creations</strong><small>Initials, colours and flowers</small></div></li>
<li className="t-stat"><span className="t-num">100K+</span><div><strong>YouTube Community</strong><small>Silver Creator Award holder</small></div></li>
</ul></section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Explore Our Handmade Resin Art Collection</h2>
            <p>
              From delicate floral jewellery to meaningful personalised
              keepsakes, discover resin art products that make everyday moments
              a little more beautiful.
            </p>
          </div>
          <div className="cats">
            {homeCategories.map((collection) => (
              <Link
                className="cat"
                href={`/collections/${collection.slug}/`}
                key={collection.slug}
              >
                <span className="cat-img">
                  <AssetImage stem={collection.img} />
                </span>
                <h3>{collection.name}</h3>
                <p>{collection.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="sec-head row">
            <div>
              <h2>Discover Your Next Favourite Resin Art Piece</h2>
              <p>
                Some pieces catch your eye. Others hold a special meaning.
                Explore our handcrafted collection and find something that
                feels uniquely yours.
              </p>
            </div>
            <Link className="link" href="/shop/">
              View all {products.length} pieces
            </Link>
          </div>
          <div className="grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="band custom">
        <div className="wrap split">
          <div>
            <h2>Custom Resin Art That Makes Your Memories Last</h2>
            <p>
              A favourite flower, a meaningful colour or a design that reminds
              you of someone special — sometimes the smallest details hold the
              biggest memories.
            </p>
            <p>
              At Resin Art Chamber, we help turn your ideas into personalised
              resin creations. Whether you&apos;re looking for custom jewellery,
              a thoughtful gift or an artistic keepsake, we help create
              something that reflects your story.
            </p>
            <Link className="btn light" href="/custom-resin-art/">
              Request a Custom Order
            </Link>
          </div>
          <ol className="steps">
            <li>
              <h3>Share Your Idea</h3>
              <p>Tell us what the piece is for and send a reference photo if you have one.</p>
            </li>
            <li>
              <h3>Personalise Your Creation</h3>
              <p>We agree the format, colours, flowers or initials with you before anything is poured.</p>
            </li>
            <li>
              <h3>Bring Your Idea to Life</h3>
              <p>Your piece is poured, cured and finished by hand, then packed for you.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>What Makes Resin Art Chamber Different?</h2>
          </div>
          <div className="values">
            <div>
              <h3>Individually Handcrafted Creations</h3>
              <p>Every piece is mixed, poured, sanded and finished by hand in our own studio. Nothing is mass-produced.</p>
            </div>
            <div>
              <h3>Inspired by Nature and Everyday Life</h3>
              <p>Daisies, ferns, leaves, moons and waves. Our designs start with things you notice on an ordinary walk.</p>
            </div>
            <div>
              <h3>Personalisation with Purpose</h3>
              <p>We personalise when it adds meaning, such as an initial, a festival symbol or a flower from a special day.</p>
            </div>
            <div>
              <h3>Attention to Every Little Detail</h3>
              <p>Smooth edges, clean colour fades and fittings chosen to suit each design.</p>
            </div>
            <div>
              <h3>A Community Built on Creativity</h3>
              <p>More than 100,000 people learn resin art with us on YouTube. The same knowledge goes into every piece we sell.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="sec-head">
            <h2>Handmade Resin Art Gifts for Every Occasion</h2>
          </div>
          <div className="occasions">
            {occasions.map(([name, slug, text]) => (
              <Link
                className="occ"
                href={
                  slug.startsWith("/")
                    ? slug
                    : `/collections/${slug}/`
                }
                key={name}
              >
                <h3>{name}</h3>
                <p>{text}</p>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split story">
          <div className="story-imgs">
            <figure>
              <AssetImage stem="pink-shimmer-resin-bangle" />
            </figure>
            <figure>
              <AssetImage stem="translucent-leaf-resin-earrings" />
            </figure>
          </div>
          <div>
            <h2>Your Online Destination for Handmade Resin Art in India</h2>
            <p>
              Resin Art Chamber is an Indian handmade resin art brand
              specialising in resin jewellery, artistic pendants, bookmarks,
              personalised gifts and custom resin creations.
            </p>
            <p>
              Our journey began in {site.founded} with a love for art and the
              endless creative possibilities of resin. What started as a
              passion for making beautiful things has grown into a creative
              community that appreciates handmade craftsmanship and artistic
              expression.
            </p>
            <p>
              For us, art doesn&apos;t have to belong in a gallery. It can be
              something you wear, something you gift or something you carry
              with you every day.
            </p>
            <Link className="link" href="/about-us/">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <section className="band founder-band">
        <div className="wrap split">
          <figure className="founder-photo">
            <AssetImage stem="resin-art-chamber-100k-subscriber-celebration" />
            <figcaption>
              The Resin Art Chamber team celebrating 100,000 YouTube
              subscribers
            </figcaption>
          </figure>
          <div>
            <h2>Meet the Artist Behind Resin Art Chamber</h2>
            <p className="founder-name">
              {site.founder.name}
              <span>{site.founder.role}</span>
            </p>
            <p>
              Behind every handcrafted piece at Resin Art Chamber is a passion
              for creativity, craftsmanship and meaningful artistic expression.
              {` ${site.founder.name}`} grew up in {site.founder.origin}, and
              started Resin Art Chamber in {site.founded} with a simple belief:
              art becomes more special when it connects with people&apos;s lives
              and memories.
            </p>
            <p>
              From experimenting with resin techniques to creating
              personalised jewellery and sharing artistic knowledge with more
              than 100,000 YouTube subscribers, the journey continues to be
              shaped by curiosity, dedication and a genuine love for handmade
              art.
            </p>
            <div className="actions">
              <Link className="btn" href="/founder/">
                Read Sudhir&apos;s story
              </Link>
              <a className="btn ghost" href={site.youtube} rel="noopener">
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <div className="sec-head">
            <h2>More Than a Resin Art Store. A Community of Creators.</h2>
            <p>
              Resin Art Chamber&apos;s YouTube channel has passed 100,000
              subscribers and received YouTube&apos;s Silver Creator Award. The
              channel is where we share resin techniques, project ideas and
              finished pieces, and the reason many customers first found us.
            </p>
          </div>
          <div className="milestones">
            <figure>
              <AssetImage stem="youtube-silver-creator-award-resin-art-chamber" />
              <figcaption>
                YouTube Silver Creator Award, presented to Resin Art Chamber
                for passing 100,000 subscribers
              </figcaption>
            </figure>
            <figure>
              <AssetImage stem="resin-art-chamber-100k-subscriber-celebration" />
              <figcaption>Celebrating the 100K milestone</figcaption>
            </figure>
            <figure>
              <AssetImage stem="resin-art-chamber-100k-cake-celebration" />
              <figcaption>A thank-you cake for the community</figcaption>
            </figure>
          </div>
          <p className="center">
            <a className="btn light" href={site.youtube} rel="noopener">
              Visit the YouTube channel
            </a>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap narrow center">
          <h2>Loved for the Little Details</h2>
          <p>
            We only publish genuine reviews from real customers. If you own a
            Resin Art Chamber piece, we would love to hear how it&apos;s going.
            Tag{" "}
            <a href={site.instagram} rel="noopener">
              @resinartchamber
            </a>{" "}
            on Instagram or{" "}
            <Link href="/contact/">send us your feedback</Link>.
          </p>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap split info">
          <div>
            <h2>What Is Resin Art?</h2>
            <p className="answer">
              Resin art is artwork and objects made by mixing liquid resin,
              usually two-part epoxy or UV resin, with pigments or inclusions
              such as dried flowers, pouring it into a mould or bezel and
              letting it cure into a hard, glass-like finish. It is used for
              jewellery, bookmarks, keychains and decorative pieces.
            </p>
            <h3>How are handmade resin products created?</h3>
            <p>
              Resin and hardener are measured and mixed, coloured, poured in
              layers, left to cure, then demoulded, sanded and fitted by hand.
              Read{" "}
              <Link href="/blog/how-handmade-resin-jewellery-is-made/">
                how handmade resin jewellery is created
              </Link>
              .
            </p>
            <h3>What makes resin art unique?</h3>
            <p>
              Liquid resin moves as it cures, so colours and inclusions never
              settle the same way twice. Every handmade piece is one of a kind.
            </p>
          </div>
          <div>
            <h3>Common resin art applications</h3>
            <p>
              Jewellery and accessories such as{" "}
              <Link href="/collections/resin-earrings/">resin earrings</Link>,{" "}
              <Link href="/collections/resin-pendants/">resin pendants</Link>{" "}
              and{" "}
              <Link href="/collections/resin-accessories/">
                hair clips and keychains
              </Link>
              ; stationery such as{" "}
              <Link href="/collections/resin-bookmarks/">resin bookmarks</Link>
              ; and keepsakes that preserve flowers.
            </p>
            <h3>Resin art for personalised gifting</h3>
            <p>
              Resin can hold an initial, a name, a colour or a flower, which is
              why it is popular for{" "}
              <Link href="/collections/personalised-gifts/">
                personalised gifts
              </Link>
              .
            </p>
            <h3>Where to buy handmade resin art in India</h3>
            <p>
              Shop handmade resin art online at Resin Art Chamber, or{" "}
              <Link href="/custom-resin-art/">request a custom piece</Link>.
              New to the craft? Start with{" "}
              <Link href="/blog/what-is-resin-art/">our beginner&apos;s guide</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head row">
            <div>
              <h2>Explore Resin Art Ideas, Tutorials and Inspiration</h2>
            </div>
            <Link className="link" href="/resin-art-tutorials/">
              See all tutorials
            </Link>
            <Link className="link" href="/blog/">
              All articles
            </Link>
          </div>
          <VideoGrid videos={VIDEOS.slice(0, 4)} />
          <div className="posts">
            {homeArticles.map(({ article, category }) => (
              <Link
                className="post"
                href={`/blog/${article.slug}/`}
                key={article.slug}
              >
                <p className="card-cat">{category}</p>
                <h3>{article.title}</h3>
                <p>{article.meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap narrow">
          <h2>Frequently Asked Questions About Resin Art</h2>
          <div className="faq">
            {homeFaqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  <h3>{question}</h3>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p>
            <Link className="link" href="/faq/">
              See all questions
            </Link>
          </p>
        </div>
      </section>

      <section className="band final">
        <div className="wrap narrow center">
          <h2>Find a Little Art to Call Your Own</h2>
          <p>
            Something beautiful for yourself. Something meaningful for someone
            special. Or something inspired entirely by your imagination.
          </p>
          <p>
            Discover the creative possibilities of handmade resin art with
            Resin Art Chamber.
          </p>
          <div className="actions center">
            <Link className="btn light" href="/shop/">
              Shop Resin Art
            </Link>
            <Link className="btn ghost-light" href="/custom-resin-art/">
              Request a Custom Order
            </Link>
          </div>
        </div>
      </section>

      <section className="band news">
        <div className="wrap narrow center">
          <h2>A Little Creativity in Your Inbox</h2>
          <p>
            Discover new collections, creative inspiration, personalised gift
            ideas and updates from Resin Art Chamber.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
