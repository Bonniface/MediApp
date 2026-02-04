import React from 'react';
import { Session } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface NextSessionCardProps {
  session: Session;
}

const NextSessionCard: React.FC<NextSessionCardProps> = ({ session }) => {
  const { t } = useLanguage();

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-white text-lg font-bold">{t('upcomingSession')}</h2>
      <div className="bg-surface-dark rounded-2xl p-5 border border-white/5 flex flex-col gap-4">
        <div className="flex items-center gap-4 border-b border-white/5 pb-4">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-xl size-14" 
            style={{ backgroundImage: `url("${session.doctor.avatarUrl}")` }}
            aria-label={session.doctor.name}
          >
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold text-base">{session.doctor.name}</h3>
            <p className="text-gray-400 text-xs">{session.doctor.title}</p>
          </div>
          <div className="bg-blue-500/10 p-2 rounded-lg">
            <span className="material-symbols-outlined text-blue-400">
              {session.type === 'video' ? 'videocam' : 'medical_services'}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-300 text-sm font-medium">
            <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
            <span>{session.date}</span>
          </div>
          <button className="px-4 py-2 rounded-lg bg-surface-highlight hover:bg-surface-highlight/80 text-white text-sm font-medium transition-colors border border-white/5">
            {t('details')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default NextSessionCard;