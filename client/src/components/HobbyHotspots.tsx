import React, { useEffect, useRef, useState } from 'react';

type Shape = 'pill' | 'rounded' | 'circle' | 'diamond' | 'hexagon';
export type HobbyZone = {
  id: string;
  title: string;
  lead: string;
  body: string[];
  x: number; y: number; a: number; b: number;
  shape?: Shape;
};

const MIN_W = 80;
const MIN_H = 40;

function renderShape(z: HobbyZone, clickable: boolean) {
  const { x, y, a, b, shape } = z;
  const style = {
    fill: 'transparent',
    stroke: 'none',
    fillOpacity: 0,
    strokeOpacity: 0,
    pointerEvents: (clickable ? 'all' : 'none') as const,
  };

  switch (shape) {
    case 'pill':    return <rect x={x} y={y} width={a} height={b} rx={b/2} ry={b/2} style={style} />;
    case 'rounded': return <rect x={x} y={y} width={a} height={b} rx={14} ry={14} style={style} />;
    case 'circle':  return <ellipse cx={x + a/2} cy={y + b/2} rx={a/2} ry={b/2} style={style} />;
    case 'diamond': return <polygon points={`${x+a/2},${y} ${x+a},${y+b/2} ${x+a/2},${y+b} ${x},${y+b/2}`} style={style} />;
    case 'hexagon': {
      const w=a, h=b, cx=x+w/2, cy=y+h/2, r=w/2, h2=h/2;
      const p = [
        [cx - r*0.86, cy - h2], [cx + r*0.86, cy - h2],
        [cx + r, cy], [cx + r*0.86, cy + h2],
        [cx - r*0.86, cy + h2], [cx - r, cy],
      ];
      return <polygon points={p.map(([px,py])=>`${px},${py}`).join(' ')} style={style} />;
    }
    default:        return <rect x={x} y={y} width={a} height={b} rx={10} ry={10} style={style} />;
  }
}

function BodyContent({ body }: { body: string | string[] }) {
  if (Array.isArray(body)) {
    return (
      <ul className="list-disc pl-5 space-y-1 opacity-90">
        {body.map((item, i) => <li key={i}>{linkify(item)}</li>)}
      </ul>
    );
  }
  const lines = body.split('\n').map(l => l.trim()).filter(Boolean);
  const bullets = lines.every(l => /^[-*•]\s+/.test(l));
  if (bullets) {
    return (
      <ul className="list-disc pl-5 space-y-1 opacity-90">
        {lines.map((l, i) => <li key={i}>{l.replace(/^[-*•]\s+/, '')}</li>)}
      </ul>
    );
  }
  return <p className="opacity-90 leading-relaxed">{body}</p>;
}

function linkify(text: string) {
  const urlRe = /(https?:\/\/[^\s)]+)|((?:www\.)[^\s)]+)/gi;
  const parts = text.split(urlRe).filter(Boolean);
  return parts.map((part, i) => {
    const url =
      part.startsWith('http://') || part.startsWith('https://')
        ? part
        : part.startsWith('www.')
        ? `https://${part}`
        : null;
    return url ? (
      <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    );
  });
}

