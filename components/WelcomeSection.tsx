import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const WelcomeSection: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">{t('dashboardTitle')}</h1>
      <p className="text-gray-400 text-sm">{t('dashboardSubtitle')}</p>
    </div>
  );
};

export default WelcomeSection;