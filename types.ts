
export interface StatItem {
  id: number;
  label: string;
  value: number;
}

export interface VideoBackgroundProps {
  videoId: string;
}

export interface AnimatedCounterProps {
  end: number;
  duration?: number;
  label: string;
}

export type Language = 'ar' | 'en' | 'fr' | 'es' | 'it' | 'de';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'lotus';
  text: string;
  timestamp: Date;
}

export interface TranslationContent {
  heroTitle: string;
  heroSubtitle: string;
  enterTentBtn: string;
  storyBtn: string;
  stats: {
    days: string;
    docs: string;
    supporters: string;
  };
  joinCampaign: string;
  nav: {
    about: string;
    news: string;
    contact: string;
  };
  commonTerms: {
    status: {
      disappearance: string;
      detention: string;
      surveillance: string;
      travelBan: string;
      threats: string;
      intimidation: string;
    };
    role: {
      activist: string;
      brother: string;
      cousin: string;
      relative: string;
      mother: string;
      elder: string;
    };
  };
  tent: {
    welcome: string;
    legalCard: { title: string; desc: string; btn: string; };
    humanRightsCard: { title: string; desc: string; btn: string; };
    mediaCard: { title: string; desc: string; btn: string; };
    backHome: string;
    changeBg: string;
  };
  legal: {
    title: string;
    subtitle: string;
    familySectionTitle: string;
    familySectionDesc: string;
    tabs: { timeline: string; docs: string; analysis: string; sources: string };
    openFile: string;
    lotusVerified: string;
    confidenceScore: string;
    gapAnalysis: string;
    modal: {
      timeline: {
        startTitle: string;
        startDesc: string;
        midTitle: string;
        midDesc: string;
        nowTitle: string;
        nowDesc: string;
      };
      docs: {
        report: string;
        warrant: string;
        medical: string;
      };
      analysis: {
        title: string;
        text: string;
        points: string[];
        download: string;
      };
      sources: {
        sourceId: string;
        type: string;
        date: string;
      };
    };
  };
  media: {
    title: string;
    subtitle: string;
    heroSectionTitle: string;
    videoArchiveTitle: string;
    photoGalleryTitle: string;
    watchNow: string;
    playingNow: string;
    duration: string;
  };
  support: {
    back: string;
    petition: {
      title: string;
      subtitle: string;
      goalLabel: string;
      signedLabel: string;
      form: {
        name: string;
        email: string;
        country: string;
        btn: string;
      };
    };
    donation: {
      title: string;
      subtitle: string;
      secure: string;
      label: string;
      button: string;
    };
    share: {
      title: string;
      twitter: string;
      whatsapp: string;
      email: string;
    };
    ticker: string[];
  };
  lotus: {
    title: string;
    subtitle: string;
    placeholder: string;
    systemProtocolBtn: string;
    protocolTitle: string;
    initialMessage: string;
    status: {
      online: string;
      processing: string;
    };
  };
}