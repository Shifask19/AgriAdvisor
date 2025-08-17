import React, { createContext, useContext, useState, useEffect } from 'react';
import { Translation, translations } from './translations';

interface I18nContextType {
    language: string;
    setLanguage: (lang: string) => void;
    t: Translation;
    availableLanguages: { code: string; name: string; nativeName: string }[];
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const availableLanguages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' }
];

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<string>(() => {
        // Get language from localStorage or default to English
        const savedLanguage = localStorage.getItem('agri-advisor-language');
        return savedLanguage && translations[savedLanguage] ? savedLanguage : 'en';
    });

    const setLanguage = (lang: string) => {
        if (translations[lang]) {
            setLanguageState(lang);
            localStorage.setItem('agri-advisor-language', lang);
        }
    };

    const t = translations[language] || translations.en;

    useEffect(() => {
        // Set document language attribute
        document.documentElement.lang = language;
    }, [language]);

    const value: I18nContextType = {
        language,
        setLanguage,
        t,
        availableLanguages
    };

    return (
        <I18nContext.Provider value={value}>
            {children}
        </I18nContext.Provider>
    );
};

export const useI18n = (): I18nContextType => {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error('useI18n must be used within an I18nProvider');
    }
    return context;
};