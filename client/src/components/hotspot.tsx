import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { usePortfolioState, type Section, type BackgroundScene } from '@/hooks/use-portfolio-state';

interface HotspotProps {
  section?: Section;
  background?: BackgroundScene;
  icon: ReactNode;
  tooltip: string;
  className?: string;
  'data-testid'?: string;
}

export function Hotspot({ section, background, icon, tooltip, className, 'data-testid': testId }: HotspotProps) {
  const { navigateToSection, changeBackground } = usePortfolioState();

  const handleClick = () => {
    console.log('Hotspot clicked!', { background, section });
    if (background) {
      console.log('Changing background to:', background);
      changeBackground(background);
    } else if (section && section !== 'home') {
      console.log('Navigating to section:', section);
      navigateToSection(section);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'hotspot glass',
        className
      )}
      aria-label={tooltip}
      tabIndex={0}
      data-testid={testId}
    >
      <span className="hotspot-icon">{icon}</span>
      <div className="tooltip">{tooltip}</div>
    </button>
  );
}
