import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { usePortfolioState } from '@/hooks/use-portfolio-state';

const WELCOME_SHOWN_KEY = 'mattia-portfolio-welcome-shown';

export function WelcomePopup() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = usePortfolioState();

  useEffect(() => {
    // Controlla se è il primo accesso
    const hasBeenShown = localStorage.getItem(WELCOME_SHOWN_KEY);
    if (!hasBeenShown) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem(WELCOME_SHOWN_KEY, 'true');
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <div className="glass glass-hover bg-white/10 dark:bg-white/10 p-xl rounded-lg max-w-md mx-4 text-center">
        <h2 
          id="welcome-title"
          className="text-2xl font-bold mb-lg text-neutral-wheat dark:text-white"
        >
          👋
        </h2>
        <p className="text-lg mb-xl text-neutral-wheat dark:text-white opacity-90">
          {t.welcomeMessage}
        </p>
        <Button
          onClick={handleClose}
          className="glass glass-hover bg-white/20 hover:bg-white/30 text-neutral-wheat dark:text-white border-0 px-xl py-md"
          data-testid="welcome-popup-ok"
        >
          {t.okButton}
        </Button>
      </div>
    </div>
  );
}