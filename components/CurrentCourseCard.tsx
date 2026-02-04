import React from 'react';
import { Course } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CurrentCourseCardProps {
  course: Course;
  onContinue?: () => void;
}

const CurrentCourseCard: React.FC<CurrentCourseCardProps> = ({ course, onContinue }) => {
  const { t, language } = useLanguage();
  
  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-white text-lg font-bold">{t('currentCourse')}</h2>
        <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors">{t('viewAll')}</button>
      </div>
      <div className="bg-surface-dark rounded-2xl p-5 border border-white/5 shadow-lg relative overflow-hidden group">
        {/* Decorative background blur */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">school</span>
            </div>
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">{t('continuing')}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{course.title}</h3>
          <p className="text-gray-400 text-sm mb-6">{course.subtitle}</p>
          {/* Progress Bar */}
          <div className="flex flex-col gap-2 mb-6">
            <div className="flex justify-between text-xs text-gray-400 font-medium">
              <span>{t('progress')}</span>
              <span className="text-primary">{course.progress}{language === 'ar' ? '٪' : '%'}</span>
            </div>
            <div className="h-2 w-full bg-gray-700/50 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${course.progress}%` }}></div>
            </div>
          </div>
          {/* CTA Button */}
          <button 
            onClick={onContinue}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-background-dark text-base font-bold rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <span>{t('continueCourse')}</span>
            <span className={`material-symbols-outlined text-xl ${language === 'ar' ? 'rotate-180' : ''}`}>arrow_right_alt</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CurrentCourseCard;