// src/pages/Home.tsx
import { useEffect, useState } from 'react';
import { SectionContainer } from '@/components/section-container';
import { LanguageToggle } from '@/components/language-toggle';
import { Button } from '@/components/ui/button';
import React from 'react';

import { usePortfolioState } from '@/hooks/use-portfolio-state';
import { WelcomePopup } from '@/components/welcome-popup';
import HeroBackground from '@/components/HeroBackground';
import SVGHotspots from '@/components/SVGHotspots';
import HobbyHotspots, { HobbyZone } from '@/components/HobbyHotspots';
import { HelpButton } from '@/components/help-button';

import imagine_home from '@assets/home page_1756142821440.png';
import imagine_blockchain from '@assets/imagine_blockchain_I_new.png';
import imagine_ferrari from '@assets/ferrari1_1756239681751.png';
import imagine_investimenti from '@assets/imagine_investimenti.png';
import imagine_ia from '@assets/imagine_ia.png';
import imagine_hobby from '@assets/imagine_hobby.png';

// Componente per il contenuto delle card
function BodyContent({ body }: { body: string | string[] }) {
  if (Array.isArray(body)) {
    return (
      <ul className="list-disc pl-5 space-y-1 opacity-90">
        {body.map((item, i) => (
          <li key={i}>
            {typeof item === 'string' && item.includes('http') ? (
              <a 
                href={item.includes('http') ? item.split(' ').find(word => word.includes('http')) || item : item}
                target="_blank" 
                rel="noopener noreferrer" 
                className="underline hover:opacity-80"
              >
                {item}
              </a>
            ) : item}
          </li>
        ))}
      </ul>
    );
  }
  return <p className="opacity-90 leading-relaxed">{body}</p>;
}

