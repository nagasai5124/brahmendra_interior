# ATELIER.SPACE — Interior Product Showcase

A warm, eye-friendly, interactive interior product showcase built with React, Vite, Tailwind CSS v4, Framer Motion, and Cloudinary CDN delivery, ready for Cloudflare Pages deployment.

## Features

* **Ambient Lighting Palette:** Smoothly transitions between **Daylight Mode** (`#FAF7F2` Warm Linen & `#C98A5B` Terracotta Clay) and **After-Hours Mode** (`#181513` Warm Cocoa & `#E2AD7E` 2700K Candlelight Amber).
* **Automatic Multi-Image Slideshows:** Product cards crossfade automatically through multiple angles, pause on hover, and include interactive progress pills.
* **Cloudinary Multi-Angle Grouping:** Add the same `group` contextual metadata key (e.g., `cloud-sofa`) to multiple images in Cloudinary to group them into a single slideshow card automatically.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your local `.env` file:
   ```bash
   cp .env.example .env
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
