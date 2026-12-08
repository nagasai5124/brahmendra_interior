export const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "demo",
  thumbTransform: "f_auto,q_auto,w_900,c_fill",
  fullTransform: "f_auto,q_auto,w_1600",
};

export const STUDIO_CONFIG = {
  name: import.meta.env.VITE_STUDIO_NAME || "BRAHMA",
  pillars: "MATERIALS  |  DESIGN  |  BUILD  |  EXECUTE",
  tagline: "From Foundation to Finish, We Create Excellence.",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "",
  logoFull: "/brahma-logo.png",
  logoIcon: "/brahma-icon.png",
};

export const SERVICE_CATEGORIES = [
  { id: "all", label: "All", description: "Complete Architectural, Construction & Interior Portfolio" },
  { id: "interiors", label: "Interiors", description: "Bespoke Living, Modular Kitchen & Bedroom Spaces" },
  { id: "exteriors", label: "Exteriors", description: "Architectural Facades, Pergolas & Landscape" },
  { id: "materials", label: "Materials", description: "Curated Interior & Exterior Surface Finishes" },
  { id: "construction", label: "Construction", description: "Homes Scratch to Complete Final Output" },
  { id: "designing", label: "2D / 3D & Plans", description: "2D CAD Floor Plans, Structural Blueprints & 3D Renders" },
  { id: "real-estate", label: "Real Estate", description: "Premium Villas, Plots & Turnkey Properties" },
  { id: "tiles", label: "Tiles", description: "Italian Porcelain, Terrazzo & Wall Cladding" },
  { id: "furniture", label: "Furniture", description: "Handcrafted Sofas, Dining & Accent Pieces" },
];
