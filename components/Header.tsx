import React from 'react';
import { User } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  const { t, language, toggleLanguage } = useLanguage();

  return (
    <header className="flex items-center justify-between px-5 pt-8 pb-4 bg-background-light dark:bg-background-dark sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full size-12 ring-2 ring-primary/30" 
            style={{ backgroundImage: `url("${user.avatarUrl}")` }}
            aria-label={`Portrait of ${user.name}`}
          >
          </div>
          <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-background-dark"></div>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-gray-400 font-normal">{t('greeting')}</span>
          <h2 className="text-white text-lg font-bold leading-tight">{user.name}</h2>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button 
          onClick={toggleLanguage}
          className="px-3 py-1.5 rounded-full bg-surface-dark border border-white/5 text-xs font-bold text-gray-300 hover:text-white hover:bg-surface-highlight transition-colors"
        >
            {language === 'ar' ? 'English' : 'عربي'}
        </button>

        <button className="flex items-center justify-center size-10 rounded-full bg-surface-dark hover:bg-surface-highlight transition-colors text-white relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 left-2 size-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;