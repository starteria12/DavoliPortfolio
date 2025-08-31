import { useEffect, useState } from 'react';
import { Hotspot } from '@/components/hotspot';
import { SectionContainer } from '@/components/section-container';
import { ProjectCard } from '@/components/project-card';
import { ContactForm } from '@/components/contact-form';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageToggle } from '@/components/language-toggle';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePortfolioState } from '@/hooks/use-portfolio-state';
import { WelcomePopup } from '@/components/welcome-popup';
import HeroBackground from '@/components/HeroBackground';
import SVGHotspots from '@/components/SVGHotspots';
import imagine_home from '@assets/home page_1756142821440.png';
import imagine_blockchain from '@assets/imagine_blockchain_I_new.png';
import imagine_ferrari from '@assets/ferrari1_1756239681751.png';
import imagine_investimenti from '@assets/imagine_investimenti.png';
import imagine_ia from '@assets/imagine_ia.png';
import imagine_hobby from '@assets/imagine_hobby.png';


const projects = [
  {
    title: 'PlantIA',
    description: 'App React/TS + PostgreSQL per identificazione piante e consigli di cura tramite chat AI.',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'AI'],
    icon: '🌱',
  },
  {
    title: 'HSK Coach',
    description: 'Esercizi mobile e ripetizione dilazionata per apprendimento cinese (A1–A2).',
    tags: ['Mobile', 'Education', 'Chinese', 'SRS'],
    icon: '🇨🇳',
  },
  {
    title: 'Nova Instagram Automation',
    description: 'Contenuti generati da AI e pubblicazione programmata via Publer/Buffer.',
    tags: ['AI Content', 'Automation', 'Social Media', 'API'],
    icon: '📱',
  },
  {
    title: 'AI for Food Challenge',
    description: 'Ricerca e MVP per ridurre inefficienze nei supermercati con AI.',
    tags: ['Research', 'MVP', 'Food Tech', 'Optimization'],
    icon: '🍕',
  },
];

