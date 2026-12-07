export const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "demo",
  // Fixed width presets protect your free 25 monthly Cloudinary credits
  thumbTransform: "f_auto,q_auto,w_900,c_fill",
  fullTransform: "f_auto,q_auto,w_1600",
};

export const STUDIO_CONFIG = {
  name: import.meta.env.VITE_STUDIO_NAME || "ATELIER.SPACE",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "",
};

export const ROOM_TAGS = [
  { id: "all", label: "All Drops" },
  { id: "living-room", label: "Living" },
  { id: "bedroom", label: "Bedroom" },
  { id: "lighting", label: "Lighting" },
  { id: "decor", label: "Objects" },
];
