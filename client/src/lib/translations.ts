export type Language = 'it' | 'en';

export interface Translation {
  // Welcome popup
  welcomeTitle: string;
  welcomeHeadline: string;
  welcomeBody: string;

  // Ferrari popup
  ferrariPopupTitle: string;
  ferrariPopupHeadline: string;
  ferrariPopupBody: string;
  
  // Navigation
  homeButton: string;
  contactButton: string;
  helpButton: string;
  languageText: string;

  // Section titles and subtitles
  ferrariTitle: string;
  ferrariSubtitle: string;
  investmentsTitle: string;
  investmentsSubtitle: string;
  blockchainTitle: string;
  blockchainSubtitle: string;
  contactTitle: string;
  contactSubtitle: string;

  // Blockchain zone
  blockchainInfoTitle: string;
  blockchainInfoLead: string;
  blockchainInfoBody: string[];

  // Ferrari zone
  ferrariInfoTitle: string;
  ferrariInfoLead: string;
  ferrariInfoBody: string[];

  // Investimenti zone
  investimentiInfoTitle: string;
  investimentiInfoLead: string;
  investimentiInfoBody: string[];

  // IA zone
  iaInfoTitle: string;
  iaInfoLead: string;
  iaInfoBody: string[];

  // Hobby zones
  culturaTitle: string;
  culturaLead: string;
  culturaBody: string[];
  fisicaTitle: string;
  fisicaLead: string;
  fisicaBody: string[];
  geopoliticaTitle: string;
  geopoliticaLead: string;
  geopoliticaBody: string[];

  // Loading
  loadingPortfolio: string;

  // Actions
  close: string;

  // Content sections
  heatTreatmentSpecialist: string;
  materialsResearch: string;
  investmentStrategy: string;
  portfolioDiversified: string;
  technologyAndAI: string;
  blockchainMaster: string;
  blockchainProjects: string;

  // Skills and sectors
  thermalTreatments: string;
  metallurgy: string;
  qualityControl: string;
  innovation: string;
  testing: string;
  research: string;
  globalETFs: string;
  techStocks: string;
  crypto: string;
  greenEnergy: string;
  healthcare: string;
  realEstate: string;
  ethereum: string;
  solidity: string;
  web3: string;
  defi: string;
  nfts: string;
  smartContracts: string;
}

