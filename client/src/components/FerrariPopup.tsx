// src/components/ferrari-popup.tsx
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const FERRARI_SHOWN_KEY = 'mattia-portfolio-ferrari-shown';

export function FerrariPopup({ t }: { t?: any }) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenShown, setHasBeenShown] = useState(false);

  // Controlla se è già stato mostrato
  useEffect(() => {
    try {
      const shown = localStorage.getItem(FERRARI_SHOWN_KEY);
      setHasBeenShown(!!shown);
    } catch {
      setHasBeenShown(false);
    }
  }, []);

  // Ascolta l'evento personalizzato per mostrare il popup
  useEffect(() => {
    const onOpen = () => {
      if (!hasBeenShown) {
        setIsVisible(true);
      }
    };

    window.addEventListener('open-ferrari-popup' as any, onOpen as EventListener);
    return () => {
      window.removeEventListener('open-ferrari-popup' as any, onOpen as EventListener);
    };
  }, [hasBeenShown]);

  // ESC per chiudere
  useEffect(() => {
    if (!isVisible) return;
    const onKey = (e: KeyboardEvent) => { 
      if (e.key === 'Escape') handleClose(); 
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
    try { 
      localStorage.setItem(FERRARI_SHOWN_KEY, 'true');
      setHasBeenShown(true);
    } catch {}
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 pointer-events-auto" onClick={handleClose} />

      <div
        className="relative glass rounded-2xl p-lg shadow-2xl backdrop-blur-xl text-white w-[min(92vw,560px)] pointer-events-auto"
        style={{ backgroundColor: 'rgba(139, 0, 0, 0.9)' }} // Rosso Ferrari
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ferrari-title"
      >
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <div className="text-yellow-400 font-semibold text-sm mb-1">
              {t?.ferrariPopupTitle ?? '🏎️ Ferrari'}
            </div>
            <h3 id="ferrari-title" className="text-xl font-semibold mb-2">
              {t?.ferrariPopupHeadline ?? 'Benvenuto nella sezione Ferrari'}
            </h3>
            <p className="opacity-90 leading-relaxed">
              {t?.ferrariPopupBody ?? 'Qui trovi la mia esperienza in Ferrari come specialista in trattamenti termici. Clicca sugli elementi interattivi per scoprire di più sul mio lavoro e le competenze sviluppate.'}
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