import React from "react";
import { resolveCoverComposition } from "../cover/cover.resolver";
import { COVER_PALETTES } from "../cover/cover.palettes";
import { CoverBackground } from "./CoverBackground";
import { CoverElementRenderer } from "./CoverElementRenderer";
import type { CoverRecipe } from "../cover/cover.types";

interface ProjectCoverProps {
  recipe: CoverRecipe;
  name: string;
  nameClassName?: string;
  className?: string;
}

export const ProjectCover: React.FC<ProjectCoverProps> = ({
  recipe,
  name,
  nameClassName,
  className,
}) => {
  const resolved = resolveCoverComposition(recipe);
  const palette = COVER_PALETTES[recipe.palette];

  const artworkColors = {
    primary: palette.supporting.textPrimary,
    secondary: palette.supporting.textSecondary,
    accent: palette.accent || palette.base.textPrimary,
  };

  return (
    <div
      className={className}
      style={{
        position: "relative",
        aspectRatio: "3 / 2",
        width: "100%",
        height: "auto",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <CoverBackground color={palette.base.background} treatment={recipe.background} />

      {/* Hero Element */}
      <CoverElementRenderer
        element={resolved.hero.element}
        placement={resolved.hero.placement}
        size={resolved.hero.size}
        bleed={resolved.hero.bleed}
        colors={artworkColors}
      />

      {/* Supporting Element (if present) */}
      {resolved.supporting && (
        <CoverElementRenderer
          element={resolved.supporting.element}
          placement={resolved.supporting.placement}
          size={resolved.supporting.size}
          bleed={resolved.supporting.bleed}
          colors={artworkColors}
        />
      )}

      {/* Accent Element (if present) */}
      {resolved.accent && (
        <CoverElementRenderer
          element={resolved.accent.element}
          placement={resolved.accent.placement}
          size={resolved.accent.size}
          bleed={resolved.accent.bleed}
          colors={artworkColors}
        />
      )}

      {/* Project Name in Text Zone */}
      <div
        className={nameClassName}
        style={{
          position: "absolute",
          color: palette.base.textPrimary,
          zIndex: 10,
          // Text zone positioning to be determined by resolved.textZone
          // For now, center as placeholder
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        {name}
      </div>
    </div>
  );
};
