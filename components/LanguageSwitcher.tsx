import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const languages = [
    { code: 'en', name: 'EN' },
    { code: 'zh', name: '中' },
  ];

  return (
    <div className="flex items-center space-x-1 bg-slate-200 rounded-full p-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
            i18n.resolvedLanguage === lang.code
              ? 'bg-white text-sky-600 shadow'
              : 'text-slate-600 hover:bg-slate-300'
          }`}
          aria-pressed={i18n.resolvedLanguage === lang.code}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
