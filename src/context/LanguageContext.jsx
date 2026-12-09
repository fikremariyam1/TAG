import React, { createContext, useContext } from 'react';
import { translations } from '../data/translations';
import { useRouter } from './RouterContext';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { route, navigate } = useRouter();
  const language = route.lang === 'am' ? 'am' : 'en';

  const setLanguage = (lang) => {
    if (lang === 'am') {
      navigate('/am/');
    } else {
      navigate('/');
    }
  };

  const toggleLanguage = () => {
    if (language === 'en') {
      navigate('/am/');
    } else {
      navigate('/');
    }
  };

  const t = translations[language] || translations.en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
