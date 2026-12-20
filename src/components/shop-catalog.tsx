"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/product-card";
import { products } from "@/data/products";

type SortOrder = "featured" | "price-asc" | "price-desc" | "name";

const categories = [...new Set(products.map((product) => product.cat))];

export default function ShopCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured");

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
  }, []);

  const visibleProducts = useMemo(() => {
    const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matching = products.filter((product) => {
      const matchesCategory = !category || product.cat === category;
      const searchableText =
        `${product.name} ${product.cat} ${product.lead}`.toLowerCase();
      const matchesSearch = searchTerms.every((term) =>
        searchableText.includes(term),
      );
      return matchesCategory && matchesSearch;
    });

    return matching.sort((first, second) => {
      if (sortOrder === "price-asc") {
        return (first.price ?? 0) - (second.price ?? 0);
      }
      if (sortOrder === "price-desc") {
        return (second.price ?? 0) - (first.price ?? 0);
      }
      if (sortOrder === "name") {
        return first.name.localeCompare(second.name);
      }
      return 0;
    });
  }, [category, query, sortOrder]);

  return (
    <>
      <div className="filters" role="search">
        <div className="field">
          <label htmlFor="q">Search</label>
          <input
            id="q"
            type="search"
            placeholder="Search the collection"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="f-cat">Category</label>
          <select
            id="f-cat"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-sort">Sort by</label>
          <select
            id="f-sort"
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(event.target.value as SortOrder)
            }
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        {visibleProducts.length}
        {visibleProducts.length === 1 ? " piece" : " pieces"}
      </p>
      <div data-shop>
        <div className="grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
      {visibleProducts.length === 0 && (
        <p className="empty">
          Nothing matches that search. Try another word, or{" "}
          <a href="/custom-resin-art/">ask us to make it</a>.
        </p>
      )}
    </>
  );
}
