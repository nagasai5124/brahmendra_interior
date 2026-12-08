import { CLOUDINARY_CONFIG, SERVICE_CATEGORIES } from "../config/constants";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

const tagCache = new Map();

function buildAssetUrl(publicId, transform) {
  const { cloudName } = CLOUDINARY_CONFIG;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transform}/${publicId}`;
}

function getCategoryLabel(tagId) {
  const found = SERVICE_CATEGORIES.find((cat) => cat.id === tagId);
  return found ? found.label : tagId;
}

export async function fetchProductsByTag(tag) {
  const { cloudName, thumbTransform, fullTransform } = CLOUDINARY_CONFIG;

  if (!cloudName || cloudName === "demo") {
    return tag === "all"
      ? FALLBACK_PRODUCTS.filter((item) => item.featured)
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
    const groupKey = custom.group || asset.public_id;
    const imageEntry = {
      thumb: buildAssetUrl(asset.public_id, thumbTransform),
      full: buildAssetUrl(asset.public_id, fullTransform),
    };

    if (grouped.has(groupKey)) {
      grouped.get(groupKey).images.push(imageEntry);
    } else {
      const resolvedTag = custom.category || targetTag;
      grouped.set(groupKey, {
        id: groupKey,
        title: custom.caption || `Studio Edition #${idx + 1}`,
        tag: resolvedTag,
        subType: custom.subType || "",
        categoryLabel: getCategoryLabel(resolvedTag),
        material: custom.material || "Curated Architectural Specification",
        dimensions: custom.dimensions || "Custom Dimensions & Execution",
        badge: (custom.badge || getCategoryLabel(resolvedTag)).toUpperCase(),
        images: [imageEntry],
      });
    }
  });

  const normalized = Array.from(grouped.values());
  tagCache.set(targetTag, normalized);
  return normalized;
}
