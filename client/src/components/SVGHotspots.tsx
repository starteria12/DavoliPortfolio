import React from "react";

type Zone = {
  id: string;
  label: string;
  x: number; y: number; w: number; h: number; // coordinate in unità viewBox
  onClick: () => void;
  onHover?: (hovering: boolean) => void;
};

export default function SVGHotspots({
  src,
  viewBox,                 // es. "0 0 1920 1080"
  zones,
  className = "",
  debug = false,
}: {
  src: string;
  viewBox: string;
  zones: Zone[];
  className?: string;
  debug?: boolean;
}) {
  return (
    <svg
      viewBox={viewBox}
      // puoi lasciare pointer-events-none: i figli con pointer-events:auto ricevono comunque i click
      className={`fixed inset-0 w-full h-full z-30 pointer-events-none ${className}`}
      role="img"
      aria-label="Sfondo con aree interattive"
    >
      {/* L'immagine NON deve catturare i click */}
      <image
        href={src}
        x="0" y="0" width="100%" height="100%"
        preserveAspectRatio="xMidYMid meet"
        pointerEvents="none"
      />

      {/* Hotspot: invisibili (stroke:none) ma cliccabili */}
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
          onMouseEnter={() => z.onHover?.(true)}   
          onMouseLeave={() => z.onHover?.(false)}
        >
          <title>{z.label}</title>
          <rect
            x={z.x} y={z.y} width={z.w} height={z.h}
            // override definitivo contro qualunque CSS globale
            style={{ fill: "transparent", stroke: debug ? "rgba(255,0,0,.35)" : "none" }}
            vectorEffect="non-scaling-stroke"
            pointerEvents="all"
          />
        </g>
      ))}
    </svg>
  );
}

