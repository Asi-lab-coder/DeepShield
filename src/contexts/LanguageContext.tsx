import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    home: 'Home',
    detection: 'Detection Suite',
    reports: 'My Reports',
    learning: 'Learn Security',
    welcome: 'Welcome to DeepShield'
  },
  hi: {
    home: 'होम',
    detection: 'डिटेक्शन सूट',
    reports: 'मेरी रिपोर्ट्स',
    learning: 'सुरक्षा सीखें',
    welcome: 'डीपशील्ड में आपका स्वागत है'
  },
  ta: {
    home: 'முகப்பு',
    detection: 'கண்டறிதல் தொகுப்பு',
    reports: 'என் அறிக்கைகள்',
    learning: 'பாதுகாப்பு கற்க',
    welcome: 'டீப்ஷீல்டுக்கு வரவேற்கிறோம்'
  },
  es: {
    home: 'Inicio',
    detection: 'Suite de Detección',
    reports: 'Mis Informes',
    learning: 'Aprender Seguridad',
    welcome: 'Bienvenido a DeepShield'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState('en');

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};