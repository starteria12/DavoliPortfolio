import { usePortfolioState, type Section } from '@/hooks/use-portfolio-state';

interface SVGHotspotsProps {
  backgroundImage: string;
  imageWidth: number;
  imageHeight: number;
}

export function SVGHotspots({ backgroundImage, imageWidth, imageHeight }: SVGHotspotsProps) {
  const { changeBackground, navigateToSection } = usePortfolioState();

  const handleNavigation = (e: React.MouseEvent | React.KeyboardEvent, target: string) => {
    e.preventDefault();
    
    // Se il target inizia con #, è una sezione
    if (target.startsWith('#')) {
      const sectionName = target.substring(1) as Section;
      navigateToSection(sectionName);
    } else {
      // Altrimenti è un background
      changeBackground(target as any);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full">
      <svg 
        viewBox={`0 0 ${imageWidth} ${imageHeight}`} 
        width="100%" 
        height="100%"
        className="absolute inset-0"
        role="img"
        aria-label="Soggiorno con oggetti interattivi"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Immagine di sfondo */}
        <image 
          href={backgroundImage}
          x="0" 
          y="0" 
          width={imageWidth} 
          height={imageHeight}
          preserveAspectRatio="xMidYMid meet" 
        />

        {/* Ferrari Hotspot - Macchinina rossa */}
        <a 
          href="#ferrari" 
          role="button" 
          tabIndex={0} 
          aria-label="Apri sezione Ferrari"
          onClick={(e) => handleNavigation(e, 'ferrari')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigation(e, 'ferrari');
            }
          }}
        >
          <rect 
            x="950" 
            y="720" 
            width="380" 
            height="210"
            fill="transparent" 
            stroke="transparent"
            className="hotspot-area"
          />
          <text 
            x="1140" 
            y="825" 
            textAnchor="middle" 
            className="fill-white text-2xl font-bold pointer-events-none"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
          >
            🏎️ Ferrari
          </text>
          <title>Ferrari</title>
        </a>

        {/* Investments Hotspot - Quadro a parete */}
        <a 
          href="#investimenti" 
          role="button" 
          tabIndex={0} 
          aria-label="Apri sezione Investimenti"
          onClick={(e) => handleNavigation(e, 'investimenti')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigation(e, 'investimenti');
            }
          }}
        >
          <rect 
            x="520" 
            y="120" 
            width="420" 
            height="260"
            fill="transparent" 
            stroke="transparent"
            className="hotspot-area"
          />
          <text 
            x="730" 
            y="250" 
            textAnchor="middle" 
            className="fill-white text-2xl font-bold pointer-events-none"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
          >
            📈 Investimenti
          </text>
          <title>Investimenti</title>
        </a>

        {/* AI Hotspot - Robot */}
        <a 
          href="#ai-projects" 
          role="button" 
          tabIndex={0} 
          aria-label="Apri sezione AI"
          onClick={(e) => handleNavigation(e, '#ai-projects')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigation(e, '#ai-projects');
            }
          }}
        >
          <rect 
            x="1020" 
            y="560" 
            width="180" 
            height="290"
            fill="transparent" 
            stroke="transparent"
            className="hotspot-area"
          />
          <text 
            x="1110" 
            y="705" 
            textAnchor="middle" 
            className="fill-white text-2xl font-bold pointer-events-none"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
          >
            🤖 AI
          </text>
          <title>Progetti AI</title>
        </a>

        {/* Blockchain Hotspot - Scultura sul tavolo */}
        <a 
          href="#blockchain" 
          role="button" 
          tabIndex={0} 
          aria-label="Apri sezione Blockchain"
          onClick={(e) => handleNavigation(e, 'blockchain')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigation(e, 'blockchain');
            }
          }}
        >
          <rect 
            x="680" 
            y="650" 
            width="300" 
            height="170"
            fill="transparent" 
            stroke="transparent"
            className="hotspot-area"
          />
          <text 
            x="830" 
            y="735" 
            textAnchor="middle" 
            className="fill-white text-2xl font-bold pointer-events-none"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
          >
            ⛓️ Blockchain
          </text>
          <title>Blockchain</title>
        </a>

        {/* Hobbies Hotspot - Libri */}
        <a 
          href="#hobbies" 
          role="button" 
          tabIndex={0} 
          aria-label="Apri sezione Hobby"
          onClick={(e) => handleNavigation(e, '#hobbies')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigation(e, '#hobbies');
            }
          }}
        >
          <rect 
            x="200" 
            y="400" 
            width="250" 
            height="200"
            fill="transparent" 
            stroke="transparent"
            className="hotspot-area"
          />
          <text 
            x="325" 
            y="500" 
            textAnchor="middle" 
            className="fill-white text-2xl font-bold pointer-events-none"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
          >
            📚 Hobby
          </text>
          <title>Hobby e Interessi</title>
        </a>

        {/* Contact Hotspot */}
        <a 
          href="#contact" 
          role="button" 
          tabIndex={0} 
          aria-label="Apri sezione Contatti"
          onClick={(e) => handleNavigation(e, '#contact')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigation(e, '#contact');
            }
          }}
        >
          <rect 
            x="100" 
            y="800" 
            width="200" 
            height="150"
            fill="transparent" 
            stroke="transparent"
            className="hotspot-area"
          />
          <text 
            x="200" 
            y="875" 
            textAnchor="middle" 
            className="fill-white text-2xl font-bold pointer-events-none"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
          >
            📧 Contatti
          </text>
          <title>Contatti</title>
        </a>
      </svg>
    </div>
  );
}