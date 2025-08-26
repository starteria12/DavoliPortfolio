import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { usePortfolioState, type Section, type BackgroundScene } from '@/hooks/use-portfolio-state';

type HotspotProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  section?: Section;
  background?: BackgroundScene;
  icon: ReactNode | string;
  tooltip: string;
  className?: string;
  'data-testid'?: string;
};

export function Hotspot({ 
  section, 
  background, 
  icon, 
  tooltip, 
  className, 
  onClick,
  ...buttonProps 
}: HotspotProps) {
  const { navigateToSection, changeBackground } = usePortfolioState();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('🔘 Hotspot clicked!', { background, section });
    // Se c'è un onClick personalizzato, usalo
    if (onClick) {
      console.log('🔘 Using custom onClick');
      onClick(event);
      return;
    }

    // Altrimenti usa la logica interna
    if (background) {
      console.log('🔘 Changing background to:', background);
      changeBackground(background);
    } else if (section && section !== 'home') {
      console.log('🔘 Navigating to section:', section);
      navigateToSection(section);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn('hotspot glass', className)}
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