export const translations: Record<Language, Translation> = {
  it: {
    // Welcome popup
    welcomeTitle: 'Benvenuto!',
    welcomeHeadline: 'Grazie per aver visitato il mio portfolio',
    welcomeBody: 'Qui trovi una panoramica dei miei progetti, investimenti e interessi. Usa i riquadri interattivi per esplorare. Per capire inizia col fare un doppio click sulla lampada.',

    // Ferrari popup
      ferrariPopupTitle: '🏎️ Ferrari',
      ferrariPopupHeadline: 'Benvenuto nella sezione Ferrari',
      ferrariPopupBody: 'Per nagivare nelle varie sezioni devi interagire con questi oggetti: modellino ferrari,un robot,una raffigurazione della blockchain,un grafico di borsa e dei libri. Saranno circa sempre gli stessi in ogni immagine e poi devi trovare i punti di informazione,che saranno nel punto piu iconico di ogni scena. Per esempio,scena ferrari,doppio click sulla ferrari. Se hai dubbi clicca sui pulsanti in lato ',
    

    // Tutorial zone
    tutorialTitle: 'Tutorial',
    tutorialLead: 'Come funziona?',
    tutorialBody: "Per navigare dentro questo sito web devi interagire con i giusti oggetti, esattamente come hai appena fatto con questa lampada. Come hai appena notato,per trovare le informazioni devi fare doppio click nel punto giusto mentre per cambiare pagina basta un semplice click sull'oggetto giusto,per ora prova a cliccare sulla  ferarri",

    // Blockchain zone
    blockchainInfoTitle: 'Blockchain & Crypto',
    blockchainInfoLead: 'Sommario',
    blockchainInfoBody: [
      "Credo che la blockchain sarà il futuro della tecnologia soprattutto per l'immagazzinamento dei dati e la loro sicurezza : esempi",
      'Certificato MasterZ corso base: https://www.xnft.one/x/616025021',
      "Certificato MasteraZ corso Web 3 Tech Manager: https://www.xnft.one/x/629167388 ",
      
      'Account X: https://x.com/darkwol61228989',
      'Accout Linkedin: https://www.linkedin.com/public-profile/settings ',
      "GitHub: https://github.com/starteria12"
    ],

    // Ferrari zone
    ferrariInfoTitle: 'Ferrari',
    ferrariInfoLead: 'Sommario',
    ferrariInfoBody: ["Attualmente ricopro la posizione di operaio specializzato in trattamenti termici all'interno dell'azienda Ferrari s.p.a a Maranello. Ricopro questa posizione a partire dal 4/9/2023. Qui ho avuto modo di interfacciarmi con una grande moltitudine di persone e situazioni. Ho migliorato ulteriormente il mio management poiché, facendo anche il turno notturno, sono da solo per tutta la notte. Insieme a me ho un team di un paio di persone che, quando necessario, bisogna organizzarsi per portare a termine il compito e queste responsabilità, quando sono di turno, ricadono spesso su di me."],

    // Investimenti zone
    investimentiInfoTitle: 'Finanza & Investimenti',
    investimentiInfoLead: 'Sommario',
    investimentiInfoBody: [
      "L'investimento è la  base della nostra attuale società che è impossibile da ignorare.Ho molta dimestichezza ed esperienza sia della finanza tradizionale sia di quella decentralizzata. Investo attivamente dal 2020 e mi piacerebbe avere piu possibilità di farmi valere.(Il bilancio è nettamente positivo con qualche perdita calcolata)",
      'Link per visualizzare il sommario del mio portafoglio:  https://drive.google.com/file/d/1DJZAJwWmrFHfJ2NcSH8c3rAde5gwDxBK/view?usp=sharing',
      "Attività crypto principali: BTC=wasabi wallet,ETH=metamask,SOL/DOT/BNB=binance"
    ],

    // IA zone
    iaInfoTitle: 'IA',
    iaInfoLead: 'Sommario',
    iaInfoBody: [
      "Questo web portfolio è l'esempio perfetto di quanto questo settore ora sia forte. Io non ho mai programmato ma con un corso base incluso nel mio percorso Web 3 Tech Manager e l'uso di ChatGPT e Replit, sono stato in grado di creare questo progetto in due settimane. Questo è solo il primo di tanti e sarà sempre più facile e veloce. Per il resto seguo questo settore da un anno e rimango costantemente aggiornato su come si evolve, conosco moltissimi altri progetti come Replit (Lovable, Bolt, Cursor, Visual Studio Code) e di molti altri settori.",
      "In grande attesa della AGI, sempre se saremo in grado di arrivarci (c'è un grosso problema di coscienza e di allineamento - caso di blackmail in Anthropic maggio 2025)"
    ],

    // Hobby zones
    culturaTitle: 'Cultura Orientale',
    culturaLead: 'Giappone • Cina • India',
    culturaBody: ['Grande appassionato della loro cultura, usi e tradizioni. Conoscenza minima della scrittura cinese. Sono affascinato dalle nostre differenze di pensiero e di azione,studiandole sono convinto che si possano travare nuovi ed interessanti punti di vista per migliorare .'],

    fisicaTitle: 'Fisica Quantistica',
    fisicaLead: 'Ricerca e approfondimento',
    fisicaBody: ['Esplorazione dei principi della meccanica quantistica e computazione quantistica. Studio degli algoritmi quantistici e delle implicazioni per l\'IA.'],

    geopoliticaTitle: 'Geopolitica & Storia',
    geopoliticaLead: 'Analisi contemporanea',
    geopoliticaBody: ['Studio delle dinamiche geopolitiche globali e analisi storica per comprendere i trend economici e sociali. Relazioni internazionali e meccanismi delle decisioni politiche.'],


    // Navigation
    homeButton: 'Home',
    contactButton: 'Contatti',
    helpButton: 'Aiuto',
    languageText: 'ITA',

    // Section titles and subtitles
    ferrariTitle: 'Ferrari',
    ferrariSubtitle: 'Esperienza professionale',
    investmentsTitle: 'Investimenti',
    investmentsSubtitle: 'Strategia e portfolio',
    blockchainTitle: 'Blockchain',
    blockchainSubtitle: 'Tecnologie decentralizzate',
    contactTitle: 'Contatti',
    contactSubtitle: 'Parliamo insieme',

    // Loading
    loadingPortfolio: 'Caricamento Portfolio...',

    // Actions
    close: 'Chiudi',

    // Content sections
    heatTreatmentSpecialist: 'Specialista Trattamenti Termici',
    materialsResearch: 'Ricerca sui Materiali',
    investmentStrategy: 'Strategia di Investimento',
    portfolioDiversified: 'Portfolio Diversificato',
    technologyAndAI: 'Tecnologia & IA',
    blockchainMaster: 'Master in Blockchain',
    blockchainProjects: 'Progetti Blockchain',

    // Skills and sectors
    thermalTreatments: 'Trattamenti Termici',
    metallurgy: 'Metallurgia',
    qualityControl: 'Controllo Qualità',
    innovation: 'Innovazione',
    testing: 'Testing',
    research: 'R&D',
    globalETFs: 'ETF Globali',
    techStocks: 'Tech Stocks',
    crypto: 'Crypto',
    greenEnergy: 'Green Energy',
    healthcare: 'Healthcare',
    realEstate: 'Real Estate',
    ethereum: 'Ethereum',
    solidity: 'Solidity',
    web3: 'Web3.js',
    defi: 'DeFi',
    nfts: 'NFTs',
    smartContracts: 'Smart Contracts',
  },

  en: {
    // Welcome popup
    welcomeTitle: 'Welcome!',
    welcomeHeadline: 'Thanks for visiting my portfolio',
    welcomeBody: 'Here you can find an overview of my projects, investments and interests. Use the interactive boxes to explore. To understand, start with a double click on the lamp.',

    // Ferrari popup
        ferrariPopupTitle: '🏎️ Ferrari',
        ferrariPopupHeadline: 'Welcome to the Ferrari section',
        ferrariPopupBody: 'To navigate through the various sections, you must interact with these objects: a Ferrari model, a robot, a representation of the blockchain, a stock market chart, and books. They will be roughly the same in every image, and then you must find the information points, which will be in the most iconic spot in each scene. For example, in the Ferrari scene, double-click on the Ferrari. If you have any doubts, click on the buttons on the side.',



    // Tutorial zone
      tutorialTitle: 'Tutorial',
      tutorialLead: 'How does it work?',
      tutorialBody: "To navigate this website, you need to interact with the right objects, just as you did with this lamp. As you have just noticed, to find information, you need to double-click in the right place, while to change pages, you just need to click on the right object. For now, try clicking on the Ferrari.",

    // Blockchain zone
      blockchainInfoTitle: 'Blockchain & Crypto',
      blockchainInfoLead: 'Summary',
      blockchainInfoBody: [
        "I believe blockchain will be the future of technology, especially for data storage and security",
        'MasterZ Certificate base: https://www.xnft.one/x/616025021',
        "Certificate MasteraZ for Web 3 Tech Manager: https://www.xnft.one/x/629167388 ",
        'X Account: https://x.com/darkwol61228989',
         'Accout Linkedin: https://www.linkedin.com/public-profile/settings ',
        'GitHub: https://github.com/starteria12 '
      ],

      // Ferrari zone
      ferrariInfoTitle: 'Ferrari',
      ferrariInfoLead: 'Summary',
      ferrariInfoBody: ["Currently working as a specialized heat treatment operator at Ferrari S.p.A in Maranello. I've held this position since September 4, 2023. Here I've had the opportunity to interface with a wide variety of people and situations. I've further improved my management skills, as working night shifts means I'm alone all night. With me, I have a small team that, when necessary, needs to organize to complete tasks, and these responsibilities often fall on me when I'm on shift."],

      // Investimenti zone
      investimentiInfoTitle: 'Finance & Investments',
      investimentiInfoLead: 'Part',
      investimentiInfoBody: [
        'The foundation of our current society, impossible to ignore.I am very familiar with and experienced in both traditional and decentralised finance. I have been actively investing since 2020 and would like to have more opportunities to prove myself. (The balance sheet is clearly positive with some calculated losses.)',
        'Link to view my portfolio summary : https://drive.google.com/file/d/1DJZAJwWmrFHfJ2NcSH8c3rAde5gwDxBK/view?usp=sharing',
        "Main crypto activities : BTC=wasabi wallet,ETH=metamask,SOL/DOT/BNB=binance"
      ],

      // IA zone
      iaInfoTitle: 'AI',
      iaInfoLead: 'Summary',
      iaInfoBody: [
        "This web portfolio is the perfect example of how strong this sector is now. I've never programmed before, but with a basic course included in my Web 3 Tech Manager path, using ChatGPT and Replit, I was able to create this project in two weeks. This is just the first of many and it will become easier and faster. I've been following this sector for a year and stay constantly updated on how it evolves, I know many other projects like Replit (Lovable, Bolt, Cursor, Visual Studio Code) and from many other sectors.",
        "Eagerly awaiting AGI, if we'll be able to achieve it (there's a big consciousness and alignment problem - Anthropic blackmail case May 2025)"
      ],

      // Hobby zones
      culturaTitle: 'Eastern Culture',
      culturaLead: 'Japan • China • India',
      culturaBody: ['Passionate about their culture, customs and traditions. Minimal knowledge of Chinese writing which I am improving. I am fascinated by our differences in thought and action. By studying them, I am convinced that we can find new and interesting points of view to improve ourselves..'],

      fisicaTitle: 'Quantum Physics',
      fisicaLead: 'Research and exploration',
      fisicaBody: ['Exploring the principles of quantum mechanics and quantum computing. Studying quantum algorithms and implications for AI.'],

      geopoliticaTitle: 'Geopolitics & History',
      geopoliticaLead: 'Contemporary analysis',
      geopoliticaBody: ['Studying global geopolitical dynamics and historical analysis to understand economic and social trends. International relations and political decision-making mechanisms.'],
    
    // Navigation
    homeButton: 'Home',
    contactButton: 'Contact',
    helpButton: 'Help',
    languageText: 'ENG',

    // Section titles and subtitles
    ferrariTitle: 'Ferrari',
    ferrariSubtitle: 'Professional experience',
    investmentsTitle: 'Investments',
    investmentsSubtitle: 'Strategy and portfolio',
    blockchainTitle: 'Blockchain',
    blockchainSubtitle: 'Decentralized technologies',
    contactTitle: 'Contact',
    contactSubtitle: 'Let\'s talk',

    // Loading
    loadingPortfolio: 'Loading Portfolio...',

    // Actions
    close: 'Close',

    // Content sections
    heatTreatmentSpecialist: 'Heat Treatment Specialist',
    materialsResearch: 'Materials Research',
    investmentStrategy: 'Investment Strategy',
    portfolioDiversified: 'Diversified Portfolio',
    technologyAndAI: 'Technology & AI',
    blockchainMaster: 'Blockchain Master',
    blockchainProjects: 'Blockchain Projects',

    // Skills and sectors
    thermalTreatments: 'Thermal Treatments',
    metallurgy: 'Metallurgy',
    qualityControl: 'Quality Control',
    innovation: 'Innovation',
    testing: 'Testing',
    research: 'R&D',
    globalETFs: 'Global ETFs',
    techStocks: 'Tech Stocks',
    crypto: 'Crypto',
    greenEnergy: 'Green Energy',
    healthcare: 'Healthcare',
    realEstate: 'Real Estate',
    ethereum: 'Ethereum',
    solidity: 'Solidity',
    web3: 'Web3.js',
    defi: 'DeFi',
    nfts: 'NFTs',
    smartContracts: 'Smart Contracts',
  }
};