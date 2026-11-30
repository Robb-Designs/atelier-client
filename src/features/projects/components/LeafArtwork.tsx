import React from "react";

interface ArtworkColors {
  primary: string;
  secondary: string;
  accent: string;
}

interface LeafArtworkProps {
  variant: "broad" | "elongated" | "rounded";
  showVeins?: boolean;
  colors: ArtworkColors;
}

export const LeafArtwork: React.FC<LeafArtworkProps> = ({
  variant,
  showVeins = false,
  colors,
}) => {
  const renderBroadLeaf = () => (
    <>
      {/* Leaf body: heart-like shape with rounded proportions */}
      <path
        d="M 50 15 C 60 15 70 20 75 30 C 78 38 80 48 75 60 C 70 72 60 82 50 85 C 40 82 30 72 25 60 C 20 48 22 38 25 30 C 30 20 40 15 50 15 Z"
        fill={colors.primary}
      />
      {showVeins && (
        <>
          {/* Central vein: vertical line from top to bottom */}
          <line
            x1="50"
            y1="18"
            x2="50"
            y2="82"
            stroke={colors.secondary}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branching veins: subtle diagonals from center */}
          <line
            x1="50"
            y1="30"
            x2="58"
            y2="45"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="30"
            x2="42"
            y2="45"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="45"
            x2="62"
            y2="60"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="45"
            x2="38"
            y2="60"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
        </>
      )}
    </>
  );

  const renderElongatedLeaf = () => (
    <>
      {/* Leaf body: lance-shaped with pointed ends */}
      <path
        d="M 50 10 C 58 18 65 30 68 50 C 65 68 58 80 50 90 C 42 80 35 68 32 50 C 35 30 42 18 50 10 Z"
        fill={colors.primary}
      />
      {showVeins && (
        <>
          {/* Central vein: vertical line from top to bottom */}
          <line
            x1="50"
            y1="12"
            x2="50"
            y2="88"
            stroke={colors.secondary}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branching veins: subtle diagonals from center */}
          <line
            x1="50"
            y1="25"
            x2="58"
            y2="38"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="25"
            x2="42"
            y2="38"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="50"
            x2="62"
            y2="60"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="50"
            x2="38"
            y2="60"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
        </>
      )}
    </>
  );

  const renderRoundedLeaf = () => (
    <>
      {/* Leaf body: oval with gentle S-curves */}
      <path
        d="M 50 15 C 65 20 75 32 78 50 C 75 68 65 78 50 82 C 35 78 25 68 22 50 C 25 32 35 20 50 15 Z"
        fill={colors.primary}
      />
      {showVeins && (
        <>
          {/* Central vein: vertical line from top to bottom */}
          <line
            x1="50"
            y1="18"
            x2="50"
            y2="80"
            stroke={colors.secondary}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branching veins: subtle diagonals from center */}
          <line
            x1="50"
            y1="28"
            x2="60"
            y2="40"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="28"
            x2="40"
            y2="40"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="50"
            x2="65"
            y2="62"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <line
            x1="50"
            y1="50"
            x2="35"
            y2="62"
            stroke={colors.secondary}
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
        </>
      )}
    </>
  );

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      width="100%"
      height="100%"
      style={{ display: "block" }}
    >
      {variant === "broad" && renderBroadLeaf()}
      {variant === "elongated" && renderElongatedLeaf()}
      {variant === "rounded" && renderRoundedLeaf()}
    </svg>
  );
};
