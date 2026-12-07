# Brahmendra Interior — Interior Product Showcase

A warm, eye-friendly, interactive interior product showcase built with React, Vite, Tailwind CSS v4, Framer Motion, and Cloudinary CDN delivery, ready for Cloudflare Pages deployment.

## Features

* **Ambient Lighting Palette:** Smoothly transitions between **Daylight Mode** (`#FAF7F2` Warm Linen & `#C98A5B` Terracotta Clay) and **After-Hours Mode** (`#181513` Warm Cocoa & `#E2AD7E` 2700K Candlelight Amber).
* **Automatic Multi-Image Slideshows:** Product cards crossfade automatically through multiple angles, pause on hover, and include interactive progress pills.
* **Cloudinary Multi-Angle Grouping:** Add the same `group` contextual metadata key (e.g., `cloud-sofa`) to multiple images in Cloudinary to group them into a single slideshow card automatically.

## Design

The interface uses a warm, editorial style inspired by contemporary interiors. A linen-and-terracotta daylight palette can be switched to a dark cocoa and amber after-hours palette. Product photography is presented in an asymmetric bento grid, with rounded cards, subtle depth and motion, and a floating room-category filter. Syne is used for display headings, with Plus Jakarta Sans for body text.

Selecting a product opens a detail view with its images, material, dimensions, and a WhatsApp inquiry link. The layout and controls adapt to smaller screens.

## Application Structure

```text
public/
  _headers                  Cloudflare Pages response headers
  _redirects                Cloudflare Pages routing rules
src/
  components/               Navbar, Hero, BentoCard, FloatingDock,
                            ProductModal, and Footer
  config/constants.js       Studio settings, Cloudinary transforms, and room tags
  data/fallbackProducts.js  Local product data used when Cloudinary is unavailable
  hooks/useProducts.js      Loads and filters products for the selected room
  services/cloudinaryService.js
                            Fetches, groups, and formats Cloudinary images
  App.jsx                   Composes the page and manages theme, filter, and modal state
  index.css                 Global styles and typography
  main.jsx                  React application entry point
index.html                  Vite HTML entry point
vite.config.js              Vite and Tailwind CSS configuration
```

`useProducts` requests products through `cloudinaryService`; images sharing a Cloudinary `group` context are combined into one product slideshow. When Cloudinary is not configured or returns no products, the app uses `fallbackProducts.js`.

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
