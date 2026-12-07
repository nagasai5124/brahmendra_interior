import React from "react";
import { motion } from "framer-motion";

export default function Hero({ darkMode }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-6 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl"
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
          className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg transition-colors duration-500 ${
            darkMode ? "text-[#B5ABA0]" : "text-[#6B5E53]"
          }`}
        >
          Sculptural furniture, soft ambient lighting, and organic textures curated for calm,
          modern living. Select any piece to inspect materials and dimensions.
        </p>
      </motion.div>
    </section>
  );
}
