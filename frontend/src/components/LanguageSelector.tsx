import React from 'react';
import { useI18n } from '../i18n/i18nContext';

const LanguageSelector: React.FC = () => {
  const { language, setLanguage, availableLanguages } = useI18n();

  const selectStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    color: 'white',
    padding: '0.5rem',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    minWidth: '120px'
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <span style={{ fontSize: '1.2rem' }}>🌐</span>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={selectStyle}
      >
        {availableLanguages.map((lang) => (
          <option 
            key={lang.code} 
            value={lang.code}
            style={{ backgroundColor: '#2e7d32', color: 'white' }}
          >
            {lang.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;