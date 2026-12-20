import Link from "next/link";
import SocialLinks from "@/components/social-links";
import { site } from "@/data/site";

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <p className="foot-name">Resin Art Chamber</p>
          <p>
            An Indian handmade resin art brand founded in 2022 by Sudhir Singh.
            We make resin jewellery, bookmarks, accessories and personalised
            gifts, and teach resin art to a YouTube community of more than
            100,000 creators.
          </p>
          <SocialLinks className="social-icons" />
        </div>
        <div>
          <h2>Shop</h2>
          <ul>
            <li><Link href="/collections/resin-jewellery/">Resin Jewellery</Link></li>
            <li><Link href="/collections/resin-earrings/">Resin Earrings</Link></li>
            <li><Link href="/collections/resin-pendants/">Resin Pendants</Link></li>
            <li><Link href="/collections/resin-necklaces/">Resin Necklaces</Link></li>
            <li><Link href="/collections/resin-bookmarks/">Resin Bookmarks</Link></li>
            <li><Link href="/collections/personalised-gifts/">Personalised Resin Gifts</Link></li>
          </ul>
        </div>
        <div>
          <h2>Brand</h2>
          <ul>
            <li><Link href="/about-us/">About the brand</Link></li>
            <li><Link href="/founder/">About the founder</Link></li>
            <li><Link href="/resin-art-tutorials/">Resin art tutorials</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
            <li><Link href="/gallery/">Gallery</Link></li>
            <li><Link href="/faq/">FAQs</Link></li>
          </ul>
        </div>
        <div>
          <h2>Help</h2>
          <ul>
            <li><Link href="/contact/">Contact us</Link></li>
            <li><Link href="/custom-resin-art/">Custom orders</Link></li>
            <li><Link href="/shipping-policy/">Shipping policy</Link></li>
            <li><Link href="/return-refund-policy/">Return &amp; refund policy</Link></li>
            <li><Link href="/privacy-policy/">Privacy policy</Link></li>
            <li><Link href="/terms-and-conditions/">Terms &amp; conditions</Link></li>
            <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </li>
            ))}
            <li>{site.city}, India</li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-base">
        <p>© <span>2026</span> Resin Art Chamber. All rights reserved.</p>
        <p>
          Designed &amp; Developed by{" "}
          <a href="https://propscale.in/" target="_blank" rel="noopener">
            PropScale
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
