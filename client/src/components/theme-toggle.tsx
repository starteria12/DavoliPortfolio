import { Button } from '@/components/ui/button';
import { usePortfolioState } from '@/hooks/use-portfolio-state';

export function ThemeToggle() {
  const { currentTheme, toggleTheme } = usePortfolioState();
  
  const themeIcon = currentTheme === 'dark' ? '🌙' : '☀️';

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="glass glass-hover text-neutral-wheat dark:text-white border-0 h-auto px-md py-sm"
      aria-label="Toggle theme"
      data-testid="button-theme-toggle"
    >
      <span>{themeIcon} 4</span>
    </Button>
  );
}