export default function HobbyHotspots({
  src,
  viewBox,
  zones,
  className = 'z-[80]',
  passthrough = false, 
  enableIds,
  disableIds,
  onExpand, 
   expanded,
}: {
  src?: string;
  viewBox: string;
  zones: HobbyZone[];
  className?: string;
  passthrough?: boolean; 
  enableIds?: string[];
  disableIds?: string[];
  onExpand?: (zoneId: string | null) => void; 
  expanded?: string | null;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  
  const [showGrid, setShowGrid] = useState(false);

  const movedRef = useRef(false);
  const dragRef = useRef<{ id: string; ox: number; oy: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [pos, setPos] = useState<Record<string, { x:number; y:number; a:number; b:number }>>({});

  useEffect(() => {
    setPos(Object.fromEntries(zones.map(z => [z.id, { x:z.x, y:z.y, a:z.a, b:z.b }])));
  }, [zones]);

  const [, , vbW, vbH] = viewBox.split(' ').map(Number);
  const clamp = (v:number, min:number, max:number) => Math.max(min, Math.min(max, v));

  const patch = (id: string, p: Partial<{x:number;y:number;a:number;b:number}>) => {
    setPos(curr => ({ ...curr, [id]: { ...(curr[id] ?? {} as any), ...(p as any) } }));
  };

  const onZonePointerDown = (z: HobbyZone, e: React.PointerEvent<SVGGElement>) => {
    if (expanded) return;
    movedRef.current = false;
    const svg = svgRef.current; 
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const startX = e.clientX - rect.left;
    const startY = e.clientY - rect.top;
    const pz = pos[z.id] ?? { x:z.x, y:z.y, a:z.a, b:z.b };
    dragRef.current = { id: z.id, ox: startX - pz.x, oy: startY - pz.y };
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    setSelectedId(z.id);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    movedRef.current = true;
    const svg = svgRef.current; 
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const { id, ox, oy } = dragRef.current;
    const cur = pos[id] ?? { x:0, y:0, a:120, b:60 };
    const nx = clamp(e.clientX - rect.left - ox, 0, vbW - cur.a);
    const ny = clamp(e.clientY - rect.top  - oy, 0, vbH - cur.b);
    patch(id, { x:nx, y:ny });
  };

  const onPointerUp = () => { 
    dragRef.current = null; 
    setTimeout(() => { movedRef.current = false; }, 0); 
  };

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (e.key.toLowerCase() === 'g') { 
      setShowGrid(v => !v); 
      e.preventDefault(); 
      return; 
    }

    if (e.key.toLowerCase() === 's' && !e.ctrlKey) {
      const out = zones.map(z => {
        const p = pos[z.id] ?? z;
        return { id:z.id, title:z.title, lead:z.lead, body:z.body, x:p.x, y:p.y, a:p.a, b:p.b, shape:z.shape };
      });
      console.log('Hobby zones →', JSON.stringify(out, null, 2));
      e.preventDefault(); 
      return;
    }

    if (!selectedId) return;

    if (e.key === 'Escape') { 
      setSelectedId(null); 
      e.preventDefault(); 
      return; 
    }

    const curZ = zones.find(zz => zz.id === selectedId)!;
    const curP = pos[selectedId] ?? { x:curZ.x, y:curZ.y, a:curZ.a, b:curZ.b };
    const step = e.shiftKey ? 10 : 1;

    if (e.altKey) {
      if (e.key === 'ArrowLeft')  patch(selectedId, { a: clamp(curP.a - step, MIN_W, vbW - curP.x) });
      if (e.key === 'ArrowRight') patch(selectedId, { a: clamp(curP.a + step, MIN_W, vbW - curP.x) });
      if (e.key === 'ArrowUp')    patch(selectedId, { b: clamp(curP.b - step, MIN_H, vbH - curP.y) });
      if (e.key === 'ArrowDown')  patch(selectedId, { b: clamp(curP.b + step, MIN_H, vbH - curP.b) });
    } else {
      if (e.key === 'ArrowLeft')  patch(selectedId, { x: clamp(curP.x - step, 0, vbW - curP.a) });
      if (e.key === 'ArrowRight') patch(selectedId, { x: clamp(curP.x + step, 0, vbW - curP.a) });
      if (e.key === 'ArrowUp')    patch(selectedId, { y: clamp(curP.y - step, 0, vbH - curP.b) });
      if (e.key === 'ArrowDown')  patch(selectedId, { y: clamp(curP.y + step, 0, vbH - curP.b) });
    }
    e.preventDefault();
  };

  const drawn = zones.map(z => ({ ...z, ...(pos[z.id] ?? {}) }));

  const Grid = () => {
    if (!showGrid) return null;
    const step = 64;
    const xs = []; 
    for (let x = 0; x <= vbW; x += step) {
      xs.push(<line key={'x'+x} x1={x} y1={0} x2={x} y2={vbH} stroke="rgba(255,255,255,0.08)" strokeWidth={1}/>);
    }
    const ys = []; 
    for (let y = 0; y <= vbH; y += step) {
      ys.push(<line key={'y'+y} x1={0} y1={y} x2={vbW} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth={1}/>);
    }
    return <g>{xs}{ys}</g>;
  };

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={`fixed inset-0 w-full h-full outline-none ${className} ${(passthrough && !expanded) ? 'pointer-events-none' : ''}`}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label="Hobby hotspots"
    >
      {src && (
        <image
          href={src}
          x="0" y="0" width="100%" height="100%"
          preserveAspectRatio="xMidYMid slice"
          pointerEvents="none"
        />
      )}

      <Grid />

      {drawn.map((z) => {
        if (expanded === z.id) return null;

        const clickable = !passthrough &&
          (!enableIds || enableIds.includes(z.id)) &&
          (!disableIds || !disableIds.includes(z.id));

        const isSel = selectedId === z.id;

        return (
          <g
            key={z.id}
            role="button"
            tabIndex={0}
            className={clickable ? "cursor-grab pointer-events-auto" : "pointer-events-none"}
            onPointerDown={(e) => { if (clickable) onZonePointerDown(z, e); }}
            onClick={() => { if (clickable && !movedRef.current) setSelectedId(z.id); }}
            
            onDoubleClick={() => { 
              if (clickable) onExpand?.(z.id);}}
          >
            <title>{z.title}</title>
            {renderShape(z, clickable)}

            {/* DEBUG: mostra contorno quando selezionato */}
            {false && isSel && (
              <rect
                x={z.x - 4} y={z.y - 4}
                width={z.a + 8} height={z.b + 8}
                rx={z.shape === 'pill' ? (z.b + 8) / 2 : 16}
                strokeDasharray="6 6" strokeWidth={1.5}
                fill="none" stroke="white"
                pointerEvents="none"
              />
            )}
          </g>
        );
      })}

      {/* Card espansa - con z-index forzato */}
     
    </svg>
  );
}