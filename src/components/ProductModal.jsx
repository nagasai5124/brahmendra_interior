import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Layers,
  Maximize2,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { STUDIO_CONFIG } from "../config/constants";

export default function ProductModal({ item, initialIndex = 0, onClose, darkMode }) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [item, initialIndex]);

  const images = item?.images || (item ? [{ thumb: item.imageUrl, full: item.fullUrl }] : []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
      if (images.length > 1 && e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (images.length > 1 && e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    }
    if (item) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, images.length, onClose]);

  const inquiryMessage = item
    ? `Hi ${STUDIO_CONFIG.name}! I'd love pricing and catalog specs for: ${item.title} (${item.dimensions})`
    : "";

  const whatsappHref = STUDIO_CONFIG.whatsappNumber
    ? `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(inquiryMessage)}`;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100E]/75 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-[2rem] border shadow-2xl transition-colors md:grid-cols-12 ${
              darkMode
                ? "border-[#E8DFD5]/12 bg-[#211D1A] text-[#F2ECE4]"
                : "border-[#2C2520]/10 bg-[#FAF7F2] text-[#2C2520]"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product modal"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1815]/60 text-[#FAF7F2] backdrop-blur-md transition hover:bg-[#E2AD7E] hover:text-[#1C1815]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Multi-Angle Gallery Viewer */}
            <div className="relative h-80 overflow-hidden bg-[#181513] md:col-span-7 md:h-[520px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[activeIndex]?.full}
                  src={images[activeIndex]?.full}
                  alt={`${item.title} — view ${activeIndex + 1}`}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.35 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    className="absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#1C1815]/60 text-[#FAF7F2] backdrop-blur-md transition hover:bg-[#E2AD7E] hover:text-[#1C1815]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                    className="absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#1C1815]/60 text-[#FAF7F2] backdrop-blur-md transition hover:bg-[#E2AD7E] hover:text-[#1C1815]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  {/* Clickable Thumbnail Strip */}
                  <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-2xl border border-white/15 bg-[#1C1815]/65 p-1.5 backdrop-blur-md">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`h-11 w-14 overflow-hidden rounded-xl border-2 transition ${
                          idx === activeIndex
                            ? "scale-105 border-[#E2AD7E]"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img.thumb}
                          alt={`Thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between p-7 md:col-span-5">
              <div>
                <span
                  className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold tracking-widest ${
                    darkMode
                      ? "bg-[#E2AD7E]/15 text-[#E8C19A]"
                      : "bg-[#C98A5B]/15 text-[#9E6240]"
                  }`}
                >
                  {item.badge}
                </span>
                <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight">
                  {item.title}
                </h2>

                <div
                  className={`mt-6 space-y-4 border-t pt-5 text-sm ${
                    darkMode ? "border-[#E8DFD5]/10" : "border-[#2C2520]/10"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Layers
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        darkMode ? "text-[#E2AD7E]" : "text-[#B87344]"
                      }`}
                    />
                    <div>
                      <p
                        className={`text-xs ${
                          darkMode ? "text-[#A89E93]" : "text-[#7A6D62]"
                        }`}
                      >
                        MATERIAL FINISH
                      </p>
                      <p className="font-medium">{item.material}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Maximize2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        darkMode ? "text-[#E2AD7E]" : "text-[#B87344]"
                      }`}
                    />
                    <div>
                      <p
                        className={`text-xs ${
                          darkMode ? "text-[#A89E93]" : "text-[#7A6D62]"
                        }`}
                      >
                        DIMENSIONS
                      </p>
                      <p className="font-medium">{item.dimensions}</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold transition ${
                  darkMode
                    ? "bg-[#E2AD7E] text-[#1C1815] hover:bg-[#EBC098]"
                    : "bg-[#C98A5B] text-[#FAF7F2] hover:bg-[#B87849]"
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>REQUEST LOOKBOOK &amp; QUOTE</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
