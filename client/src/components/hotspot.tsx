import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { usePortfolioState, type Section, type BackgroundScene } from '@/hooks/use-portfolio-state';

type BoxPosition = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type HotspotProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  section?: Section;
  background?: BackgroundScene;
  icon: ReactNode | string;
  tooltip: string;
  className?: string;
  box?: BoxPosition;
  'data-testid'?: string;
};

export function Hotspot({ 
  section, 
  background, 
  icon, 
  tooltip, 
  className, 
  box,
  onClick,
  ...buttonProps 
}: HotspotProps) {
  const { navigateToSection, changeBackground } = usePortfolioState();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Se c'è un onClick personalizzato, usalo
    if (onClick) {
      onClick(event);
      return;
    }

    // Altrimenti usa la logica interna
    if (background) {
      changeBackground(background);
    } else if (section && section !== 'home') {
      navigateToSection(section);
    }
  };

  // Se è fornito un box, usa coordinate percentuali
  const positionStyle = box ? {
    position: 'absolute' as const,
    left: `${box.left}%`,
    top: `${box.top}%`,
    width: `${box.width}%`,
    height: `${box.height}%`,
  } : {};

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn('hotspot glass', className)}
      style={positionStyle}
      aria-label={tooltip}
      tabIndex={0}
      {...buttonProps}
    >
      <span className="hotspot-icon">
        {typeof icon === 'string' ? <span aria-hidden>{icon}</span> : icon}
      </span>
      <div className="tooltip">{tooltip}</div>
    </button>
  );
}
