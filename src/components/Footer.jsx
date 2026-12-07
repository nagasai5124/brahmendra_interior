import React from "react";
import { STUDIO_CONFIG } from "../config/constants";

export default function Footer({ darkMode }) {
  return (
    <footer
      className={`mx-auto max-w-7xl border-t px-6 pt-8 pb-28 text-xs transition-colors duration-500 ${
        darkMode
          ? "border-[#E8DFD5]/10 text-[#8F857B]"
          : "border-[#2C2520]/10 text-[#7A6D62]"
      }`}
    >
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-semibold tracking-wider">
          © {new Date().getFullYear()} {STUDIO_CONFIG.name}. ALL RIGHTS RESERVED.
        </p>
        <p>CURATED ARCHITECTURAL OBJECTS &amp; BESPOKE SPACES</p>
      </div>
    </footer>
  );
}
