import React from "react";
import { motion } from "framer-motion";
import { SERVICE_CATEGORIES, STUDIO_CONFIG } from "../config/constants";
import BrahmaWordmark from "./BrahmaWordmark";

export default function Hero({
  darkMode,
  activeTag,
  designSubFilter,
  onSelectDesignSubFilter,
}) {
  const currentCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeTag) || SERVICE_CATEGORIES[0];

  return (
    <section className="mx-auto max-w-7xl px-6 pt-3 pb-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Editorial Headline + Active Division Description (Single Navigation Dock at Bottom) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-8"
        >
          <h1 className="font-display text-5xl font-extrabold leading-[0.96] tracking-tighter sm:text-7xl">
            SPACES THAT{" "}
            <span
              className={`bg-clip-text text-transparent transition-all duration-500 ${
                darkMode
                  ? "bg-gradient-to-r from-[#F0C8A0] via-[#DDA272] to-[#C88A65]"
                  : "bg-gradient-to-r from-[#B87344] via-[#9E6240] to-[#7D5A44]"
              }`}
            >
              FEEL ALIVE.
            </span>
          </h1>

          <p
            className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg transition-colors duration-500 ${
              darkMode ? "text-[#B5ABA0]" : "text-[#6B5E53]"
            }`}
          >
            From foundation to finish, we create excellence—delivering end-to-end interiors,
            exteriors, scratch-to-finish home construction, 2D/3D architectural plans, real estate,
            tiles, surface materials, and custom furniture.
          </p>

          {/* 2D vs 3D Sub-Filter Bar when 2D / 3D & Plans is active */}
          {activeTag === "designing" && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span
                className={`mr-1 text-[11px] font-bold uppercase tracking-wider ${
                  darkMode ? "text-[#A89E93]" : "text-[#7A6D62]"
                }`}
              >
                View Format:
              </span>
              {[
                { id: "all", label: "All 2D & 3D" },
                { id: "2d", label: "2D Plans & CAD" },
                { id: "3d", label: "3D Renders & Views" },
              ].map((sub) => {
                const subActive = designSubFilter === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onSelectDesignSubFilter(sub.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                      subActive
                        ? darkMode
                          ? "border-[#E2AD7E] bg-[#E2AD7E] text-[#1C1815]"
                          : "border-[#C98A5B] bg-[#C98A5B] text-[#FAF7F2]"
                        : darkMode
                        ? "border-white/15 bg-[#231F1C]/80 text-[#CFC6BC] hover:text-white"
                        : "border-black/10 bg-[#EFE9E0]/80 text-[#5E5248] hover:text-black"
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Division Banner */}
          <div
            className={`mt-6 inline-flex flex-wrap items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs transition-colors duration-500 ${
              darkMode
                ? "border-[#E8DFD5]/10 bg-[#231F1C]/75 text-[#CFC6BC]"
                : "border-[#2C2520]/8 bg-[#EFE9E0]/75 text-[#5E5248]"
            }`}
          >
            <span
              className={`font-bold uppercase tracking-widest ${
                darkMode ? "text-[#E2AD7E]" : "text-[#9E6240]"
              }`}
            >
              {currentCategory.label}:
            </span>
            <span>{currentCategory.description}</span>
          </div>
        </motion.div>

        {/* Right: Consistent BRAHMA Brand Crest Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4"
        >
          <div className="mx-auto max-w-[300px] overflow-hidden rounded-[2rem] border border-[#2C2520]/10 bg-white px-6 py-6 text-center shadow-xl shadow-[#D6C9B8]/45">
            <img
              src={STUDIO_CONFIG.logoIcon}
              alt={`${STUDIO_CONFIG.name} 3D Architectural Crest`}
              className="logo-emblem mx-auto h-40 w-40 object-contain"
            />
            <div className="mt-3">
              <BrahmaWordmark size="lg" darkMode={false} />
            </div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span className="h-[1px] flex-1 bg-[#C98A5B]/50" />
              <span className="whitespace-nowrap text-[9px] font-bold tracking-[0.18em] text-[#3A322C]">
                {STUDIO_CONFIG.pillars}
              </span>
              <span className="h-[1px] flex-1 bg-[#C98A5B]/50" />
            </div>
            <p className="mt-2 font-serif text-xs italic text-[#4A4038]">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
