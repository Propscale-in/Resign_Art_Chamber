"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";

const shopLinks = [
  ["Resin Jewellery", "/collections/resin-jewellery/"],
  ["Resin Earrings", "/collections/resin-earrings/"],
  ["Resin Pendants", "/collections/resin-pendants/"],
  ["Resin Necklaces", "/collections/resin-necklaces/"],
  ["Resin Bookmarks", "/collections/resin-bookmarks/"],
  ["Personalised Resin Gifts", "/collections/personalised-gifts/"],
  ["Floral Resin Jewellery", "/collections/floral-resin-jewellery/"],
  ["Resin Accessories", "/collections/resin-accessories/"],
  ["Spiritual Resin Art", "/collections/spiritual-resin-art/"],
];

const dropdownLinks = [
  { title: "Shop", label: "Show Shop menu", href: "/shop/", links: shopLinks },
  {
    title: "Resin Art Tutorials",
    label: "Show Resin Art Tutorials menu",
    href: "/resin-art-tutorials/",
    links: [
      ["Tutorials", "/resin-art-tutorials/"],
      ["Blog", "/blog/"],
      ["FAQs", "/faq/"],
    ],
  },
  {
    title: "About Us",
    label: "Show About Us menu",
    href: "/about-us/",
    links: [
      ["Our story", "/about-us/"],
      ["Meet the founder", "/founder/"],
      ["Gallery", "/gallery/"],
    ],
  },
];

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const isCurrent = (href: string) =>
    currentPath === (href.replace(/\/+$/, "") || "/");
  const shopIsCurrent =
    currentPath === "/shop" || currentPath.startsWith("/products/");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.qty, 0);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="announce">
        <p>
          Handcrafted with Care <span aria-hidden="true">·</span> Personalised
          Creations <span aria-hidden="true">·</span> Custom Orders Available
        </p>
      </div>
      <header className={menuOpen ? "site-head menu-open" : "site-head"}>
        <div className="wrap head-row">
          <button
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <Link className="brand" href="/" aria-label="Resin Art Chamber home">
            <Image
              src="/assets/img/resin-art-chamber-logo.webp"
              width={160}
              height={160}
              alt=""
              priority
            />
            <span>
              Resin Art
              <br />
              Chamber
            </span>
          </Link>
          <nav
            id="nav"
            className={menuOpen ? "nav open" : "nav"}
            aria-label="Main"
            onClick={(event) => {
              const target = event.target;
              if (target instanceof Element && target.closest("a")) {
                setMenuOpen(false);
              }
            }}
          >
            <div className="nav-mobile-head">
              <span>Menu</span>
              <button
                className="nav-close"
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <ul>
              <li>
                <Link href="/" aria-current={isCurrent("/") ? "page" : undefined}>
                  Home
                </Link>
              </li>
              {dropdownLinks.slice(0, 1).map((dropdown) => (
                <li
                  className={openDropdown === dropdown.title ? "has-sub open" : "has-sub"}
                  key={dropdown.title}
                >
                  <Link
                    href={dropdown.href}
                    aria-current={shopIsCurrent ? "page" : undefined}
                  >
                    Shop
                  </Link>
                  <button
                    className="sub-toggle"
                    aria-expanded={openDropdown === dropdown.title}
                    aria-label={dropdown.label}
                    onClick={() =>
                      setOpenDropdown((current) =>
                        current === dropdown.title ? null : dropdown.title,
                      )
                    }
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                  <ul className="sub">
                    {dropdown.links.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} aria-current={isCurrent(href) ? "page" : undefined}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              <li>
                <Link href="/collections/" aria-current={isCurrent("/collections/") ? "page" : undefined}>
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/personalised-gifts/"
                  aria-current={isCurrent("/collections/personalised-gifts/") ? "page" : undefined}
                >
                  Personalised Gifts
                </Link>
              </li>
              <li>
                <Link href="/custom-resin-art/" aria-current={isCurrent("/custom-resin-art/") ? "page" : undefined}>
                  Custom Orders
                </Link>
              </li>
              {dropdownLinks.slice(1).map((dropdown) => (
                <li
                  className={openDropdown === dropdown.title ? "has-sub open" : "has-sub"}
                  key={dropdown.title}
                >
                  <Link
                    href={dropdown.href}
                    aria-current={isCurrent(dropdown.href) ? "page" : undefined}
                  >
                    {dropdown.title}
                  </Link>
                  <button
                    className="sub-toggle"
                    aria-expanded={openDropdown === dropdown.title}
                    aria-label={dropdown.label}
                    onClick={() =>
                      setOpenDropdown((current) =>
                        current === dropdown.title ? null : dropdown.title,
                      )
                    }
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                  <ul className="sub">
                    {dropdown.links.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} aria-current={isCurrent(href) ? "page" : undefined}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              <li>
                <Link href="/contact/" aria-current={isCurrent("/contact/") ? "page" : undefined}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
          {menuOpen && (
            <button
              className="nav-backdrop"
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            />
          )}
          <div className="tools">
            <button
              className="tool"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 4a7 7 0 1 0 4.4 12.4l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0 0 11 4zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
              </svg>
            </button>
            <Link className="tool" href="/wishlist/" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span className="count" hidden />
            </Link>
            <Link
              className="tool"
              href="/cart/"
              aria-label={`Shopping cart, ${cartCount} ${
                cartCount === 1 ? "item" : "items"
              }`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 7h12l1 13H5L6 7zm3 0a3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span className="count" hidden={cartCount === 0}>
                {cartCount}
              </span>
            </Link>
            <Link className="tool hide-sm" href="/account/" aria-label="My account">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 8a8 8 0 0 1 16 0" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
          </div>
        </div>
        <form
          className="search-bar"
          action="/shop/"
          method="get"
          role="search"
          hidden={!searchOpen}
        >
          <div className="wrap">
            <label className="sr" htmlFor="q-top">Search resin art</label>
            <input
              id="q-top"
              name="q"
              type="search"
              placeholder="Search earrings, pendants, bookmarks…"
            />
            <button className="btn sm">Search</button>
          </div>
        </form>
      </header>
    </>
  );
}
