import React from "react";
import { motion } from "framer-motion";
import { ROOM_TAGS } from "../config/constants";

export default function FloatingDock({ activeTag, onSelectTag, darkMode }) {
  return (
    <div className="fixed bottom-6 left-1/2 z-40 w-max max-w-[92vw] -translate-x-1/2">
      <nav
        aria-label="Room category filters"
        className={`flex items-center gap-1 overflow-x-auto rounded-full border p-2 shadow-2xl backdrop-blur-2xl transition-colors duration-500 ${
          darkMode
            ? "border-[#E8DFD5]/12 bg-[#241F1C]/85 shadow-black/50"
            : "border-[#2C2520]/10 bg-[#F7F3EC]/88 shadow-[#C7B8A5]/45"
        }`}
      >
        {ROOM_TAGS.map((tab) => {
          const isActive = activeTag === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTag(tab.id)}
              className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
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
