import { useState, useCallback, useEffect } from 'react';
import { translations, type Language, type Translation } from '@/lib/translations';

export type Section = 'home' | 'ai-projects' | 'ferrari-work' | 'investments' | 'blockchain' | 'hobbies' | 'contact';
export type Theme = 'light' | 'dark';
export type BackgroundScene = 'home' | 'blockchain';

interface PortfolioState {
  currentSection: Section;
  currentLanguage: Language;
  currentTheme: Theme;
  currentBackground: BackgroundScene;
  isTransitioning: boolean;
}

export function usePortfolioState() {
  const [state, setState] = useState<PortfolioState>({
    currentSection: 'home',
    currentLanguage: 'it',
    currentTheme: 'dark',
    currentBackground: 'home',
    isTransitioning: false,
  });

  const t: Translation = translations[state.currentLanguage];

  // Navigate to section
  const navigateToSection = useCallback((section: Section) => {
    if (section === state.currentSection || state.isTransitioning) return;

    setState(prev => ({ ...prev, isTransitioning: true }));
    
    // Update URL
    if (section === 'home') {
      history.pushState({ section }, '', '/');
    } else {
      history.pushState({ section }, '', `#${section}`);
    }

    // Delay to allow for smooth transition
    setTimeout(() => {
      setState(prev => ({ 
        ...prev, 
        currentSection: section, 
        isTransitioning: false 
      }));
    }, 100);
  }, [state.currentSection, state.isTransitioning]);

  // Toggle language
  const toggleLanguage = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentLanguage: prev.currentLanguage === 'it' ? 'en' : 'it'
    }));
  }, []);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentTheme: prev.currentTheme === 'dark' ? 'light' : 'dark'
    }));
  }, []);

  // Change background scene
  const changeBackground = useCallback((background: BackgroundScene) => {
    console.log('changeBackground called with:', background);
    setState(prev => {
      console.log('Previous state:', prev);
      // Force change even if it's the same
      const newState = {
        ...prev,
        currentBackground: background,
        currentSection: 'home' // Reset to home when changing background
      };
      console.log('New state:', newState);
      return newState;
    });
  }, []);

  // Force reset to home background
  const resetToHome = useCallback(() => {
    console.log('Forcing reset to home background');
    setState({
      currentSection: 'home',
      currentLanguage: 'it',
      currentTheme: 'dark',
      currentBackground: 'home',
      isTransitioning: false,
    });
  }, []);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.currentTheme === 'dark');
    root.classList.toggle('light', state.currentTheme === 'light');
  }, [state.currentTheme]);

  // Apply language to document
  useEffect(() => {
    document.documentElement.lang = state.currentLanguage;
  }, [state.currentLanguage]);

  // Handle browser navigation
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const section = (event.state?.section || 'home') as Section;
      setState(prev => ({ ...prev, currentSection: section }));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && state.currentSection !== 'home') {
        navigateToSection('home');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [state.currentSection, navigateToSection]);

  return {
    ...state,
    t,
    navigateToSection,
    toggleLanguage,
    toggleTheme,
    changeBackground,
    resetToHome,
  };
}
