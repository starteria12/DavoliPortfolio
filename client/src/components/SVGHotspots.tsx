import React from "react";

type Zone = {
  id: string;
  label: string;
  x: number; y: number; w: number; h: number; // coordinate in unità viewBox
  onClick: () => void;
};

export default function SVGHotspots({
  src,
  viewBox,                 // es. "0 0 1920 1080"
  zones,
  className = "",
}: {
  src: string;
  viewBox: string;
  zones: Zone[];
  className?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={`fixed inset-0 w-full h-full z-30 pointer-events-none ${className}`}
      role="img"
      aria-label="Sfondo con aree interattive"
    >
      {/* L'immagine: */}
      <image
        href={src}
        x="0" y="0" width="100%" height="100%"
        preserveAspectRatio="xMidYMid meet"
      />

      {/* Hotspot: rettangoli invisibili ma cliccabili */}
      {zones.map(z => (
        <g
          key={z.id}
          role="button"
          tabIndex={0}
          aria-label={z.label}
          className="pointer-events-auto"
          onClick={z.onClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault(); z.onClick();
            }
          }}
        >
          <rect
            x={z.x} y={z.y} width={z.w} height={z.h}
            fill="transparent" stroke="transparent"
          />
        </g>
      ))}
    </svg>
  );
}

