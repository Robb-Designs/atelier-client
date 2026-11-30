import type { CoverPlacementZone, CoverElementSize } from "./cover.composition-types";

export type PlacementStyles = {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  transform?: string;
};

export type SizeStyles = {
  width?: string;
  height?: string;
};

/**
 * Map a placement zone to CSS positioning values.
 * Returns percentage-based positioning for a 3:2 aspect ratio container.
 * Container is assumed to be position: relative with width: 100%.
 */
export function placementZoneToCSS(zone: CoverPlacementZone): PlacementStyles {
  const positions: Record<CoverPlacementZone, PlacementStyles> = {
    "top-left": { top: "0", left: "0" },
    "top": { top: "0", left: "50%", transform: "translateX(-50%)" },
    "top-right": { top: "0", right: "0" },
    "right": { top: "50%", right: "0", transform: "translateY(-50%)" },
    "bottom-right": { bottom: "0", right: "0" },
    "bottom": { bottom: "0", left: "50%", transform: "translateX(-50%)" },
    "bottom-left": { bottom: "0", left: "0" },
    "left": { top: "50%", left: "0", transform: "translateY(-50%)" },
    "center": { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
    "interior": { top: "25%", left: "25%" },
  };

  return positions[zone] || { top: "0", left: "0" };
}

/**
 * Map a size value to CSS dimensions (width/height as percentages).
 * Sizes are relative to the 3:2 container.
 */
export function sizeValueToCSS(size: CoverElementSize): SizeStyles {
  const sizes: Record<CoverElementSize, SizeStyles> = {
    "small": { width: "15%", height: "15%" },
    "medium": { width: "30%", height: "30%" },
    "large": { width: "50%", height: "50%" },
  };

  return sizes[size] || { width: "30%", height: "30%" };
}

/**
 * Combine placement and size CSS properties for rendering an element.
 */
export function getElementStyles(
  zone: CoverPlacementZone,
  size: CoverElementSize,
  bleed: "allowed" | "forbidden",
): React.CSSProperties {
  const positioning = placementZoneToCSS(zone);
  const sizing = sizeValueToCSS(size);

  const baseStyles: React.CSSProperties = {
    position: "absolute",
    ...positioning,
    ...sizing,
  };

  // Apply bleed constraints
  if (bleed === "forbidden") {
    // Forbidden bleed: ensure element stays within bounds
    baseStyles.maxWidth = "100%";
    baseStyles.maxHeight = "100%";
  }

  return baseStyles;
}
