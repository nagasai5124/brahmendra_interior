import React from "react";
import { STUDIO_CONFIG } from "../config/constants";

export default function BrahmaWordmark({ size = "md", darkMode = false }) {
  const name = (STUDIO_CONFIG.name || "BRAHMA").toUpperCase();
  const sizeClass =
    size === "lg"
      ? "text-2xl tracking-[0.26em]"
      : size === "sm"
      ? "text-base tracking-[0.2em]"
      : "text-xl tracking-[0.22em]";

  // Consistently accent the first 'A' in BRAHMA across Navbar, Hero crest, and Footer
  if (name === "BRAHMA") {
    return (
      <span
        className={`font-display inline-flex items-center font-extrabold ${sizeClass} ${
          darkMode ? "text-[#F5EFE6]" : "text-[#1E1A17]"
        }`}
      >
        <span>BR</span>
        <span className={darkMode ? "text-[#E2AD7E]" : "text-[#C98A5B]"}>A</span>
        <span>HMA</span>
      </span>
    );
  }

  return (
    <span
      className={`font-display inline-flex items-center font-extrabold ${sizeClass} ${
        darkMode ? "text-[#F5EFE6]" : "text-[#1E1A17]"
      }`}
    >
      {name}
    </span>
  );
}
