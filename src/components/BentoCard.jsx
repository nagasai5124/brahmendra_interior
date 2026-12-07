import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function BentoCard({ item, index, darkMode, onSelect }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const images = item.images || [{ thumb: item.imageUrl, full: item.fullUrl }];

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 240,
    damping: 26,
  });

  // Automatically crossfade through multiple product angles; pauses when hovered
  useEffect(() => {
    if (images.length <= 1 || isHovered) return;

    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % images.length);
    }, 3400 + (index % 3) * 550);

    return () => clearInterval(interval);
  }, [images.length, isHovered, index]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  const spanClass =
    index % 4 === 0 || index % 4 === 3
      ? "md:col-span-7 h-[430px]"
      : "md:col-span-5 h-[430px]";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item, imgIndex)}
      className={`group relative cursor-pointer overflow-hidden rounded-[2rem] border transition-all duration-500 ${spanClass} ${
        darkMode
          ? "border-[#E8DFD5]/10 bg-[#231F1C] shadow-xl shadow-black/30"
          : "border-[#2C2520]/8 bg-[#F0EAE1] shadow-xl shadow-[#D6C9B8]/45"
      }`}
    >
      {/* Crossfading Multi-Image Slideshow */}
      <AnimatePresence mode="sync">
        <motion.img
          key={images[imgIndex]?.thumb}
          src={images[imgIndex]?.thumb}
          alt={`${item.title} — angle ${imgIndex + 1}`}
          loading="lazy"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Warm espresso gradient scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1512]/85 via-[#1A1512]/20 to-transparent" />

      {/* Top Row: Single-line Badge + Slideshow Indicator Pills + Arrow */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#F3E5D8]/25 bg-[#241D18]/55 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-[#F0C8A0] backdrop-blur-md">
          {item.badge}
        </span>

        {images.length > 1 && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 rounded-full border border-[#F3E5D8]/20 bg-[#241D18]/45 px-2.5 py-1.5 backdrop-blur-md"
          >
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View angle ${i + 1}`}
                onClick={() => setImgIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === imgIndex
                    ? "w-5 bg-[#F0C8A0]"
                    : "w-1.5 bg-[#FAF6F0]/45 hover:bg-[#FAF6F0]/80"
                }`}
              />
            ))}
          </div>
        )}

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F3E5D8]/25 bg-[#F5EFE6]/15 text-[#FAF7F2] backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#E2AD7E] group-hover:text-[#1C1815]">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>

      {/* Bottom Metadata */}
      <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between text-[#FAF6F0]">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#E0D5C8]">{item.material}</p>
          <h3 className="font-display mt-1 text-2xl font-bold tracking-tight">{item.title}</h3>
        </div>
        <span className="hidden shrink-0 whitespace-nowrap rounded-full border border-[#F3E5D8]/20 bg-[#261F1A]/50 px-3.5 py-1 text-xs font-medium text-[#F5EDE3] backdrop-blur-md sm:inline-block">
          Inspect
        </span>
      </div>
    </motion.article>
  );
}
