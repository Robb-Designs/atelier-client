import React from "react";
import type { BackgroundTreatment } from "../cover/cover.types";

interface CoverBackgroundProps {
  color: string;
  treatment: BackgroundTreatment;
}

export const CoverBackground: React.FC<CoverBackgroundProps> = ({
  color,
  treatment,
}) => {
  const getBackgroundStyle = (): React.CSSProperties => {
    if (treatment === "flat") {
      return {
        backgroundColor: color,
      };
    }
    if (treatment === "tonal") {
      // Tonal uses a subtle variation of the base color
      // For now, use the same color as flat (tonal implementation deferred)
      return {
        backgroundColor: color,
      };
    }
    return { backgroundColor: color };
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        ...getBackgroundStyle(),
        zIndex: 0,
      }}
    />
  );
};
