import React from 'react';
import { Button } from '@/components/ui/button';

export function HelpButton({ onShowWelcome }: { onShowWelcome: () => void }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onShowWelcome}
      className="glass glass-hover text-neutral-wheat dark:text-white border-0 h-auto px-md py-sm"
      aria-label="Help"
      data-testid="button-help"
    >
      ?
    </Button>
  );
}