export default function Home() {
  // Usa SOLO le variabili da usePortfolioState - non ridefinire
  const { 
    currentSection, 
    currentBackground,
    currentLanguage,
    t, 
    navigateToSection, 
    changeBackground, 
    resetToHome,
    showWelcome,
    toggleLanguage
  } = usePortfolioState();
  useEffect(() => {
  }, [currentLanguage, t]);

  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [expandedCard, setExpandedCard] = useState<{
    zoneId: string;
    zone: HobbyZone;
  } | null>(null);

  // Definizione delle zone per ogni sezione
  const tutorialZones: HobbyZone[] = [
    {
      id: 'tutorial',
      title: 'Tutorial',
      lead: 'Come funziona?',
      body: ['Per navigare dentro questo sito web devi interagire con i giusti oggetti, esattamente come hai appena fatto con questa lampada.'],
      x: 250, y: 230, a: 200, b: 272,
      shape: 'pill',
    },
  ];

  const blockchainZones: HobbyZone[] = [
    {
      id: 'blockchain-info',
      title: 'Blockchain & Crypto',
      lead: 'Sommario',
      body: [
        "Credo che la blockchain sarà il futuro della tecnologia soprattutto per l'immagazzinamento dei dati e la loro sicurezza",
        'Certificato MasterZ: https://www.xnft.one/x/616025021',  
        'Account X: https://x.com/darkwol61228989',
      ],
      x: 330, y: 100, a: 350, b: 392,
      shape: 'pill',
    },
  ];

  const ferrariZones: HobbyZone[] = [
    {
      id: 'ferrari-info',
      title: 'Ferrari',
      lead: 'Sommario',
      body: ["Attualmente ricopro la posizione di operaio specializzato in trattamenti termici all'interno dell'azienda Ferrari s.p.a a Maranello. Ricopro questa posizione a partire dal 4/9/2023. Qui ho avuto modo di interfacciarmi con una grande moltitudine di persone e situazioni. Ho migliorato ulteriormente il mio management poiché, facendo anche il turno notturno, sono da solo per tutta la notte. Insieme a me ho un team di un paio di persone che, quando necessario, bisogna organizzarsi per portare a termine il compito e queste responsabilità, quando sono di turno, ricadono spesso su di me."],
      x: 220, y: 420, a: 620, b: 432,
      shape: 'pill',
    },
  ];

  const investimentiZones: HobbyZone[] = [
    {
      id: 'investimenti-info',
      title: 'Finanza & Investimenti',
      lead: 'Parte',
      body: [
        'La base della nostra attuale società, impossibile da ignorare.',
        'Link per visualizzare il sommario del mio portafoglio:'
      ],
      x: 20, y: 30, a: 720, b: 272,
      shape: 'pill',
    },
  ];

  const iaZones: HobbyZone[] = [
    {
      id: 'ia-info',
      title: 'IA',
      lead: 'Sommario',
      body: [
        "Questo web portfolio è l'esempio perfetto di quanto questo settore ora sia forte. Io non ho mai programmato ma con un corso base incluso nel mio percorso Web 3 Tech Manager, l'uso di ChatGPT e Replit, sono stato in grado di creare questo progetto in due settimane. Questo è solo il primo di tanti e sarà sempre più facile e veloce. Per il resto seguo questo settore da un anno e rimango costantemente aggiornato su come si evolve, conosco moltissimi altri progetti come Replit (Lovable, Bolt, Cursor, Visual Studio Code) e di molti altri settori.",
        "In grande attesa della AGI, sempre se saremo in grado di arrivarci (c'è un grosso problema di coscienza e di allineamento - caso di blackmail in Anthropic maggio 2025)"
      ],
      x: 540, y: 120, a: 300, b: 762,
      shape: 'pill',
    },
  ];
  const hobbyZones: HobbyZone[] = [
    {
      id: 'cultura',
      title: 'Cultura Orientale',
      lead: 'Giappone • Cina • Corea del Sud',
      body: ['Grande appassionato della loro cultura, usi e tradizioni. Conoscenza minima della scrittura cinese in cui sto migliorando. Studio continuo della filosofia orientale e delle pratiche meditative.'],
      x: 20, y: 180, a: 250, b: 202, shape: 'pill',
    },
    {
      id: 'fisica',
      title: 'Fisica Quantistica',
      lead: 'Ricerca e approfondimento',
      body: ['Esplorazione dei principi della meccanica quantistica e computazione quantistica. Studio degli algoritmi quantistici e delle implicazioni per l\'IA.'],
      x: 1030, y: 80, a: 160, b: 350, shape: 'rounded',
    },
    {
      id: 'geopolitica',
      title: 'Geopolitica & Storia',
      lead: 'Analisi contemporanea',
      body: ['Studio delle dinamiche geopolitiche globali e analisi storica per comprendere i trend economici e sociali. Relazioni internazionali e meccanismi delle decisioni politiche.'],
      x: 1200, y: 440, a: 170, b: 184, shape: 'hexagon',
    },
  ];

  const handleCardExpand = (zoneId: string | null, zones: HobbyZone[]) => {
    if (!zoneId) {
      setExpandedCard(null);
      return;
    }
    const zone = zones.find(z => z.id === zoneId);
    if (zone) {
      setExpandedCard({ zoneId, zone });
    }
  };

  // Preload immagini hero
  useEffect(() => {
    const homeImg = new Image();
    const blockchainImg = new Image();
    const ferrariImg = new Image();
    const investimentiImg = new Image();
    const iaImg = new Image();
    const hobbyImg = new Image();
    let loadedCount = 0;

    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount === 6) setIsLoading(false);
    };

    [homeImg, blockchainImg, ferrariImg, investimentiImg, iaImg, hobbyImg].forEach((img) => {
      img.onload = checkAllLoaded;
      img.onerror = () => {
        setImageError(true);
        checkAllLoaded();
      };
    });

    homeImg.src = imagine_home;
    blockchainImg.src = imagine_blockchain;
    ferrariImg.src = imagine_ferrari;
    investimentiImg.src = imagine_investimenti;
    iaImg.src = imagine_ia;
    hobbyImg.src = imagine_hobby;
  }, []);

  const getCurrentBackgroundImage = () => {
    if (currentBackground === 'blockchain') return imagine_blockchain;
    if (currentBackground === 'ferrari') return imagine_ferrari;
    if (currentBackground === 'investimenti') return imagine_investimenti;
    if (currentBackground === 'ia') return imagine_ia;
    if (currentBackground === 'hobby') return imagine_hobby;
    return imagine_home;
  };

  const getCurrentBackgroundImageSrc = () => {
    if (imageError) {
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
            <div>{t.loadingPortfolio}</div> {/* Ora tradotto! */}
          </div>
        </div>
      )}

      {/* Hero Background */}
      <HeroBackground src={getCurrentBackgroundImageSrc()} withBlurFill />

      {/* ... tutto il resto del tuo codice originale ... */}

      {/* Header Controls con il pulsante lingua funzionante */}
      <div className="fixed top-lg right-lg flex gap-sm z-[100]">
        <LanguageToggle 
          currentLanguage={currentLanguage}
          toggleLanguage={toggleLanguage}
        />
        <HelpButton onShowWelcome={showWelcome} />
      </div>

      {/* Hotspots della HOME */}
      {currentBackground === 'home' && (
        <>
          <SVGHotspots
            src={getCurrentBackgroundImageSrc()}
            viewBox="0 0 1536 1024"
            className="z-40"
            zones={[
              { id: 'ferrari', label: 'Apri sezione Ferrari', x: 800, y: 770, w: 400, h: 210, onClick: () => changeBackground('ferrari') },
              { id: 'investments', label: 'Apri sezione Investimenti', x: 470, y: 60, w: 320, h: 260, onClick: () => changeBackground('investimenti') },
              { id: 'ai', label: 'Apri sezione AI', x: 950, y: 500, w: 130, h: 250, onClick: () => changeBackground('ia') },
              { id: 'blockchain', label: 'Apri sezione Blockchain', x: 510, y: 750, w: 270, h: 170, onClick: () => changeBackground('blockchain') },
              {
                id: 'hobby',
                label: 'Apri sezione Hobby',
                x: 1130,
                y: 370,
                w: 180,
                h: 180,
                onClick: () => {
                  changeBackground('hobby');
                  navigateToSection('hobby');
                },
              },
            ]}
          />
          <HobbyHotspots
            viewBox="0 0 1536 1024"  
            className="z-30"
            passthrough={false}
            expanded={expandedCard?.zoneId}
            onExpand={(zoneId) => handleCardExpand(zoneId, tutorialZones)}
            zones={tutorialZones}
          />
        </>
      )}

      {/* Hotspots nelle altre scene */}
      {currentBackground === 'blockchain' && (
        <>
          <SVGHotspots
            src={getCurrentBackgroundImageSrc()}
            viewBox="0 0 1536 1024"
            zones={[
              { id: 'ferrari', label: 'Vai alla scena Ferrari', x: 250, y: 680, w: 220, h: 160, onClick: () => changeBackground('ferrari') },
              { id: 'investments', label: 'Vai alla scena Investimenti', x: 1150, y: 170, w: 150, h: 330, onClick: () => changeBackground('investimenti') },
              { id: 'ai', label: 'Vai alla scena AI', x: 1050, y: 610, w: 100, h: 170, onClick: () => changeBackground('ia') },
              { id: 'hobby', label: 'Apri sezione Hobby', x: 1160, y: 600, w: 120, h: 170, onClick: () => { changeBackground('hobby'); navigateToSection('hobby'); }},
            ]}
          />
          <HobbyHotspots
            viewBox="0 0 1536 1024"  
            className="z-20"
            passthrough={false}
            expanded={expandedCard?.zoneId}          
            onExpand={(zoneId) => handleCardExpand(zoneId, blockchainZones)}
            zones={blockchainZones}
          />
        </>
      )}

      {currentBackground === 'ferrari' && (
        <>
          <SVGHotspots
            src={getCurrentBackgroundImageSrc()}
            viewBox="0 0 1536 1024"
            zones={[
              { id: 'investments', label: 'Vai alla scena Investimenti', x: 300, y: 230, w: 170, h: 120, onClick: () => changeBackground('investimenti') },
              { id: 'ai', label: 'Vai alla scena AI', x: 1230, y: 250, w: 230, h: 760, onClick: () => changeBackground('ia') },
              { id: 'blockchain', label: 'Vai alla scena Blockchain', x: 1030, y: 520, w: 190, h: 150, onClick: () => changeBackground('blockchain') },
              { id: 'hobby', label: 'Apri sezione Hobby', x: 950, y: 820, w: 250, h: 180, onClick: () => { changeBackground('hobby'); navigateToSection('hobby'); }},
            ]}
          />
          <HobbyHotspots
            viewBox="0 0 1536 1024" 
            className="z-20"
            passthrough={false}
            expanded={expandedCard?.zoneId}          
            onExpand={(zoneId) => handleCardExpand(zoneId, ferrariZones)}
            zones={ferrariZones}
          />
        </>
      )}

      {currentBackground === 'investimenti' && (
        <>
          <SVGHotspots
            src={getCurrentBackgroundImageSrc()}
            viewBox="0 0 1536 1024"
            zones={[
              { id: 'hobby', label: 'Apri sezione Hobby', x: 1030, y: 860, w: 200, h: 170, onClick: () => { changeBackground('hobby'); navigateToSection('hobby'); }},
              { id: 'ai', label: 'Vai alla scena AI', x: 850, y: 430, w: 250, h: 380, onClick: () => changeBackground('ia') },
              { id: 'blockchain', label: 'Vai alla scena Blockchain', x: 250, y: 500, w: 300, h: 230, onClick: () => changeBackground('blockchain') },
              { id: 'ferrari', label: 'Vai alla scena Ferrari', x: 1230, y: 780, w: 300, h: 150, onClick: () => changeBackground('ferrari') },
            ]}
          />
          <HobbyHotspots
            viewBox="0 0 1536 1024"  
            className="z-20"
            passthrough={false}
            onExpand={(zoneId) => handleCardExpand(zoneId, investimentiZones)}
            zones={investimentiZones}
          />
        </>
      )}

      {currentBackground === 'ia' && (
        <>
          <SVGHotspots
            src={getCurrentBackgroundImageSrc()}
            viewBox="0 0 1536 1024"
            zones={[
              { id: 'ferrari', label: 'Vai alla scena Ferrari', x: 140, y: 280, w: 250, h: 150, onClick: () => changeBackground('ferrari') },
              { id: 'blockchain', label: 'Vai alla scena Blockchain', x: 1280, y: 480, w: 250, h: 180, onClick: () => changeBackground('blockchain') },
              { id: 'investments', label: 'Vai alla scena Investimenti', x: 1170, y: 150, w: 350, h: 250, onClick: () => changeBackground('investimenti') },
              { id: 'hobby', label: 'Apri sezione Hobby', x: 200, y: 790, w: 200, h: 120, onClick: () => { changeBackground('hobby'); navigateToSection('hobby'); }},
            ]}
          />
          <HobbyHotspots
            viewBox="0 0 1536 1024"  
            className="z-20"
            passthrough={false}
            onExpand={(zoneId) => handleCardExpand(zoneId, iaZones)}
            zones={iaZones}
          />
        </>
      )}

      {/* Card espansa FUORI dall'SVG - nel DOM principale */}
      {expandedCard && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center pointer-events-none">
          <div 
            className="glass rounded-2xl p-lg shadow-2xl backdrop-blur-xl text-white pointer-events-auto max-w-2xl mx-4"
            style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="text-accent-red font-semibold text-sm mb-1">
                  {expandedCard.zone.title}
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {expandedCard.zone.lead}
                </h3>
                <BodyContent body={expandedCard.zone.body} />
              </div>
              <button 
                className="glass rounded-full px-3 py-1 shrink-0 hover:bg-opacity-30" 
                onClick={() => setExpandedCard(null)} 
                aria-label="Chiudi"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay per scurire le scene NON hobby */}
      {currentSection !== 'hobby' && <div className="hero-overlay" aria-hidden="true" />}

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
      </div>
      <div className="fixed top-lg right-lg flex gap-sm z-[100]">
        <HelpButton onShowWelcome={showWelcome} />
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
        />

        {/* Ferrari Work Section */}
        <SectionContainer id="ferrari-work" title={t.ferrariTitle} subtitle={t.ferrariSubtitle} isActive={currentSection === 'ferrari-work'}>
          <div className="space-y-lg">
            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">2022 - Presente</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Heat Treatment Specialist</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Ottimizzazione processi di trattamento termico per componenti ad alte prestazioni. Implementazione di soluzioni innovative per migliorare le proprietà meccaniche dei materiali utilizzati nei motori Ferrari.
              </p>
            </div>

            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">2021 - 2022</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Materials Research</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Ricerca e sviluppo di nuove leghe metalliche per applicazioni automotive di lusso. Collaborazione con team internazionali per testing e validazione materiali.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md mt-xl">
              {['Trattamenti Termici', 'Metallurgia', 'Controllo Qualità', 'Innovazione', 'Testing', 'R&D'].map((skill) => (
                <div key={skill} className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>

        {/* Hobby Section */}
        <SectionContainer id="hobby" isActive={currentSection === 'hobby'} hideHeader frameless>
          {currentSection === 'hobby' && (
            <HobbyHotspots
              src={getCurrentBackgroundImageSrc()}
              viewBox="0 0 1536 1024"
              expanded={expandedCard?.zoneId}
              onExpand={(zoneId) => handleCardExpand(zoneId, hobbyZones)}
              zones={hobbyZones}
            />
          )}
        </SectionContainer> 

        {/* Investments Section */}
        <SectionContainer id="investments" title={t.investmentsTitle} subtitle={t.investmentsSubtitle} isActive={currentSection === 'investments'}>
          <div className="space-y-lg">
            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Strategia di Investimento</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Portfolio Diversificato</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Approccio sistematico agli investimenti con focus su ETF globali, tecnologie emergenti e mercati in crescita. Analisi tecnica e fondamentale per decisioni d'investimento informate.
              </p>
            </div>

            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Settori di Interesse</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Technology & AI</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Investimenti mirati in aziende innovative nel settore AI, blockchain, e tecnologie emergenti. Particolare attenzione a startup con potenziale di crescita esponenziale.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md mt-xl">
              {['ETF Globali', 'Tech Stocks', 'Crypto', 'Green Energy', 'Healthcare', 'Real Estate'].map((sector) => (
                <div key={sector} className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25">
                  {sector}
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>

        {/* Blockchain Section */}
        {/* Blockchain Section */}
        <SectionContainer id="blockchain" title={t.blockchainTitle} subtitle={t.blockchainSubtitle} isActive={currentSection === 'blockchain'}>
          <div className="space-y-lg">
            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Master in Blockchain</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">Certificazione in corso</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Attualmente sto completando un master specializzato in tecnologie blockchain, smart contracts e applicazioni decentralizzate. Focus su Ethereum, Solidity e architetture DeFi.
              </p>
            </div>

            <div className="glass rounded-lg p-lg">
              <div className="text-accent-red font-semibold text-sm mb-sm">Progetti Blockchain</div>
              <h3 className="text-lg font-semibold mb-sm text-neutral-wheat dark:text-white">DApps & Smart Contracts</h3>
              <p className="text-neutral-wheat dark:text-white opacity-90">
                Sviluppo di applicazioni decentralizzate e smart contracts per diversi casi d'uso: NFT marketplace, sistemi di votazione digitale, e protocolli DeFi per gestione automatica di fondi.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md mt-xl">
              {['Ethereum', 'Solidity', 'Web3.js', 'DeFi', 'NFTs', 'Smart Contracts'].map((tech) => (
                <div key={tech} className="glass rounded-lg p-md text-center font-medium text-neutral-wheat dark:text-white transition-all duration-150 hover:translate-y-[-4px] hover:bg-opacity-25">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>
        </div>

        {/* Welcome Popup - Solo primo accesso */}
        <WelcomePopup t={t} />
        </>
        );
        }
