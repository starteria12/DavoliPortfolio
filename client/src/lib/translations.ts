export type Language = 'it' | 'en';

export interface Translation {
  // Welcome popup
  welcomeTitle: string;
  welcomeHeadline: string;
  welcomeBody: string;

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
    welcomeBody: 'Qui trovi una panoramica dei miei progetti, investimenti e interessi. Usa i riquadri interattivi per esplorare. Per capire inizia col cliccare sulla lampada.',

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
    welcomeBody: 'Here you can find an overview of my projects, investments and interests. Use the interactive boxes to explore. To understand, start by clicking on the lamp.',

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
  },
};