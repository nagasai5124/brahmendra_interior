import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BentoCard from "./components/BentoCard";
import FloatingDock from "./components/FloatingDock";
import ProductModal from "./components/ProductModal";
import Footer from "./components/Footer";
import { useProducts } from "./hooks/useProducts";

export default function App() {
  const [activeTag, setActiveTag] = useState("all");
  const [designSubFilter, setDesignSubFilter] = useState("all");
  const [modalState, setModalState] = useState({ item: null, initialIndex: 0 });
  const [darkMode, setDarkMode] = useState(false);

  const { products, loading } = useProducts(activeTag);

  function handleSelectTag(tag) {
    setActiveTag(tag);
    setDesignSubFilter("all");
  }

  const visibleProducts = useMemo(() => {
    if (activeTag === "designing" && designSubFilter !== "all") {
      return products.filter((item) => item.subType === designSubFilter);
    }
    return products;
  }, [products, activeTag, designSubFilter]);

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ease-out ${
        darkMode
          ? "bg-[#181513] text-[#EFE9E1]"
          : "bg-[#FAF7F2] text-[#2C2520]"
      }`}
    >
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onResetHome={() => handleSelectTag("all")}
      />
      <Hero
        darkMode={darkMode}
        activeTag={activeTag}
        designSubFilter={designSubFilter}
        onSelectDesignSubFilter={setDesignSubFilter}
      />

      <main className="mx-auto max-w-7xl px-6 pb-20">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {[0, 1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-[430px] animate-pulse rounded-[2rem] ${
                  n % 4 === 0 || n % 4 === 3 ? "md:col-span-7" : "md:col-span-5"
                } ${darkMode ? "bg-[#241F1C]" : "bg-[#EFE9E0]"}`}
              />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((item, index) => (
                <BentoCard
                  key={item.id}
                  item={item}
                  index={index}
                  darkMode={darkMode}
                  onSelect={(selected, idx = 0) =>
                    setModalState({ item: selected, initialIndex: idx })
                  }
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Footer darkMode={darkMode} onSelectTag={handleSelectTag} />

      <FloatingDock
        activeTag={activeTag}
        onSelectTag={handleSelectTag}
        darkMode={darkMode}
      />

      <ProductModal
        item={modalState.item}
        initialIndex={modalState.initialIndex}
        onClose={() => setModalState({ item: null, initialIndex: 0 })}
        darkMode={darkMode}
      />
    </div>
  );
}
