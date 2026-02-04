import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface CoursePlayerProps {
  onBack: () => void;
}

const CoursePlayer: React.FC<CoursePlayerProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  
  // Helper for arrow icons which flip in RTL
  const arrowForward = language === 'ar' ? 'arrow_forward' : 'arrow_back';
  const arrowBack = language === 'ar' ? 'arrow_back' : 'arrow_forward';

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto shadow-2xl overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-white/10">
        <button 
          onClick={onBack}
          className="text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full p-2 transition-colors"
        >
          <span className="material-symbols-outlined text-2xl rtl:rotate-180">arrow_forward</span>
        </button>
        <h1 className="text-lg font-bold truncate px-4 text-slate-900 dark:text-white">{t('coursePlayerTitle')}</h1>
        <button className="text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full p-2 transition-colors">
          <span className="material-symbols-outlined text-2xl">more_vert</span>
        </button>
      </header>

      {/* Video Player Section */}
      <div className="relative w-full aspect-video bg-black group sticky top-[73px] z-10 shadow-lg">
        {/* Video Thumbnail/Placeholder */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-80" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDGs0NlQL3RQxJWDffjCeso5RrFiOCavFiC8uoJY_DpxBtqow7JhZVM1c_YOH-iORIH_c7JWv3_I8bqQWyQU6oqDsMRqVATkZ2o4n0QroyPJ9gt26vQd9drLwk6bSIoSuYtQv5PqVpzltdaPjnE4iqKpnW3IH5NC0JOx4JMYyXQHZYEG3pcIy7hUxk42dFaI4mjNRe1N-9FlOEcFe98ANzQ_AeAXAoURF0kO-UjzYavqh4_idIe3EseSMlb5-dH-siKlCQafzyY75E')" }}
          aria-label="Close up of medical device in a modern setting"
        ></div>
        {/* Video Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40"></div>
        {/* Play Button (Centered) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="group-hover:scale-110 transition-transform duration-300 flex items-center justify-center rounded-full size-16 bg-primary/90 text-white shadow-lg backdrop-blur-sm">
            <span className="material-symbols-outlined text-4xl ml-1 rtl:rotate-180">play_arrow</span>
          </button>
        </div>
        {/* Controls Bottom Bar */}
        <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex flex-col gap-2">
          {/* Scrubber */}
          <div className="group/scrubber relative h-1.5 w-full bg-white/30 rounded-full cursor-pointer hover:h-2 transition-all">
            <div className="absolute inset-y-0 right-0 ltr:right-auto ltr:left-0 bg-primary h-full rounded-full w-[35%] relative">
              <div className="absolute -left-1.5 ltr:left-auto ltr:-right-1.5 top-1/2 -translate-y-1/2 size-3 bg-white rounded-full shadow scale-0 group-hover/scrubber:scale-100 transition-transform"></div>
            </div>
          </div>
          {/* Time & Icons */}
          <div className="flex items-center justify-between text-white mt-1">
            <div className="flex items-center gap-3">
              <button className="hover:text-primary transition-colors">
                <span className="material-symbols-outlined">pause</span>
              </button>
              <button className="hover:text-primary transition-colors">
                <span className="material-symbols-outlined">volume_up</span>
              </button>
              <span className="text-xs font-medium font-numeral opacity-90 dir-ltr">2:23 / 5:00</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="hover:text-primary transition-colors">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <button className="hover:text-primary transition-colors">
                <span className="material-symbols-outlined">fullscreen</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark pb-24">
        {/* Lesson Title & Description */}
        <div className="p-5 border-b border-gray-200 dark:border-white/5">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h2 className="text-xl md:text-2xl font-bold leading-tight text-slate-900 dark:text-white">{t('pLesson3')}</h2>
            <button className="shrink-0 text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">bookmark_border</span>
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4 font-numeral">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">schedule</span>
              {t('pTime')}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">person</span>
              {t('pDocName')}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-5">
            {t('pDesc')}
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-surface-dark border border-white/10 hover:bg-white/5 text-primary font-medium py-3 px-4 rounded-lg transition-colors group">
            <span className="material-symbols-outlined group-hover:-translate-y-0.5 transition-transform">download</span>
            <span>{t('downloadPdf')}</span>
          </button>
        </div>

        {/* Course Progress */}
        <div className="p-5 pb-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-900 dark:text-white">{t('courseContent')}</h3>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded font-numeral">60%</span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '60%' }}></div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-left rtl:text-right">{t('completedLessons')}</p>
        </div>

        {/* Lessons List */}
        <div className="flex flex-col gap-1 p-3">
          {/* Completed Lesson 1 */}
          <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer group transition-colors">
            <div className="relative shrink-0">
              <div className="size-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">check</span>
              </div>
              <div className="absolute top-10 right-1/2 rtl:right-1/2 ltr:left-1/2 w-px h-10 bg-slate-200 dark:bg-slate-700 -translate-x-1/2"></div>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-300 group-hover:text-primary transition-colors">{t('pLesson1')}</h4>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-numeral">03:00</span>
            </div>
          </div>

          {/* Completed Lesson 2 */}
          <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer group transition-colors">
            <div className="relative shrink-0">
              <div className="size-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">check</span>
              </div>
              <div className="absolute top-10 right-1/2 rtl:right-1/2 ltr:left-1/2 w-px h-10 bg-slate-200 dark:bg-slate-700 -translate-x-1/2"></div>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-300 group-hover:text-primary transition-colors">{t('pLesson2')}</h4>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-numeral">04:15</span>
            </div>
          </div>

          {/* Current Active Lesson */}
          <div className="flex items-center gap-4 p-3 rounded-xl bg-primary/10 border border-primary/20 cursor-pointer shadow-sm">
            <div className="relative shrink-0">
              <div className="size-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined text-xl animate-pulse rtl:rotate-180">play_arrow</span>
              </div>
              <div className="absolute top-10 right-1/2 rtl:right-1/2 ltr:left-1/2 w-px h-10 bg-slate-200 dark:bg-slate-700 -translate-x-1/2 opacity-50"></div>
            </div>
            <div className="flex-1">
              <h4 className="text-base font-bold text-primary">{t('pLesson3')}</h4>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-primary/80 font-semibold">{t('nowPlaying')}</span>
                <span className="size-1 rounded-full bg-primary/40"></span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-numeral">05:00</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="material-symbols-outlined text-primary">equalizer</span>
            </div>
          </div>

          {/* Locked Lesson 1 */}
          <div className="flex items-center gap-4 p-3 rounded-lg opacity-60 cursor-not-allowed">
            <div className="relative shrink-0">
              <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center border border-slate-300 dark:border-slate-700">
                <span className="material-symbols-outlined text-lg">lock</span>
              </div>
              <div className="absolute top-10 right-1/2 rtl:right-1/2 ltr:left-1/2 w-px h-10 bg-slate-200 dark:bg-slate-700 -translate-x-1/2 opacity-30"></div>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-slate-900 dark:text-slate-400">{t('pLesson4')}</h4>
              <span className="text-xs text-slate-500 dark:text-slate-500 font-numeral">06:30</span>
            </div>
          </div>

          {/* Locked Lesson 2 (Last) */}
          <div className="flex items-center gap-4 p-3 rounded-lg opacity-60 cursor-not-allowed">
            <div className="relative shrink-0">
              <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center border border-slate-300 dark:border-slate-700">
                <span className="material-symbols-outlined text-lg">lock</span>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-slate-900 dark:text-slate-400">{t('pLesson5')}</h4>
              <span className="text-xs text-slate-500 dark:text-slate-500 font-numeral">10 {t('questions')}</span>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <div className="fixed bottom-0 w-full max-w-md bg-white dark:bg-[#0f172a] border-t border-gray-200 dark:border-white/5 p-4 flex gap-3 z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined rtl:rotate-180">arrow_forward</span>
          <span>{t('previousLesson')}</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
          <span>{t('nextLesson')}</span>
          <span className="material-symbols-outlined rtl:rotate-180">arrow_back</span>
        </button>
      </div>
    </div>
  );
};

export default CoursePlayer;