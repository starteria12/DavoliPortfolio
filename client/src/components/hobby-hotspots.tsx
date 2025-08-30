import { useMemo, useState } from "react";

type HobbyItem = {
  id: string;
  label: string;
  x: number; 
  y: number; 
  w: number; 
  h: number;
  preview?: string;
};

function toPct(n: number, total: number) {
  return `${(n / total) * 100}%`;
}

export default function HobbyHotspots({
  src,
  viewBoxW = 1920,
  viewBoxH = 1080,
  items,
}: {
  src: string;
  viewBoxW?: number;
  viewBoxH?: number;
  items: HobbyItem[];
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  const toggle = (id: string) =>
    setOpen(s => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const panels = useMemo(() => {
    return items.map(it => {
      const left = toPct(it.x + it.w + 16, viewBoxW);
      const top = toPct(it.y, viewBoxH);
      return { id: it.id, left, top };
    });
  }, [items, viewBoxW, viewBoxH]);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <svg
        viewBox={`0 0 ${viewBoxW} ${viewBoxH}`}
        className="w-full h-auto block border-2 border-white border-opacity-20 rounded-lg"
        role="img"
        aria-label="Hobby interattivi"
      >
        <image
          href={src}
          x="0" y="0" width={viewBoxW} height={viewBoxH}
          preserveAspectRatio="xMidYMid meet"
        />
        {items.map(it => {
          const expanded = open.has(it.id);
          return (
            <g
              key={it.id}
              role="button"
              tabIndex={0}
              aria-label={it.label}
              aria-expanded={expanded}
              aria-controls={`panel-${it.id}`}
              className="cursor-pointer pointer-events-auto"
              onClick={() => toggle(it.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault(); 
                  toggle(it.id);
                }
              }}
            >
              <rect
                x={it.x} y={it.y} width={it.w} height={it.h}
                fill="rgba(255,255,255,0.15)"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth={3}
                rx={12} ry={12}
                className="transition-all duration-200 hover:fill-opacity-30 hover:stroke-opacity-80"
              />
              <rect
                x={it.x} y={it.y} width={it.w} height={it.h}
                fill="transparent"
                stroke={expanded ? "rgba(34,197,94,.95)" : "transparent"}
                strokeWidth={expanded ? 3 : 0}
                rx={12} ry={12}
                className="transition-all duration-200"
              />
              <text
                x={it.x + it.w/2}
                y={it.y + it.h/2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="pointer-events-none select-none"
                fill="rgba(255,255,255,0.9)"
                fontSize="16"
                fontWeight="600"
              >
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>

      {items.map((it, idx) => {
        const isOpen = open.has(it.id);
        const pos = panels[idx];
        return (
          <div
            key={it.id}
            id={`panel-${it.id}`}
            style={{ left: pos.left, top: pos.top }}
            className={[
              "absolute z-40 w-[min(42ch,80vw)]",
              "transition-opacity duration-200",
              isOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none",
            ].join(" ")}
            aria-hidden={!isOpen}
            data-testid={`panel-${it.id}`}
          >
            <div className="rounded-xl shadow-xl glass p-lg">
              <h4 className="text-lg font-semibold mb-sm text-accent-red">{it.label}</h4>
              <div className="text-sm opacity-90 text-neutral-wheat dark:text-white">
                {it.preview ?? "Contenuto in arrivo..."}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}