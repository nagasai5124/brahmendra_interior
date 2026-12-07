import { CLOUDINARY_CONFIG } from "../config/constants";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

const tagCache = new Map();

function buildAssetUrl(publicId, transform) {
  const { cloudName } = CLOUDINARY_CONFIG;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transform}/${publicId}`;
}

export async function fetchProductsByTag(tag) {
  const { cloudName, thumbTransform, fullTransform } = CLOUDINARY_CONFIG;

  if (!cloudName || cloudName === "demo") {
    return tag === "all"
      ? FALLBACK_PRODUCTS
      : FALLBACK_PRODUCTS.filter((item) => item.tag === tag);
  }

  const targetTag = tag === "all" ? "featured" : tag;

  if (tagCache.has(targetTag)) {
    return tagCache.get(targetTag);
  }

  const endpoint = `https://res.cloudinary.com/${cloudName}/image/list/${targetTag}.json`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`Cloudinary list fetch failed for tag "${targetTag}" (${response.status})`);
  }

  const payload = await response.json();
  const grouped = new Map();

  (payload.resources || []).forEach((asset, idx) => {
    const custom = asset.context?.custom || {};
    // Images sharing the same "group" context metadata key combine into a multi-image slideshow card
    const groupKey = custom.group || asset.public_id;
    const imageEntry = {
      thumb: buildAssetUrl(asset.public_id, thumbTransform),
      full: buildAssetUrl(asset.public_id, fullTransform),
    };

    if (grouped.has(groupKey)) {
      grouped.get(groupKey).images.push(imageEntry);
    } else {
      grouped.set(groupKey, {
        id: groupKey,
        title: custom.caption || `Studio Edition #${idx + 1}`,
        tag: targetTag,
        material: custom.material || "Curated Architectural Finish",
        dimensions: custom.dimensions || "Custom Dimensions Available",
        badge: (custom.badge || targetTag).toUpperCase(),
        images: [imageEntry],
      });
    }
  });

  const normalized = Array.from(grouped.values());
  tagCache.set(targetTag, normalized);
  return normalized;
}
