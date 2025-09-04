import { Button } from '@/components/ui/button';
export function LanguageToggle({ 
  currentLanguage, 
  toggleLanguage 
}: { 
  currentLanguage: string;
  toggleLanguage: () => void;
}) {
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