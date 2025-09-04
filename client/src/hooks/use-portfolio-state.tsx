import { useState, useCallback, useEffect,useMemo } from 'react';
import { translations, type Language } from '@/lib/translations';


export type Section = 'home' | 'ai-projects' | 'ferrari-work' | 'investments' | 'blockchain' | 'hobby' | 'contact';
export type Theme = 'light' | 'dark';
export type BackgroundScene = 'home' | 'blockchain' | 'ferrari' | 'investimenti' | 'ia' | 'hobby';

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

  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

  // Get current translations
  const t = useMemo(() => translations[state.currentLanguage], [state.currentLanguage]);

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
    console.log('Current language:', state.currentLanguage); // Debug
    setState(prev => ({
      ...prev,
      currentLanguage: prev.currentLanguage === 'it' ? 'en' : 'it'
    }));

    // Save preference to localStorage
    const newLang = state.currentLanguage === 'it' ? 'en' : 'it';
    console.log('New language:', newLang); // Debug
    localStorage.setItem('preferred-language', newLang);
  }, [state.currentLanguage]);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentTheme: prev.currentTheme === 'dark' ? 'light' : 'dark'
    }));
  }, []);

  // Change background scene
  const changeBackground = useCallback((background: BackgroundScene) => {
    setState(prev => ({
      ...prev,
      currentBackground: background,
      currentSection: 'home' as Section // Reset to home when changing background
    }));
  }, []);

  // Force reset to home background
  const resetToHome = useCallback(() => {
    setState({
      currentSection: 'home',
      currentLanguage: 'it',
      currentTheme: 'dark',
      currentBackground: 'home',
      isTransitioning: false,
    });

    // Update URL
    history.pushState({ section: 'home' }, '', '/');
  }, []);

  // Show welcome popup
  const showWelcome = useCallback(() => {
    localStorage.removeItem('mattia-portfolio-welcome-shown');
    window.dispatchEvent(new CustomEvent('open-welcome'));
    setShowWelcomePopup(true);
  }, []);

  // Load saved language preference on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('preferred-language') as Language;
      if (savedLang && (savedLang === 'it' || savedLang === 'en')) {
        setState(prev => ({ ...prev, currentLanguage: savedLang }));
      }
    } catch (error) {
      // Ignore localStorage errors
    }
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
    showWelcome,
  };
}