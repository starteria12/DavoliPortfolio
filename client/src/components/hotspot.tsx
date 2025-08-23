import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { usePortfolioState, type Section } from '@/hooks/use-portfolio-state';

interface HotspotProps {
  section: Section;
  icon: ReactNode;
  tooltip: string;
  className?: string;
  'data-testid'?: string;
}

export function Hotspot({ section, icon, tooltip, className, 'data-testid': testId }: HotspotProps) {
  const { navigateToSection } = usePortfolioState();

  const handleClick = () => {
    if (section !== 'home') {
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
