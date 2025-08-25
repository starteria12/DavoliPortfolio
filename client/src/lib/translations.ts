export interface Translation {
  mainHeadline: string;
  subHeadline: string;
  robotTooltip: string;
  ferrariTooltip: string;
  investmentsTooltip: string;
  blockchainTooltip: string;
  chessTooltip: string;
  contactTooltip: string;
  contactText: string;
  languageText: string;
  aiProjectsTitle: string;
  aiProjectsSubtitle: string;
  ferrariTitle: string;
  ferrariSubtitle: string;
  hobbiesTitle: string;
  hobbiesSubtitle: string;
  investmentsTitle: string;
  investmentsSubtitle: string;
  blockchainTitle: string;
  blockchainSubtitle: string;
  chineseProgressTitle: string;
  otherInterestsTitle: string;
  contactTitle: string;
  contactSubtitle: string;
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  submitText: string;
  contactInfo: string;
  themeText: string;
  backToHome: string;
  viewDetails: string;
  sendingMessage: string;
  messageSent: string;
  required: string;
  invalidEmail: string;
  welcomeMessage: string;
  okButton: string;
}

export const translations: Record<'it' | 'en', Translation> = {
  it: {
    mainHeadline: "Scopri Mattia Davoli",
    subHeadline: "Imprenditore che costruisce AI ed esperienze interattive",
    robotTooltip: "Progetti AI",
    ferrariTooltip: "Ferrari",
    investmentsTooltip: "Investimenti",
    blockchainTooltip: "Blockchain",
    chessTooltip: "Hobby",
    contactTooltip: "Scrivimi",
    contactText: "Contatti",
    languageText: "🇮🇹 IT",
    aiProjectsTitle: "Progetti AI & Blockchain",
    aiProjectsSubtitle: "Innovazioni tecnologiche e soluzioni intelligenti",
    ferrariTitle: "Esperienza in Ferrari",
    ferrariSubtitle: "Specialista in trattamenti termici e innovazione materiali",
    hobbiesTitle: "Passioni & Interessi",
    hobbiesSubtitle: "Lingua cinese, fisica quantistica, geopolitica e storia",
    investmentsTitle: "Investimenti & Trading",
    investmentsSubtitle: "Analisi di mercato, strategie di investimento e portfolio management",
    blockchainTitle: "Blockchain & Crypto",
    blockchainSubtitle: "Tecnologie distribuite, smart contracts e certificazioni digitali",
    chineseProgressTitle: "Progresso Cinese",
    otherInterestsTitle: "Altri Interessi",
    contactTitle: "Contatti",
    contactSubtitle: "Collaboriamo insieme per creare qualcosa di straordinario",
    nameLabel: "Nome",
    emailLabel: "Email",
    messageLabel: "Messaggio",
    submitText: "Invia Messaggio",
    contactInfo: "Oppure scrivimi direttamente a:",
    themeText: "🌙",
    backToHome: "Torna alla home",
    viewDetails: "Vedi dettagli",
    sendingMessage: "Invio in corso...",
    messageSent: "Grazie per il messaggio! Ti risponderò presto.",
    required: "Questo campo è richiesto",
    invalidEmail: "Inserisci un'email valida",
    welcomeMessage: "Welcome, find the button to interact with me, have fun.",
    okButton: "OK"
  },
  en: {
    mainHeadline: "Discover Mattia Davoli",
    subHeadline: "Entrepreneur building AI & interactive experiences",
    robotTooltip: "AI Projects",
    ferrariTooltip: "Ferrari",
    investmentsTooltip: "Investments",
    blockchainTooltip: "Blockchain",
    chessTooltip: "Hobbies",
    contactTooltip: "Contact Me",
    contactText: "Contact",
    languageText: "🇬🇧 EN",
    aiProjectsTitle: "AI & Blockchain Projects",
    aiProjectsSubtitle: "Technological innovations and intelligent solutions",
    ferrariTitle: "Ferrari Experience",
    ferrariSubtitle: "Heat treatment specialist and materials innovation",
    hobbiesTitle: "Passions & Interests",
    hobbiesSubtitle: "Chinese language, quantum physics, geopolitics and history",
    investmentsTitle: "Investments & Trading",
    investmentsSubtitle: "Market analysis, investment strategies and portfolio management",
    blockchainTitle: "Blockchain & Crypto",
    blockchainSubtitle: "Distributed technologies, smart contracts and digital certifications",
    chineseProgressTitle: "Chinese Progress",
    otherInterestsTitle: "Other Interests",
    contactTitle: "Contact",
    contactSubtitle: "Let's collaborate to create something extraordinary",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    submitText: "Send Message",
    contactInfo: "Or write me directly at:",
    themeText: "🌙",
    backToHome: "Back to Home",
    viewDetails: "View Details",
    sendingMessage: "Sending...",
    messageSent: "Thank you for your message! I'll get back to you soon.",
    required: "This field is required",
    invalidEmail: "Please enter a valid email",
    welcomeMessage: "Welcome, find the button to interact with me, have fun.",
    okButton: "OK"
  }
};

export type Language = keyof typeof translations;
