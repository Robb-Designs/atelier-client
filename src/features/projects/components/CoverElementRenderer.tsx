import React from "react";
import { getElementStyles } from "../cover/cover.placement-utils";
import type { CoverElement } from "../cover/cover.types";
import type { CoverPlacementZone, CoverElementSize } from "../cover/cover.composition-types";

interface ArtworkColors {
  primary: string;
  secondary: string;
  accent: string;
}

interface CoverElementRendererProps {
  element: CoverElement;
  placement: CoverPlacementZone;
  size: CoverElementSize;
  bleed: "allowed" | "forbidden";
  colors: ArtworkColors;
}

/**
 * Renders a placeholder element for the given cover element.
 * this renders simple colored rectangles with element ID labels.
 * chore: replace this with actual SVG artwork components.
 */
export const CoverElementRenderer: React.FC<CoverElementRendererProps> = ({
  element,
  placement,
  size,
  bleed,
  colors,
}) => {
  const elementStyles = getElementStyles(placement, size, bleed);

  return (
    <div
      style={{
        ...elementStyles,
        backgroundColor: colors.primary,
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

