import React, { useState } from 'react';
import Header from './components/Header';
import WelcomeSection from './components/WelcomeSection';
import CurrentCourseCard from './components/CurrentCourseCard';
import QuickStats from './components/QuickStats';
import NextSessionCard from './components/NextSessionCard';
import BottomNav from './components/BottomNav';
import CoursePlayer from './components/CoursePlayer';
import { User, Course, Stat, Session } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

// Inner App Component that consumes the context
const DashboardContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [view, setView] = useState<'dashboard' | 'player'>('dashboard');
  const { t, language } = useLanguage();

  // Dynamic Data based on language
  const user: User = {
    name: language === 'ar' ? "أحمد محمد" : "Ahmed Mohamed",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvGS9FwZ61EmuEdZw_M4-oFzbpLTDxmK8d9dmapE1R1eZ6V__WGEnKt4lcBHDUreBhlGBOhyHmHCsc776aP1BXg-TEYsQJRcS56QHGTioH9MtfodWamP89PPfYeJUCyl_jp6PLxtJAAETfstkdMTdjrr6Fl2VEwdiqFy5mMlrZwU9udNvOCFv7HTb7wZdAWvoeF80ZaMgdd5dh6MdlzgwDC93NSK8vQrrjcMBOcHwWrMG2qja6WDouVYYWBvsZ3ncErjwJeySw2Ac"
  };

  const currentCourse: Course = {
    id: "c1",
    title: t('courseName'),
    subtitle: t('courseSub'),
    progress: 70,
    status: "active"
  };

  const stats: Stat[] = [
    {
      id: "s1",
      value: language === 'ar' ? "٩٥٪" : "95%",
      label: t('statTest'),
      trend: "+5%",
      trendDirection: "up",
      icon: "quiz",
      colorClass: "text-purple-400",
      bgClass: "bg-purple-500/20"
    },
    {
      id: "s2",
      value: language === 'ar' ? `١٢ ${t('statDay')}` : `12 ${t('statDay')}`,
      label: t('statStreak'),
      icon: "local_fire_department",
      colorClass: "text-orange-400",
      bgClass: "bg-orange-500/20"
    }
  ];

  const nextSession: Session = {
    id: "sess1",
    doctor: {
      name: t('docName'),
      title: t('docTitle'),
      avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb8UpUmDAQr58oYpl_LWvADhzcs56bntfe_6IPS6jrXTCu-_7ORkpCYba637HwrAMwGBW6MEQDjfV-Zdp0-qVw7FopuZPiGexjWL4uJ3kj8tOGrD_HjIO1Qj9tooA9s5z8cm37pz7kqfp01tVIu94BlCX85fQNNmWitOFIy3S0ze-PgjClGbnwo2C4KLKVfl2wblC6qzf83duJtBBRJmti_gIseVX_47COTdXWCtXdo9EGLCaAnDYbFDOjMy5XMj8WWtrKvL13sXc"
    },
    date: t('date'),
    type: "video"
  };

  if (view === 'player') {
    return <CoursePlayer onBack={() => setView('dashboard')} />;
  }

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col pb-24 max-w-md mx-auto shadow-2xl overflow-hidden bg-background-light dark:bg-background-dark transition-all duration-300">
      <Header user={user} />
      
      <main className="flex-1 px-5 flex flex-col gap-6">
        <WelcomeSection />
        <CurrentCourseCard 
          course={currentCourse} 
          onContinue={() => setView('player')}
        />
        <QuickStats stats={stats} />
        <NextSessionCard session={nextSession} />
        <div className="h-6"></div> {/* Spacer */}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <DashboardContent />
    </LanguageProvider>
  );
};

export default App;