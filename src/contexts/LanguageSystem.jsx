import React, { createContext, useContext, useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';

// Translations
const translations = {
  en: {
    nav: {
      home: "Home",
      map: "Safety Map",
      dashboard: "Dashboard",
      volunteers: "Volunteers"
    },
    sos: {
      button: "SOS",
      emergency: "EMERGENCY",
      killer: "Killer Switch",
      silent: "Silent SOS",
      noisy: "Noisy SOS",
      uneasy: "I Feel Uneasy"
    },
    hero: {
      headline: "Your Safety, Our Priority",
      tagline: "Emergency help in just 3 seconds"
    }
  },
  hi: {
    nav: {
      home: "होम",
      map: "सुरक्षा मानचित्र",
      dashboard: "डैशबोर्ड",
      volunteers: "स्वयंसेवक"
    },
    sos: {
      button: "SOS",
      emergency: "आपातकालीन",
      killer: "किलर स्विच",
      silent: "साइलेंट SOS",
      noisy: "शोर SOS",
      uneasy: "मुझे डर लग रहा है"
    },
    hero: {
      headline: "आपकी सुरक्षा, हमारी प्राथमिकता",
      tagline: "सिर्फ 3 सेकंड में मदद"
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState('en');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('languageSelected');
    if (savedLang) {
      setCurrentLang(savedLang);
    } else {
      setShowPopup(true);
      // Detect browser language
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'hi') setCurrentLang('hi');
    }
  }, []);

  const changeLang = (lang) => {
    setCurrentLang(lang);
    localStorage.setItem('languageSelected', lang);
    setShowPopup(false);
  };

  const t = (path) => {
    const keys = path.split('.');
    let value = translations[currentLang];
    for (const key of keys) {
      value = value?.[key];
    }
    return value || path;
  };

  return (
    <LanguageContext.Provider value={{ t, currentLang, changeLang, showPopup, setShowPopup }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export const LanguagePopup = () => {
  const { showPopup, changeLang } = useLanguage();

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl transform transition-all scale-100">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Select Language / भाषा चुनें
        </h2>
        
        <div className="space-y-4">
          <button 
            onClick={() => changeLang('en')}
            className="w-full p-4 rounded-xl border-2 border-pink-100 hover:border-pink-500 hover:bg-pink-50 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇬🇧</span>
              <span className="font-semibold text-lg text-gray-700 group-hover:text-pink-600">English</span>
            </div>
            <Check className="w-5 h-5 text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button 
            onClick={() => changeLang('hi')}
            className="w-full p-4 rounded-xl border-2 border-purple-100 hover:border-purple-500 hover:bg-purple-50 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇮🇳</span>
              <span className="font-semibold text-lg text-gray-700 group-hover:text-purple-600">हिंदी</span>
            </div>
            <Check className="w-5 h-5 text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          You can change this later in settings
        </p>
      </div>
    </div>
  );
};
