import React, { useState, useEffect } from 'react';
import VideoBackground from './components/VideoBackground';
import AnimatedCounter from './components/AnimatedCounter';
import TentPage from './components/TentPage';
import LegalFilePage from './components/LegalFilePage';
import SupportPage from './components/SupportPage';
import MediaPage from './components/MediaPage';
import LotusChat from './components/LotusChat';
import { StatItem, Language } from './types';
import { translations } from './data/translations';

const App: React.FC = () => {
  // Navigation State
  const [currentView, setCurrentView] = useState<'home' | 'tent' | 'legal-file' | 'support' | 'media'>('home');
  const [lang, setLang] = useState<Language>('ar');

  // Background State
  const STORAGE_KEY = 'tent_bg_image_custom';
  const [customBg, setCustomBg] = useState<string | null>(null);

  // --- DYNAMIC GEOPOLITICAL BACKGROUNDS ---
  // Images selected to represent "Political Support & Struggle" relevant to each language region
  const BACKGROUNDS_BY_LANG: Record<Language, string> = {
    // AR: The Desert / The Land (Symbol of Struggle & Roots)
    ar: "https://images.unsplash.com/photo-1546948639-659345c228b3?q=80&w=2070&auto=format&fit=crop", 
    
    // EN: United Nations / Geneva / International Law (Symbol of UN Advocacy)
    en: "https://images.unsplash.com/photo-1575320181282-9afab399332c?q=80&w=2070&auto=format&fit=crop",
    
    // FR: Paris / European Union (Symbol of Human Rights Pressure in EU)
    fr: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
    
    // ES: Madrid / Spain (Symbol of Historical Responsibility & Solidarity)
    es: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    
    // IT: Rome / Justice Statues (Symbol of Legal Support)
    it: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=2070&auto=format&fit=crop",
    
    // DE: Berlin / Bundestag (Symbol of Political Decision Making)
    de: "https://images.unsplash.com/photo-1560930950-5cc20e80e392?q=80&w=2070&auto=format&fit=crop"
  };

  const t = translations[lang];
  const isRTL = lang === 'ar';
  
  // Font selection based on language
  const headingFont = isRTL ? 'font-amiri' : 'font-montserrat';
  const bodyFont = isRTL ? 'font-cairo' : 'font-opensans';

  // 1. Load Custom Background ONLY ONCE on mount
  useEffect(() => {
    try {
      const savedImage = localStorage.getItem(STORAGE_KEY);
      if (savedImage) {
        setCustomBg(savedImage);
      }
    } catch (e) {
      console.error("Failed to load background image", e);
    }
  }, []);

  // 2. Sync Language Direction
  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  // Handler to update background (Persist to LocalStorage if possible, otherwise just state)
  const handleBgUpdate = (newImage: string | null) => {
    if (newImage) {
      // 1. Update State Immediately (So user sees it even if storage fails)
      setCustomBg(newImage);
      
      // 2. Try to save to LocalStorage
      try {
        localStorage.setItem(STORAGE_KEY, newImage);
      } catch (e) {
        console.warn("Image too large for local storage, using for current session only.");
      }
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setCustomBg(null);
    }
  };

  // Handler for File Input on Home Page
  const handleHomeImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleBgUpdate(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const stats: StatItem[] = [
    { id: 1, label: t.stats.days, value: 1500 },
    { id: 2, label: t.stats.docs, value: 340 },
    { id: 3, label: t.stats.supporters, value: 15200 },
  ];

  // Language Switcher Component
  const LanguageSwitcher = () => (
    <div className={`fixed top-6 ${isRTL ? 'right-6' : 'left-6'} z-50 flex gap-2`}>
      {(['ar', 'en', 'fr', 'es', 'it', 'de'] as Language[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`uppercase text-xs font-bold px-3 py-1.5 rounded-xl backdrop-blur-md border transition-all duration-300 ${
            lang === l 
              ? 'bg-gold-metallic/90 text-legal-blue border-gold-metallic shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
              : 'bg-legal-blue/40 text-off-white/70 border-white/10 hover:bg-legal-blue/60 hover:text-white hover:border-gold-metallic/50'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  // Background Controls
  const BackgroundControls = () => (
    <div className={`fixed top-16 ${isRTL ? 'right-6' : 'left-6'} z-50 flex flex-col items-end gap-2 mt-2 group`}>
      <div className="flex gap-2 opacity-60 hover:opacity-100 transition-opacity duration-300">
        <label 
          htmlFor="global-bg-upload" 
          className="cursor-pointer flex items-center justify-center w-10 h-10 bg-legal-blue/60 hover:bg-gold-metallic text-white/80 hover:text-legal-blue rounded-full border border-white/10 hover:border-gold-metallic transition-all backdrop-blur-md shadow-lg"
          title={t.tent.changeBg}
        >
          <i className="fa-solid fa-camera text-sm"></i>
        </label>
        <input 
          id="global-bg-upload" 
          type="file" 
          accept="image/*" 
          onChange={handleHomeImageUpload} 
          className="hidden"
        />
        
        {customBg && (
          <button 
            onClick={() => handleBgUpdate(null)}
            className="flex items-center justify-center w-10 h-10 bg-legal-blue/60 hover:bg-action-red text-white/80 hover:text-white rounded-full border border-white/10 transition-all backdrop-blur-md shadow-lg"
            title="Reset Background"
          >
            <i className="fa-solid fa-rotate-left text-sm"></i>
          </button>
        )}
      </div>
    </div>
  );

  // Determine active background source
  // Logic: User Custom > Language Specific > Fallback (Arabic)
  const activeBgImage = customBg || BACKGROUNDS_BY_LANG[lang] || BACKGROUNDS_BY_LANG['ar'];

  return (
    <div className={`relative min-h-screen text-off-white ${bodyFont} selection:bg-gold-metallic/30 selection:text-white overflow-x-hidden flex flex-col`}>
      
      {/* --- GLOBAL BACKGROUND LAYER (Centralized) --- */}
      <div className="fixed inset-0 w-full h-full z-[-1]">
        {/* 1. The Image Background (Always Rendered as Base) */}
        <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 ease-in-out transform scale-105"
            style={{ backgroundImage: `url('${activeBgImage}')` }}
        >
             {/* Deep Overlay for Text Readability - Updated to Legal Blue tint */}
            <div className="absolute inset-0 bg-legal-blue/70 z-10" />
            {/* Color tint based on language for extra atmosphere */}
            <div className={`absolute inset-0 z-10 mix-blend-overlay opacity-30 ${
                lang === 'ar' ? 'bg-amber-900' :
                lang === 'en' ? 'bg-blue-900' :
                lang === 'fr' ? 'bg-indigo-900' :
                lang === 'es' ? 'bg-orange-900' : 'bg-slate-900'
            }`}></div>
        </div>

        {/* 2. Cinematic Noise Overlay */}
        <div className="absolute inset-0 bg-noise z-20 pointer-events-none"></div>

        {/* 3. Vignette for Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,23,42,0.8)_80%,#0F172A_100%)] z-10 pointer-events-none"></div>
      </div>

      {/* --- GLOBAL CONTROLS --- */}
      <LanguageSwitcher />
      <BackgroundControls />
      <LotusChat t={t.lotus} lang={lang} />

      {/* --- PAGE CONTENT ROUTING --- */}
      <div className="relative z-10 flex-grow flex flex-col">
        {currentView === 'support' && (
          <SupportPage 
            onBack={() => setCurrentView('home')} 
            t={t.support}
            lang={lang}
          />
        )}

        {currentView === 'tent' && (
          <TentPage 
            onBack={() => setCurrentView('home')} 
            onNavigate={setCurrentView}
            t={t.tent}
            lang={lang}
            customBg={customBg}
            onBgUpdate={handleBgUpdate}
          />
        )}

        {currentView === 'legal-file' && (
          <LegalFilePage 
            onBack={() => setCurrentView('tent')} 
            t={t.legal}
            commonT={t.commonTerms}
            lang={lang}
          />
        )}

        {currentView === 'media' && (
          <MediaPage 
            onBack={() => setCurrentView('tent')} 
            t={t.media}
            lang={lang}
          />
        )}

        {currentView === 'home' && (
          <div className="flex flex-col min-h-screen justify-between pt-20">
             {/* Floating Action Button - Updated to Action Red */}
            <div className={`fixed top-6 ${isRTL ? 'left-6' : 'right-6'} z-50 group`}>
              <span className="absolute inline-flex h-full w-full rounded-full bg-action-red opacity-20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></span>
              <span className="absolute inline-flex h-full w-full rounded-full bg-action-red opacity-40 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_0.5s]"></span>
              <button 
                onClick={() => setCurrentView('support')}
                className="relative flex items-center gap-3 bg-action-red hover:bg-[#9f1239] text-white px-6 py-4 rounded-full shadow-[0_0_25px_rgba(136,19,55,0.6)] transition-all duration-300 transform hover:scale-105 group-hover:ring-2 ring-red-400/50 border border-white/10 backdrop-blur-sm"
              >
                <i className="fa-solid fa-bullhorn text-xl animate-pulse text-white"></i>
                <span className="font-bold text-lg hidden md:inline text-white drop-shadow-md">{t.joinCampaign}</span>
              </button>
            </div>

            {/* Navigation - Glassmorphism */}
            <nav className="w-full p-6 flex items-center justify-center opacity-90 relative mt-4">
              <div className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-[0.2em] text-slate-300 bg-legal-blue/30 px-8 py-3 rounded-full border border-white/5 backdrop-blur-sm shadow-sm">
                <a href="#" className="hover:text-gold-metallic transition-all duration-300 hover:tracking-[0.25em] relative group">
                  {t.nav.about}
                </a>
                <a href="#" className="hover:text-gold-metallic transition-all duration-300 hover:tracking-[0.25em] relative group">
                  {t.nav.news}
                </a>
                <a href="#" className="hover:text-gold-metallic transition-all duration-300 hover:tracking-[0.25em] relative group">
                  {t.nav.contact}
                </a>
              </div>
            </nav>

            {/* Hero Content */}
            <main className="flex-grow flex flex-col items-center justify-center text-center px-4">
              <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold-metallic/50 to-transparent mb-6 opacity-0 animate-[fadeIn_1s_ease-out_1s_forwards]"></div>

              <h1 className={`${headingFont} font-bold text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight opacity-0 animate-[fadeIn_1.5s_ease-out_forwards] max-w-6xl tracking-wide`}>
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-off-white to-slate-400 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                  {t.heroTitle}
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl font-light opacity-0 animate-[fadeIn_1.5s_ease-out_0.5s_forwards] leading-relaxed tracking-wide">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-col md:flex-row gap-6 w-full max-w-xl justify-center opacity-0 animate-[slideUp_1s_ease-out_1s_forwards]">
                {/* Hollow Button with Gold Accent */}
                <button 
                  onClick={() => setCurrentView('tent')}
                  className="group relative px-10 py-5 bg-transparent border border-white/20 text-off-white font-bold text-lg rounded-2xl backdrop-blur-sm overflow-hidden transition-all hover:border-gold-metallic hover:text-gold-metallic hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] w-full md:w-auto"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {t.enterTentBtn} 
                    <i className={`fa-solid ${isRTL ? 'fa-arrow-left' : 'fa-arrow-right'} text-sm opacity-0 group-hover:opacity-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all`}></i>
                  </span>
                  <div className="absolute inset-0 bg-legal-blue/80 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-0"></div>
                </button>
                
                {/* Solid Button */}
                <button className="px-10 py-5 bg-off-white text-legal-blue font-bold text-lg rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:bg-white hover:scale-105 transition-all w-full md:w-auto flex items-center justify-center gap-2">
                  <i className="fa-regular fa-circle-play text-gold-metallic"></i> {t.storyBtn}
                </button>
              </div>
            </main>

            {/* Stats Section - Glassmorphism */}
            <footer className="w-full border-t border-white/5 bg-legal-blue/80 backdrop-blur-md shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
              <div className="max-w-7xl mx-auto px-4 py-10 md:py-12">
                <div className={`flex flex-col md:flex-row justify-around items-center gap-10 md:gap-0 divide-y md:divide-y-0 ${isRTL ? 'md:divide-x md:divide-x-reverse' : 'md:divide-x'} divide-white/10 w-full`}>
                  {stats.map((stat) => (
                    <div key={stat.id} className="w-full md:w-1/3 group cursor-default text-center">
                      <AnimatedCounter 
                        end={stat.value} 
                        label={stat.label} 
                        isRTL={isRTL}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </footer>
          </div>
        )}
      </div>

      {/* Animation Keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; filter: blur(10px); }
          to { opacity: 1; filter: blur(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;