export default function Home() {
  const { currentSection, currentBackground, t, navigateToSection, changeBackground, resetToHome } = usePortfolioState();
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Preload hero images
    const homeImg = new Image();
    const blockchainImg = new Image();
    const ferrariImg = new Image();
    const investimentiImg = new Image();
    const iaImg = new Image();
    const hobbyImg = new Image();
    let loadedCount = 0;
    
    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount === 6) {
        setIsLoading(false);
      }
    };
    
    homeImg.onload = checkAllLoaded;
    blockchainImg.onload = checkAllLoaded;
    ferrariImg.onload = checkAllLoaded;
    investimentiImg.onload = checkAllLoaded;
    iaImg.onload = checkAllLoaded;
    hobbyImg.onload = checkAllLoaded;
    homeImg.onerror = () => {
      setImageError(true);
      checkAllLoaded();
    };
    blockchainImg.onerror = () => {
      setImageError(true);
      checkAllLoaded();
    };
    ferrariImg.onerror = () => {
      setImageError(true);
      checkAllLoaded();
    };
    investimentiImg.onerror = () => {
      setImageError(true);
      checkAllLoaded();
    };
    iaImg.onerror = () => {
      setImageError(true);
      checkAllLoaded();
    };
    hobbyImg.onerror = () => {
      setImageError(true);
      checkAllLoaded();
    };
    
    homeImg.src = imagine_home;
    blockchainImg.src = imagine_blockchain;
    ferrariImg.src = imagine_ferrari;
    investimentiImg.src = imagine_investimenti;
    iaImg.src = imagine_ia;
    hobbyImg.src = imagine_hobby;
  }, []);

  const getCurrentBackgroundImage = () => {
    if (currentBackground === 'blockchain') {
      return imagine_blockchain;
    }
    if (currentBackground === 'ferrari') {
      return imagine_ferrari;
    }
    if (currentBackground === 'investimenti') {
      return imagine_investimenti;
    }
    if (currentBackground === 'ia') {
      return imagine_ia;
    }
    if (currentBackground === 'hobby') {
      return imagine_hobby;
    }
    return imagine_home;
  };

  const getCurrentBackgroundImageSrc = () => {
    if (imageError) {
      // Return a transparent image or placeholder when there's an error
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMSIgaGVpZ2h0PSIxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iaHNsKDIwLCA2NyUsIDMxJSkiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9ImhzbCgyNSwgNzUlLCA0NyUpIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==';
    }
    return getCurrentBackgroundImage();
  };

  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 bg-dark-brown dark:bg-bg-dark flex items-center justify-center z-[1000] transition-opacity duration-[350ms]">
          <div className="text-center text-neutral-wheat dark:text-white">
            <div className="text-4xl mb-4">🤖</div>
            <div>Caricamento Portfolio...</div>
          </div>
        </div>
      )}

      {/* Hero Background */}
      <HeroBackground 
        src={getCurrentBackgroundImageSrc()} 
        withBlurFill 
      />
      
      {/* SVG Hotspots per tutte le scene */}
      {currentBackground === 'home' && (
        <SVGHotspots
          src={getCurrentBackgroundImageSrc()}
          viewBox="0 0 1536 1024"
          zones={[
            { id: "ferrari", label: "Apri sezione Ferrari", x: 800, y: 770, w: 400, h: 210, onClick: () => changeBackground("ferrari") },
            { id: "investments", label: "Apri sezione Investimenti", x: 470, y: 60, w: 320, h: 260, onClick: () => changeBackground("investimenti") },
            { id: "ai", label: "Apri sezione AI", x: 950, y: 500, w: 130, h: 250, onClick: () => changeBackground("ia") },
            { id: "blockchain", label: "Apri sezione Blockchain", x: 510, y: 750, w: 270, h: 170, onClick: () => changeBackground("blockchain") },
            { id: "hobbies", label: "Apri sezione Hobby", x: 1130, y: 370, w: 180, h: 180, onClick: () => changeBackground("hobby") },
          ]}
        />
      )}

      {/* Blockchain Scene SVG Hotspots */}
      {currentBackground === 'blockchain' && (
        <SVGHotspots
          src={getCurrentBackgroundImageSrc()}
          viewBox="0 0 1536 1024"
          zones={[
            { id: "ferrari", label: "Vai alla scena Ferrari", x: 250, y: 680, w: 220, h: 160, onClick: () => changeBackground("ferrari") },
            { id: "investments", label: "Vai alla scena Investimenti", x: 1150, y: 170, w: 150, h: 330, onClick: () => changeBackground("investimenti") },
            { id: "ai", label: "Vai alla scena AI", x: 1050, y: 610, w: 100, h: 170, onClick: () => changeBackground("ia") },
            { id: "hobbies", label: "Vai alla scena Hobby", x: 1160, y: 600, w: 120, h: 170, onClick: () => changeBackground("hobby") },
          ]}
        />
      )}

      {/* Ferrari Scene SVG Hotspots */}
      {currentBackground === 'ferrari' && (
        <SVGHotspots
          src={getCurrentBackgroundImageSrc()}
          viewBox="0 0 1536 1024"
          zones={[
            { id: "investments", label: "Vai alla scena Investimenti", x: 300, y: 230, w: 170, h: 120, onClick: () => changeBackground("investimenti") },
            { id: "ai", label: "Vai alla scena AI", x: 1230, y: 250, w: 230, h: 760, onClick: () => changeBackground("ia") },
            { id: "blockchain", label: "Vai alla scena Blockchain", x: 1030, y: 520, w: 190, h: 150, onClick: () => changeBackground("blockchain") },
            { id: "hobbies", label: "Vai alla scena Hobby", x: 950, y: 820, w: 250, h: 180, onClick: () => changeBackground("hobby") },
          ]}
        />
      )}

      {/* Investimenti Scene SVG Hotspots */}
      {currentBackground === 'investimenti' && (
        <SVGHotspots
          src={getCurrentBackgroundImageSrc()}
          viewBox="0 0 1536 1024"
          zones={[
            { id: "hobbies", label: "Vai alla scena Hobby", x: 1030, y: 860, w: 200, h: 170, onClick: () => changeBackground("hobby") },
            { id: "ai", label: "Vai alla scena AI", x: 850, y: 430, w: 250, h: 380, onClick: () => changeBackground("ia") },
            { id: "blockchain", label: "Vai alla scena Blockchain", x: 250, y: 500, w: 300, h: 230, onClick: () => changeBackground("blockchain") },
            { id: "ferrari", label: "Vai alla scena Ferrari", x: 1230, y: 780, w: 300, h: 150, onClick: () => changeBackground("ferrari") },
          ]}
        />
      )}

      {/* IA Scene SVG Hotspots */}
      {currentBackground === 'ia' && (
        <SVGHotspots
          src={getCurrentBackgroundImageSrc()}
          viewBox="0 0 1536 1024"
          zones={[
            { id: "ferrari", label: "Vai alla scena Ferrari", x: 140, y: 280, w: 250, h: 150, onClick: () => changeBackground("ferrari") },
            { id: "blockchain", label: "Vai alla scena Blockchain", x: 1280, y: 480, w: 250, h: 180, onClick: () => changeBackground("blockchain") },
            { id: "investments", label: "Vai alla scena Investimenti", x: 1170, y: 150, w: 350, h: 250, onClick: () => changeBackground("investimenti") },
            { id: "hobbies", label: "Vai alla scena Hobby", x: 200, y: 790, w: 200, h: 120, onClick: () => changeBackground("hobby") },
          ]}
        />
      )}

      {/* Hobby Scene - No navigation hotspots, only dropdown menus */}
      
      {/* Hero overlay - hidden in hobby section to keep image bright */}
      {currentSection !== 'hobbies' && <div className="hero-overlay" aria-hidden="true" />}

      {/* Header Controls */}
      <div className="fixed top-lg left-lg flex gap-sm z-[100]">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => resetToHome()}
          className="glass glass-hover text-neutral-wheat dark:text-white border-0 h-auto px-md py-sm"
          aria-label="Home"
          data-testid="button-home"
        >
          🏠 1
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigateToSection('contact')}
          className="glass glass-hover text-neutral-wheat dark:text-white border-0 h-auto px-md py-sm"
          aria-label="Contact"
          data-testid="button-contact-quick"
        >
          📧 2
        </Button>
      </div>
      
      <div className="fixed top-lg right-lg flex gap-sm z-[100]">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      {/* App Container */}
      <div className="relative w-screen h-screen overflow-hidden">
        {/* Home Section */}
        <section
          id="main-content"
          className={`absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center transition-all duration-[350ms] z-10 ${
            currentSection === 'home' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          role="main"
          aria-label="Home page"
        >

          {/* Vecchi hotspot rimossi - ora utilizziamo SVGHotspots sopra */}
        </section>

        {/* AI Projects Section */}
        <SectionContainer
          id="ai-projects"
          title={t.aiProjectsTitle}
          subtitle={t.aiProjectsSubtitle}
          isActive={currentSection === 'ai-projects'}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tags={project.tags}
                icon={project.icon}
              />
            ))}
          </div>
        </SectionContainer>

        {/* Ferrari Work Section */}
        <SectionContainer
          id="ferrari-work"
          title={t.ferrariTitle}
          subtitle={t.ferrariSubtitle}
          isActive={currentSection === 'ferrari-work'}
        >
          <div className="space-y-lg">
            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">2022 - Presente</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Heat Treatment Specialist</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Ottimizzazione processi di trattamento termico per componenti ad alte prestazioni. 
                Implementazione di soluzioni innovative per migliorare le proprietà meccaniche dei 
                materiali utilizzati nei motori Ferrari.
              </p>
            </div>

            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">2021 - 2022</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Materials Research</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Ricerca e sviluppo di nuove leghe metalliche per applicazioni automotive di lusso. 
                Collaborazione con team internazionali per testing e validazione materiali.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md mt-xl">
              {['Trattamenti Termici', 'Metallurgia', 'Controllo Qualità', 'Innovazione', 'Testing', 'R&D'].map((skill) => (
                <div
                  key={skill}
                  className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>

        {/* Hobbies Section */}
        <SectionContainer
          id="hobbies"
          title={t.hobbiesTitle}
          subtitle={t.hobbiesSubtitle}
          isActive={currentSection === 'hobbies'}
        >
          <div style={{ maxWidth: '1200px', margin: 'auto' }}>
            <svg id="hobby-svg" viewBox="0 0 1920 1080" width="100%" role="img" aria-label="Sezione Hobby interattiva">
              <defs>
                <style>
                  {`
                    .hit {
                      fill: transparent;
                      stroke: transparent;
                      cursor: pointer;
                    }
                    .menu:focus .hit,
                    .menu:focus-visible .hit,
                    .menu:hover .hit {
                      stroke: rgba(34,197,94,.95);
                      stroke-width: 3;
                      rx: 12; ry: 12;
                    }

                    .panel {
                      visibility: visible;
                      opacity: 0;
                      pointer-events: none;
                      transition: opacity .2s ease;
                    }
                    .menu.open .panel {
                      visibility: visible;
                      opacity: 1;
                      pointer-events: auto;
                    }

                    .glass {
                      fill: rgba(17,25,40,0.55);
                    }
                    .glass-stroke {
                      stroke: rgba(255,255,255,0.08);
                      stroke-width: 1;
                    }

                    .item {
                      font: 500 26px/1.3 system-ui, -apple-system, Segoe UI, Roboto, Inter, sans-serif;
                      fill: #e5e7eb;
                      cursor: pointer;
                    }
                    .item:hover { fill: #34d399; }
                    .caption {
                      font: 400 20px/1.35 system-ui, Inter, sans-serif;
                      fill: #94a3b8;
                    }
                  `}
                </style>
              </defs>

              {/* Immagine di sfondo */}
              <image href={imagine_hobby} x="0" y="0" width="1920" height="1080" preserveAspectRatio="xMidYMid meet" />

              {/* MENU 1 - Cinese */}
              <g className="menu" id="menu-cinese" role="button" tabIndex={0}
                 aria-label="Apri menu: Cinese" aria-expanded="false" aria-controls="panel-cinese"
                 onClick={(e) => {
                   const menu = e.currentTarget;
                   menu.classList.toggle('open');
                   menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                 }}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' || e.key === ' ') {
                     e.preventDefault();
                     const menu = e.currentTarget;
                     menu.classList.toggle('open');
                     menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                   }
                 }}>
                <rect className="hit" x="260" y="220" width="260" height="160" />
                <g className="panel" id="panel-cinese" transform="translate(540,220)">
                  <rect x="0" y="0" width="420" height="220" rx="16" className="glass glass-stroke"/>
                  <text x="20" y="44" className="item">Lingua Cinese</text>
                  <text x="20" y="84" className="caption">HSK, caratteri tradizionali</text>
                  <text x="20" y="136" className="item">Milestones</text>
                  <text x="20" y="176" className="item">Risorse</text>
                </g>
              </g>

              {/* MENU 2 - Fisica Quantistica */}
              <g className="menu" id="menu-quantum" role="button" tabIndex={0}
                 aria-label="Apri menu: Fisica quantistica" aria-expanded="false" aria-controls="panel-quantum"
                 onClick={(e) => {
                   const menu = e.currentTarget;
                   menu.classList.toggle('open');
                   menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                 }}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' || e.key === ' ') {
                     e.preventDefault();
                     const menu = e.currentTarget;
                     menu.classList.toggle('open');
                     menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                   }
                 }}>
                <rect className="hit" x="640" y="240" width="260" height="160" />
                <g className="panel" id="panel-quantum" transform="translate(920,240)">
                  <rect x="0" y="0" width="420" height="220" rx="16" className="glass glass-stroke"/>
                  <text x="20" y="44" className="item">Fisica Quantistica</text>
                  <text x="20" y="84" className="caption">Feynman, esperimenti mentali</text>
                  <text x="20" y="136" className="item">Progetti</text>
                  <text x="20" y="176" className="item">Letture</text>
                </g>
              </g>

              {/* MENU 3 - Geopolitica */}
              <g className="menu" id="menu-geopolitica" role="button" tabIndex={0}
                 aria-label="Apri menu: Geopolitica" aria-expanded="false" aria-controls="panel-geopolitica"
                 onClick={(e) => {
                   const menu = e.currentTarget;
                   menu.classList.toggle('open');
                   menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                 }}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' || e.key === ' ') {
                     e.preventDefault();
                     const menu = e.currentTarget;
                     menu.classList.toggle('open');
                     menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                   }
                 }}>
                <rect className="hit" x="1020" y="240" width="260" height="160" />
                <g className="panel" id="panel-geopolitica" transform="translate(1300,240)">
                  <rect x="0" y="0" width="420" height="220" rx="16" className="glass glass-stroke"/>
                  <text x="20" y="44" className="item">Geopolitica</text>
                  <text x="20" y="84" className="caption">Dinamiche globali</text>
                  <text x="20" y="136" className="item">Analisi</text>
                  <text x="20" y="176" className="item">Mappe</text>
                </g>
              </g>

              {/* MENU 4 - Storia dell'Innovazione */}
              <g className="menu" id="menu-storia" role="button" tabIndex={0}
                 aria-label="Apri menu: Storia" aria-expanded="false" aria-controls="panel-storia"
                 onClick={(e) => {
                   const menu = e.currentTarget;
                   menu.classList.toggle('open');
                   menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                 }}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' || e.key === ' ') {
                     e.preventDefault();
                     const menu = e.currentTarget;
                     menu.classList.toggle('open');
                     menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                   }
                 }}>
                <rect className="hit" x="260" y="520" width="260" height="160" />
                <g className="panel" id="panel-storia" transform="translate(540,520)">
                  <rect x="0" y="0" width="420" height="220" rx="16" className="glass glass-stroke"/>
                  <text x="20" y="44" className="item">Storia Innovazione</text>
                  <text x="20" y="84" className="caption">Periodi chiave tecnologia</text>
                  <text x="20" y="136" className="item">Timeline</text>
                  <text x="20" y="176" className="item">Personaggi</text>
                </g>
              </g>

              {/* MENU 5 - Psicologia Cognitiva */}
              <g className="menu" id="menu-psicologia" role="button" tabIndex={0}
                 aria-label="Apri menu: Psicologia Cognitiva" aria-expanded="false" aria-controls="panel-psicologia"
                 onClick={(e) => {
                   const menu = e.currentTarget;
                   menu.classList.toggle('open');
                   menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                 }}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' || e.key === ' ') {
                     e.preventDefault();
                     const menu = e.currentTarget;
                     menu.classList.toggle('open');
                     menu.setAttribute('aria-expanded', menu.classList.contains('open').toString());
                   }
                 }}>
                <rect className="hit" x="640" y="520" width="260" height="160" />
                <g className="panel" id="panel-psicologia" transform="translate(920,520)">
                  <rect x="0" y="0" width="420" height="220" rx="16" className="glass glass-stroke"/>
                  <text x="20" y="44" className="item">Psicologia Cognitiva</text>
                  <text x="20" y="84" className="caption">Processi mentali e decisioni</text>
                  <text x="20" y="136" className="item">Ricerche</text>
                  <text x="20" y="176" className="item">Applicazioni</text>
                </g>
              </g>
            </svg>
          </div>

          {/* Riquadri informativi stile Ferrari */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-md mt-xl max-w-4xl mx-auto">
            {['Studio Quotidiano', 'Ricerca Teorica', 'Analisi Globale', 'Timeline Storica'].map((skill) => (
              <div
                key={skill}
                className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25"
                data-testid={`skill-${skill.toLowerCase().replace(' ', '-')}`}
              >
                {skill}
              </div>
            ))}
          </div>
        </SectionContainer>

        {/* Investments Section */}
        <SectionContainer
          id="investments"
          title={t.investmentsTitle}
          subtitle={t.investmentsSubtitle}
          isActive={currentSection === 'investments'}
        >
          <div className="space-y-lg">
            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Strategia di Investimento</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Portfolio Diversificato</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Approccio sistematico agli investimenti con focus su ETF globali, 
                tecnologie emergenti e mercati in crescita. Analisi tecnica e fondamentale 
                per decisioni d'investimento informate.
              </p>
            </div>

            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Settori di Interesse</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Technology & AI</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Investimenti mirati in aziende innovative nel settore AI, blockchain, 
                e tecnologie emergenti. Particolare attenzione a startup con potenziale 
                di crescita esponenziale.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md mt-xl">
              {['ETF Globali', 'Tech Stocks', 'Crypto', 'Green Energy', 'Healthcare', 'Real Estate'].map((sector) => (
                <div
                  key={sector}
                  className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25"
                >
                  {sector}
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>

        {/* Blockchain Section */}
        <SectionContainer
          id="blockchain"
          title={t.blockchainTitle}
          subtitle={t.blockchainSubtitle}
          isActive={currentSection === 'blockchain'}
        >
          <div className="space-y-lg">
            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Master in Blockchain</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Certificazione in corso</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Attualmente sto completando un master specializzato in tecnologie blockchain, 
                smart contracts e applicazioni decentralizzate. Focus su Ethereum, Solidity 
                e architetture DeFi.
              </p>
            </div>

            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Progetti Blockchain</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">DApps & Smart Contracts</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Sviluppo di applicazioni decentralizzate e smart contracts per diversi casi d'uso: 
                NFT marketplace, sistemi di votazione digitale, e protocolli DeFi per 
                gestione automatica di fondi.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md mt-xl">
              {['Ethereum', 'Solidity', 'Web3.js', 'DeFi', 'NFTs', 'Smart Contracts'].map((tech) => (
                <div
                  key={tech}
                  className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>

        {/* Contact Section */}
        <SectionContainer
          id="contact"
          title={t.contactTitle}
          subtitle={t.contactSubtitle}
          isActive={currentSection === 'contact'}
        >
          <ContactForm />
        </SectionContainer>
      </div>

      {/* Welcome Popup - Solo primo accesso */}
      <WelcomePopup />
    </>
  );
}
