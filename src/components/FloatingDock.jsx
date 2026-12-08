import React from "react";
import { motion } from "framer-motion";
import { SERVICE_CATEGORIES } from "../config/constants";

export default function FloatingDock({ activeTag, onSelectTag, darkMode }) {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 w-max max-w-[94vw] -translate-x-1/2">
      <nav
        aria-label="Service and product categories"
        className={`no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border p-1.5 shadow-2xl backdrop-blur-2xl transition-colors duration-500 ${
          darkMode
            ? "border-[#E8DFD5]/12 bg-[#241F1C]/88 shadow-black/50"
            : "border-[#2C2520]/10 bg-[#F7F3EC]/90 shadow-[#C7B8A5]/45"
        }`}
      >
        {SERVICE_CATEGORIES.map((tab) => {
          const isActive = activeTag === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTag(tab.id)}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold tracking-wide transition-colors ${
                isActive
                  ? darkMode
                    ? "text-[#1C1815]"
                    : "text-[#FAF7F2]"
                  : darkMode
                  ? "text-[#CFC6BC] hover:text-[#F5EFE6]"
                  : "text-[#5E5248] hover:text-[#2C2520]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activePill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className={`absolute inset-0 -z-10 rounded-full ${
                    darkMode ? "bg-[#E2AD7E]" : "bg-[#C98A5B]"
                  }`}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
