import React from "react";
import { Sun, Moon } from "lucide-react";
import { STUDIO_CONFIG } from "../config/constants";

export default function Navbar({ darkMode, onToggleTheme }) {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      <div className="flex items-center gap-3">
        <div
          className={`font-display flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold transition-colors duration-500 ${
            darkMode
              ? "bg-[#E2AD7E] text-[#1C1815]"
              : "bg-[#C98A5B] text-[#FAF7F2]"
          }`}
        >
          A/S
        </div>
        <span className="font-display text-lg font-extrabold tracking-tight">
          {STUDIO_CONFIG.name}
        </span>
      </div>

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
