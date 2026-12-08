import { useState, useEffect } from "react";
import { fetchProductsByTag } from "../services/cloudinaryService";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

function getFallbackForTag(tag) {
  if (tag === "all") {
    return FALLBACK_PRODUCTS.filter((item) => item.featured);
  }
  const matched = FALLBACK_PRODUCTS.filter((item) => item.tag === tag);
  return matched.length > 0 ? matched : FALLBACK_PRODUCTS;
}

export function useProducts(activeTag) {
  const [products, setProducts] = useState(() => getFallbackForTag(activeTag));
  const [loading, setLoading] = useState(false);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setIsFallback(false);
      try {
        const items = await fetchProductsByTag(activeTag);
        if (!cancelled) {
          if (items.length > 0) {
            setProducts(items);
          } else {
            setProducts(getFallbackForTag(activeTag));
            setIsFallback(true);
          }
        }
      } catch {
        if (!cancelled) {
          setProducts(getFallbackForTag(activeTag));
          setIsFallback(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [activeTag]);

  return { products, loading, isFallback };
}
