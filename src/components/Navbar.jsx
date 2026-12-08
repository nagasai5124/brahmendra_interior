import React from "react";
import { Sun, Moon } from "lucide-react";
import { STUDIO_CONFIG } from "../config/constants";
import BrahmaWordmark from "./BrahmaWordmark";

export default function Navbar({ darkMode, onToggleTheme, onResetHome }) {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
      <button
        type="button"
        onClick={onResetHome}
        className="group flex items-center gap-3.5 text-left"
      >
        <div
          className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border p-1 shadow-sm transition-all duration-500 ${
            darkMode
              ? "border-[#E2AD7E]/25 bg-[#FAF7F2]"
              : "border-[#2C2520]/12 bg-white"
          }`}
        >
          <img
            src={STUDIO_CONFIG.logoIcon}
            alt={`${STUDIO_CONFIG.name} Emblem`}
            className="logo-emblem h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div>
          <BrahmaWordmark size="md" darkMode={darkMode} />
          <span
            className={`mt-0.5 hidden text-[10px] font-semibold tracking-[0.22em] sm:block ${
              darkMode ? "text-[#C7B8A5]" : "text-[#8A6D53]"
            }`}
          >
            {STUDIO_CONFIG.pillars}
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Toggle warm ambient lighting mode"
        className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider backdrop-blur-xl transition-all duration-500 ${
          darkMode
            ? "border-[#E2AD7E]/25 bg-[#26211D]/80 text-[#E8C19A] hover:bg-[#302924]"
            : "border-[#2C2520]/12 bg-[#EFE9E0]/90 text-[#5C4938] hover:bg-[#E6DDD0]"
        }`}
      >
        {darkMode ? (
          <>
            <Sun className="h-4 w-4 text-[#E8C19A]" />
            <span>DAYLIGHT</span>
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-[#9E6B43]" />
            <span>AFTER-HOURS</span>
          </>
        )}
      </button>
    </header>
  );
}
