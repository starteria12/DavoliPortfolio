import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { usePortfolioState } from '@/hooks/use-portfolio-state';

const WELCOME_SHOWN_KEY = 'mattia-portfolio-welcome-shown';

export function WelcomePopup() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = usePortfolioState();

  // Primo accesso: mostra se non ancora visto
  useEffect(() => {
    try {
      const hasBeenShown = localStorage.getItem(WELCOME_SHOWN_KEY);
      if (!hasBeenShown) setIsVisible(true);
    } catch {
      // in ambienti senza localStorage ignora
      setIsVisible(true);
    }
  }, []);

  // Riapertura su richiesta: window.dispatchEvent(new CustomEvent('open-welcome'))
  useEffect(() => {
    const onOpen = () => setIsVisible(true);
    // cast leggero per TS
    window.addEventListener('open-welcome' as unknown as keyof WindowEventMap, onOpen as EventListener);
    return () => {
      window.removeEventListener('open-welcome' as unknown as keyof WindowEventMap, onOpen as EventListener);
    };
  }, []);

  // ESC per chiudere
  useEffect(() => {
    if (!isVisible) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
    try { localStorage.setItem(WELCOME_SHOWN_KEY, 'true'); } catch {}
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      {/* overlay cliccabile per chiudere */}
      <div className="absolute inset-0 bg-black/50 pointer-events-auto" onClick={handleClose} />
      <div
        className="relative glass rounded-2xl p-lg shadow-2xl backdrop-blur-xl text-white w-[min(92vw,560px)] pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
      >
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <div className="text-accent-red font-semibold text-sm mb-1">{t?.welcomeTitle ?? 'Benvenuto!'}</div>
            <h3 id="welcome-title" className="text-xl font-semibold mb-2">
              {t?.welcomeHeadline ?? 'Grazie per aver visitato il mio portfolio'}
            </h3>
            <p className="opacity-90 leading-relaxed">
              {t?.welcomeBody ?? 'Qui trovi una panoramica dei miei progetti, investimenti e interessi. Usa i riquadri interattivi per esplorare.Per capire inizia col cliccare sulla lampada. '}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="glass rounded-full px-3 py-1 shrink-0 hover:bg-opacity-30"
            onClick={handleClose}
            aria-label="Chiudi"
            title="Chiudi"
          >
            ✕
          </Button>
        </div>
      </div>
    </div>
  );
}
