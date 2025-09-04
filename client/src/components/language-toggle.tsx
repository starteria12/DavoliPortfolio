import React from 'react';
import { Button } from '@/components/ui/button';
import { usePortfolioState } from '@/hooks/use-portfolio-state';

export function LanguageToggle() {
  const { t, currentLanguage, toggleLanguage } = usePortfolioState();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="glass glass-hover text-neutral-wheat dark:text-white border-0 h-auto px-md py-sm"
      aria-label="Toggle language"
      data-testid="button-language-toggle"
    >
      {currentLanguage?.toUpperCase() || 'IT'}
    </Button>
  );
}