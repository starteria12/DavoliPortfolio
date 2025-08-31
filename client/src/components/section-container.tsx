import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { usePortfolioState } from '@/hooks/use-portfolio-state';

interface SectionContainerProps {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  isActive: boolean;
  hideHeader?: boolean;
  transparentBackground?: boolean;
}

export function SectionContainer({ id, title, subtitle, children, isActive, hideHeader, transparentBackground }: SectionContainerProps) {
  const { navigateToSection, t } = usePortfolioState();

  return (
    <section
      id={id}
      className={cn(
        'fixed top-0 left-0 w-full h-full transition-all duration-[350ms] ease-in-out z-20 overflow-y-auto',
        transparentBackground ? 'bg-transparent' : 'bg-dark-brown dark:bg-bg-dark',
        isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
      )}
      role="main"
      aria-label={title}
    >
      {/* Back Button */}
      {isActive && (
        <Button
          onClick={() => navigateToSection('home')}
          className="fixed top-lg left-lg w-12 h-12 glass glass-hover text-neutral-wheat dark:text-white border-0 rounded-full p-0 z-50"
          aria-label={t.backToHome}
          data-testid="button-back-home"
        >
          <span className="text-xl">←</span>
        </Button>
      )}

      <div className="max-w-6xl mx-auto px-lg py-2xl pt-16">
        {!hideHeader && (
          <header className="mb-2xl">
            <h2 className="text-3xl font-bold mb-md text-accent-red">{title}</h2>
            <p className="text-lg opacity-80 text-neutral-wheat dark:text-white">{subtitle}</p>
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
