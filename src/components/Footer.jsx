import React from "react";
import { STUDIO_CONFIG, SERVICE_CATEGORIES } from "../config/constants";
import BrahmaWordmark from "./BrahmaWordmark";

export default function Footer({ darkMode, onSelectTag }) {
  const divisions = SERVICE_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <footer
      className={`mx-auto max-w-7xl border-t px-6 pt-10 pb-28 text-xs transition-colors duration-500 ${
        darkMode
          ? "border-[#E8DFD5]/10 text-[#8F857B]"
          : "border-[#2C2520]/10 text-[#7A6D62]"
      }`}
    >
      <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#2C2520]/10 bg-white p-1">
            <img
              src={STUDIO_CONFIG.logoIcon}
              alt={STUDIO_CONFIG.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <BrahmaWordmark size="sm" darkMode={darkMode} />
            <p className="mt-0.5 italic">{STUDIO_CONFIG.tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {divisions.map((div) => (
            <button
              key={div.id}
              type="button"
              onClick={() => {
                onSelectTag(div.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`font-medium transition hover:underline ${
                darkMode ? "hover:text-[#E2AD7E]" : "hover:text-[#9E6240]"
              }`}
            >
              {div.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-current/10 pt-6 sm:flex-row">
        <p className="font-semibold tracking-wider">
          © {new Date().getFullYear()} {STUDIO_CONFIG.name}. ALL RIGHTS RESERVED.
        </p>
        <p>{STUDIO_CONFIG.pillars}</p>
      </div>
    </footer>
  );
}
