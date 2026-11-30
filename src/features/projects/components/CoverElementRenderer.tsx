import React from "react";
import { getElementStyles } from "../cover/cover.placement-utils";
import type { CoverElement } from "../cover/cover.types";
import type { CoverPlacementZone, CoverElementSize } from "../cover/cover.composition-types";

interface CoverElementRendererProps {
  element: CoverElement;
  placement: CoverPlacementZone;
  size: CoverElementSize;
  bleed: "allowed" | "forbidden";
}

/**
 * Renders a placeholder element for the given cover element.
 * In phase 1, this renders simple colored rectangles with element ID labels.
 * Phase 2 will replace this with actual SVG artwork components.
 */
export const CoverElementRenderer: React.FC<CoverElementRendererProps> = ({
  element,
  placement,
  size,
  bleed,
}) => {
  // Map element family to placeholder color
  const getPlaceholderColor = (): string => {
    const family = element.id.split("/")[0];
    const colorMap: Record<string, string> = {
      botanical: "#4A90E2",
      organic: "#7ED321",
      geometric: "#F5A623",
      abstract: "#F8E71C",
    };
    return colorMap[family] || "#999999";
  };

  const placeholderColor = getPlaceholderColor();
  const elementStyles = getElementStyles(placement, size, bleed);

  return (
    <div
      style={{
        ...elementStyles,
        backgroundColor: placeholderColor,
        border: "2px dashed rgba(0, 0, 0, 0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "0.75rem",
        fontWeight: "bold",
        color: "rgba(0, 0, 0, 0.5)",
        textAlign: "center",
        padding: "0.5rem",
        boxSizing: "border-box",
        zIndex: 5,
      }}
    >
      {element.id}
      <br />
      {element.variant}
    </div>
  );
};
