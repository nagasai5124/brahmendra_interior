import { useState, useEffect } from "react";
import { fetchProductsByTag } from "../services/cloudinaryService";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

export function useProducts(activeTag) {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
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
            setProducts(FALLBACK_PRODUCTS);
            setIsFallback(true);
          }
        }
      } catch {
        if (!cancelled) {
          setProducts(FALLBACK_PRODUCTS);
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
