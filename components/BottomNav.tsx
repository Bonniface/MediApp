import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { TranslationKey } from '../translations';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', icon: 'home', labelKey: 'home' as TranslationKey },
    { id: 'courses', icon: 'play_circle', labelKey: 'courses' as TranslationKey },
    { id: 'add', icon: 'add', labelKey: 'add' as TranslationKey, isFab: true },
    { id: 'calendar', icon: 'calendar_month', labelKey: 'appointments' as TranslationKey },
    { id: 'profile', icon: 'person', labelKey: 'profile' as TranslationKey },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-surface-dark/95 backdrop-blur-md border-t border-white/5 px-6 py-3 z-50">
      <ul className="flex justify-between items-center">
        {navItems.map((item) => (
          <li key={item.id}>
            {item.isFab ? (
              <div className="relative -top-6">
                <button 
                  onClick={() => onTabChange(item.id)}
                  className="bg-primary text-background-dark size-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/25 hover:scale-105 transition-transform border-4 border-background-dark"
                >
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </button>
              </div>
            ) : (
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); onTabChange(item.id); }}
                className={`flex flex-col items-center gap-1 transition-colors ${
                  activeTab === item.id ? 'text-primary' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined ${activeTab === item.id ? 'fill-1' : ''}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] ${activeTab === item.id ? 'font-bold' : 'font-medium'}`}>
                  {t(item.labelKey)}
                </span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default BottomNav;