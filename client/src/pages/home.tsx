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
import imagine_home from '@assets/home page_1756142821440.png';
import imagine_blockchain from '@assets/nyg_1756143470922.png';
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
      <HeroBackground src={getCurrentBackgroundImageSrc()} withBlurFill />
      <div className="hero-overlay" aria-hidden="true" />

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

          {/* Interactive Hotspots */}
          <div className="absolute inset-0" role="navigation" aria-label="Interactive hotspots">
            <div className="relative w-full h-full">
              {/* Robot Hotspot - AI Projects */}
              {currentBackground === 'home' && (
                <Hotspot
                  icon="🤖 5"
                  tooltip={t.robotTooltip}
                  className="hotspot glass hotspot-robot ml-[238px] mr-[238px] pl-[55px] pr-[55px] pt-[112px] pb-[112px] mt-[54px] mb-[54px]"
                  data-testid="hotspot-ai-projects"
                  onClick={() => changeBackground('ia')}
                />
              )}

              {/* Ferrari Hotspot - Ferrari Work */}
              {currentBackground === 'home' && (
                <Hotspot
                  icon="🏎️ 6"
                  tooltip={t.ferrariTooltip}
                  className="hotspot glass hotspot-ferrari ml-[216px] mr-[216px] mt-[114px] mb-[114px] pl-[119px] pr-[119px] pt-[76px] pb-[76px]"
                  data-testid="hotspot-ferrari-work"
                  onClick={() => changeBackground('ferrari')}
                />
              )}

              {/* Investments Hotspot - S&P 500 Chart */}
              {currentBackground === 'home' && (
                <Hotspot
                  icon="📈 7"
                  tooltip={t.investmentsTooltip}
                  className="hotspot glass hotspot-investments pl-[170px] pr-[170px] pt-[126px] pb-[126px] mt-[-59px] mb-[-59px] ml-[-144px] mr-[-144px]"
                  data-testid="hotspot-investments"
                  onClick={() => changeBackground('investimenti')}
                />
              )}

              {/* Blockchain Hotspot - Wooden Blocks */}
              {currentBackground === 'home' && (
                <Hotspot
                  icon="⛓️ 8"
                  tooltip={t.blockchainTooltip}
                  className="hotspot glass hotspot-blockchain text-[18px] pl-[107px] pr-[107px] mt-[-127px] mb-[-127px] pt-[69px] pb-[69px] ml-[-81px] mr-[-81px]"
                  data-testid="hotspot-blockchain"
                  onClick={() => changeBackground('blockchain')}
                />
              )}

              {/* Books Hotspot - Hobbies */}
              {currentBackground === 'home' && (
                <Hotspot
                  icon="📚 9"
                  tooltip={t.chessTooltip}
                  className="hotspot glass hotspot-books ml-[141px] mr-[141px] mt-[41px] mb-[41px] pt-[82px] pb-[82px] pl-[78px] pr-[78px] text-[#1d1e17] bg-[#42473a]"
                  data-testid="hotspot-hobbies"
                  onClick={() => changeBackground('hobby')}
                />
              )}

              {/* Contact Hotspot */}
              {currentBackground === 'home' && (
                <Hotspot
                  section="contact"
                  icon={<span className="text-sm font-medium">{t.contactText} 10</span>}
                  tooltip={t.contactTooltip}
                  className="hotspot-contact"
                  data-testid="hotspot-contact"
                />
              )}

              {/* Blockchain Scene Hotspots */}
              {currentBackground === 'blockchain' && (
                <>
                  {/* Crypto Billboards Dropdown - Button 9 */}
                  <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="glass glass-hover text-neutral-wheat dark:text-white border-0 h-auto px-md py-sm text-lg font-semibold backdrop-blur-md bg-white/10 hover:bg-white/20"
                          data-testid="crypto-billboards-dropdown"
                        >
                          📊 9
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="glass bg-white/10 backdrop-blur-md border-white/20">
                        <DropdownMenuItem className="text-neutral-wheat dark:text-white hover:bg-white/20 cursor-pointer">
                          Bitcoin Billboard
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-wheat dark:text-white hover:bg-white/20 cursor-pointer">
                          Ethereum Billboard
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-wheat dark:text-white hover:bg-white/20 cursor-pointer">
                          Cardano Billboard
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-wheat dark:text-white hover:bg-white/20 cursor-pointer">
                          Solana Billboard
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-wheat dark:text-white hover:bg-white/20 cursor-pointer">
                          Polkadot Billboard
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Ferrari Button - 5 */}
                  <Hotspot
                    icon="🏎️ 5"
                    tooltip={t.ferrariTooltip}
                    className="absolute bottom-1/3 left-1/3 transform -translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-ferrari-blockchain"
                    onClick={() => changeBackground('ferrari')}
                  />

                  {/* Investments Button - 6 */}
                  <Hotspot
                    icon="📈 6"
                    tooltip={t.investmentsTooltip}
                    className="absolute top-1/2 right-[20%] transform translate-x-1/2 -translate-y-1/4"
                    data-testid="hotspot-investments-blockchain"
                    onClick={() => changeBackground('investimenti')}
                  />

                  {/* AI Button - 7 */}
                  <Hotspot
                    icon="🤖 7"
                    tooltip={t.robotTooltip}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-ai-blockchain"
                    onClick={() => changeBackground('ia')}
                  />

                  {/* Hobby Button - 8 */}
                  <Hotspot
                    icon="♟️ 8"
                    tooltip={t.chessTooltip}
                    className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-hobby-blockchain"
                    onClick={() => changeBackground('hobby')}
                  />
                </>
              )}

              {/* Ferrari Scene Hotspots */} 
              {currentBackground === 'ferrari' && (
                <>
                  {/* Investments Button - 5 (moved to left position) */}
                  <Hotspot
                    icon="📈 5"
                    tooltip={t.investmentsTooltip}
                    className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/4"
                    data-testid="hotspot-investments-ferrari"
                    onClick={() => changeBackground('investimenti')}
                  />

                  {/* Robot Button - 7 (moved to right position) */}
                  <Hotspot
                    icon="🤖 7"
                    tooltip={t.robotTooltip}
                    className="absolute top-1/3 right-[15%] transform translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-ai-ferrari"
                    onClick={() => changeBackground('ia')}
                  />

                  {/* Blockchain Button - 8 */}
                  <Hotspot
                    icon="⛓️ 8"
                    tooltip={t.blockchainTooltip}
                    className="absolute bottom-1/4 right-[25%] transform translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-blockchain-ferrari"
                    onClick={() => changeBackground('blockchain')}
                  />

                  {/* Hobby Button - 9 */}
                  <Hotspot
                    icon="♟️ 9"
                    tooltip={t.chessTooltip}
                    className="absolute bottom-[5%] right-1/3 transform translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-hobby-ferrari"
                    onClick={() => changeBackground('hobby')}
                  />
                </>
              )}

              {/* Investimenti Scene Hotspots */} 
              {currentBackground === 'investimenti' && (
                <>
                  {/* Hobby Button - 6 */}
                  <Hotspot
                    icon="♟️ 6"
                    tooltip={t.chessTooltip}
                    className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-hobby-investimenti"
                    onClick={() => changeBackground('hobby')}
                  />

                  {/* Robot Button - 7 */}
                  <Hotspot
                    icon="🤖 7"
                    tooltip={t.robotTooltip}
                    className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-ai-investimenti"
                    onClick={() => changeBackground('ia')}
                  />

                  {/* Blockchain Button - 8 */}
                  <Hotspot
                    icon="⛓️ 8"
                    tooltip={t.blockchainTooltip}
                    className="absolute bottom-1/3 left-1/3 transform -translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-blockchain-investimenti"
                    onClick={() => changeBackground('blockchain')}
                  />

                  {/* Ferrari Button - 5 */}
                  <Hotspot
                    icon="🏎️ 5"
                    tooltip={t.ferrariTooltip}
                    className="absolute bottom-1/4 right-1/3 transform translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-ferrari-investimenti"
                    onClick={() => changeBackground('ferrari')}
                  />
                </>
              )}

              {/* IA Scene Hotspots */} 
              {currentBackground === 'ia' && (
                <>
                  {/* Home Button - 6 */}
                  <Hotspot
                    icon="🏠 6"
                    tooltip="Torna alla homepage"
                    className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-home-ia"
                    onClick={() => changeBackground('home')}
                  />

                  {/* Ferrari Button - 5 */}
                  <Hotspot
                    icon="🏎️ 5"
                    tooltip={t.ferrariTooltip}
                    className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-ferrari-ia"
                    onClick={() => changeBackground('ferrari')}
                  />

                  {/* Blockchain Button - 8 */}
                  <Hotspot
                    icon="⛓️ 8"
                    tooltip={t.blockchainTooltip}
                    className="absolute bottom-1/3 left-1/3 transform -translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-blockchain-ia"
                    onClick={() => changeBackground('blockchain')}
                  />

                  {/* Investimenti Button - 7 */}
                  <Hotspot
                    icon="📈 7"
                    tooltip={t.investmentsTooltip}
                    className="absolute bottom-1/4 right-1/3 transform translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-investimenti-ia"
                    onClick={() => changeBackground('investimenti')}
                  />

                  {/* AI Projects Section Button - 9 */}
                  <Hotspot
                    section="ai-projects"
                    icon="🤖 9"
                    tooltip="Vai alla sezione Progetti AI"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-ai-section-ia"
                  />
                </>
              )}

              {/* Hobby Scene Hotspots */}
              {currentBackground === 'hobby' && (
                <>
                  {/* Home Button - 6 */}
                  <Hotspot
                    icon="🏠 6"
                    tooltip="Torna alla homepage"
                    className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-home-hobby"
                    onClick={() => changeBackground('home')}
                  />

                  {/* Ferrari Button - 5 */}
                  <Hotspot
                    icon="🏎️ 5"
                    tooltip={t.ferrariTooltip}
                    className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-ferrari-hobby"
                    onClick={() => changeBackground('ferrari')}
                  />

                  {/* Blockchain Button - 8 */}
                  <Hotspot
                    icon="⛓️ 8"
                    tooltip={t.blockchainTooltip}
                    className="absolute bottom-1/3 left-1/3 transform -translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-blockchain-hobby"
                    onClick={() => changeBackground('blockchain')}
                  />

                  {/* Investimenti Button - 7 */}
                  <Hotspot
                    icon="📈 7"
                    tooltip={t.investmentsTooltip}
                    className="absolute bottom-1/4 right-1/3 transform translate-x-1/2 translate-y-1/2"
                    data-testid="hotspot-investimenti-hobby"
                    onClick={() => changeBackground('investimenti')}
                  />

                  {/* Hobbies Section Button - 9 */}
                  <Hotspot
                    section="hobbies"
                    icon="♟️ 9"
                    tooltip="Vai alla sezione Hobby"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    data-testid="hotspot-hobby-section-hobby"
                  />
                </>
              )}
            </div>
          </div>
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
          <div className="space-y-2xl">
            {/* Chinese Studies Progress */}
            <div>
              <h3 className="text-xl font-semibold mb-lg text-accent-red">{t.chineseProgressTitle}</h3>
              <div className="flex flex-wrap gap-md">
                <div className="glass rounded-lg px-lg py-md text-center font-semibold bg-green-500/20 border-green-500/30 text-green-400">
                  HSK A1 ✓
                </div>
                <div className="glass rounded-lg px-lg py-md text-center font-semibold bg-accent-red/20 border-accent-red/30 text-accent-red">
                  HSK A2 📚
                </div>
                <div className="glass rounded-lg px-lg py-md text-center font-semibold text-neutral-wheat dark:text-white">
                  HSK B1 🎯
                </div>
              </div>
            </div>

            {/* Other Interests */}
            <div>
              <h3 className="text-xl font-semibold mb-lg text-accent-red">{t.otherInterestsTitle}</h3>
              <div className="space-y-md">
                <div className="glass rounded-lg p-lg">
                  <div className="text-accent-red font-semibold text-sm mb-sm">Fisica Quantistica</div>
                  <h4 className="font-semibold mb-sm text-neutral-wheat dark:text-white">Meccanica Quantistica e Computazione</h4>
                  <p className="text-neutral-wheat dark:text-white opacity-90">
                    Studio approfondito dei principi quantistici e delle loro applicazioni nella 
                    computazione moderna. Particolare interesse per algoritmi quantistici e crittografia.
                  </p>
                </div>

                <div className="glass rounded-lg p-lg">
                  <div className="text-accent-red font-semibold text-sm mb-sm">Geopolitica</div>
                  <h4 className="font-semibold mb-sm text-neutral-wheat dark:text-white">Analisi Geopolitica Contemporanea</h4>
                  <p className="text-neutral-wheat dark:text-white opacity-90">
                    Analisi delle dinamiche globali, relazioni internazionali e impatti economici 
                    delle decisioni politiche sui mercati tecnologici.
                  </p>
                </div>

                <div className="glass rounded-lg p-lg">
                  <div className="text-accent-red font-semibold text-sm mb-sm">Storia</div>
                  <h4 className="font-semibold mb-sm text-neutral-wheat dark:text-white">Storia delle Innovazioni Tecnologiche</h4>
                  <p className="text-neutral-wheat dark:text-white opacity-90">
                    Studio dell'evoluzione tecnologica dall'antichità ai giorni nostri, con focus 
                    su come le innovazioni abbiano plasmato la società.
                  </p>
                </div>
              </div>
            </div>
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
