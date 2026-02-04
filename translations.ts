export const translations = {
  ar: {
    greeting: "صباح الخير",
    dashboardTitle: "لوحة المتابعة",
    dashboardSubtitle: "تابع تقدمك في تعلم إدارة الأنسولين",
    currentCourse: "الدورة الحالية",
    viewAll: "عرض الكل",
    continuing: "مستمر",
    progress: "التقدم",
    continueCourse: "متابعة الدورة",
    upcomingSession: "الجلسة القادمة",
    details: "التفاصيل",
    home: "الرئيسية",
    courses: "الدورات",
    add: "إضافة",
    appointments: "مواعيدي",
    profile: "حسابي",
    coursePlayerTitle: "الدورة التدريبية",
    downloadPdf: "تحميل المواد التعليمية (PDF)",
    courseContent: "محتوى الدورة",
    completedLessons: "٣ من ٥ دروس مكتملة",
    previousLesson: "الدرس السابق",
    nextLesson: "الدرس التالي",
    nowPlaying: "جاري التشغيل",
    minutes: "دقائق",
    questions: "أسئلة",
    
    // Data specific
    courseName: "أساسيات الأنسولين",
    courseSub: "الوحدة ٣ من ٥: حساب الجرعات وتوقيت الوجبات",
    
    statTest: "نتائج الاختبار الأخير",
    statStreak: "أيام التعلم المتتالية",
    statDay: "يوم",
    
    docName: "د. سارة الأحمد",
    docTitle: "استشارية الغدد الصماء والسكري",
    date: "اليوم، ١٠:٠٠ ص",

    // Player Content
    pLesson1: "مقدمة عن الأنسولين",
    pLesson2: "احتياطات السلامة",
    pLesson3: "كيفية تغيير مجموعة التسريب",
    pLesson4: "استكشاف أخطاء الإنذارات",
    pLesson5: "الاختبار النهائي",
    
    pDesc: "تعلم الخطوات الصحيحة لتغيير مجموعة التسريب الخاصة بمضخة الأنسولين لضمان سلامتك والحفاظ على كفاءة المضخة. النظافة هي المفتاح.",
    pDocName: "د. أحمد",
    pTime: "٥ دقائق"
  },
  en: {
    greeting: "Good Morning",
    dashboardTitle: "Dashboard",
    dashboardSubtitle: "Track your insulin management progress",
    currentCourse: "Current Course",
    viewAll: "View All",
    continuing: "Ongoing",
    progress: "Progress",
    continueCourse: "Continue Course",
    upcomingSession: "Upcoming Session",
    details: "Details",
    home: "Home",
    courses: "Courses",
    add: "Add",
    appointments: "Schedule",
    profile: "Profile",
    coursePlayerTitle: "Course Player",
    downloadPdf: "Download Materials (PDF)",
    courseContent: "Course Content",
    completedLessons: "3 of 5 lessons completed",
    previousLesson: "Previous Lesson",
    nextLesson: "Next Lesson",
    nowPlaying: "Now Playing",
    minutes: "Mins",
    questions: "Questions",

    // Data specific
    courseName: "Insulin Basics",
    courseSub: "Module 3 of 5: Dosage & Meal Timing",
    
    statTest: "Last Test Result",
    statStreak: "Learning Streak",
    statDay: "Days",
    
    docName: "Dr. Sarah Ahmed",
    docTitle: "Endocrinology Consultant",
    date: "Today, 10:00 AM",

    // Player Content
    pLesson1: "Introduction to Insulin",
    pLesson2: "Safety Precautions",
    pLesson3: "Changing Infusion Set",
    pLesson4: "Troubleshooting Alarms",
    pLesson5: "Final Exam",
    
    pDesc: "Learn the correct steps to change your insulin pump infusion set to ensure safety and pump efficiency. Hygiene is key.",
    pDocName: "Dr. Ahmed",
    pTime: "5 Minutes"
  }
};

export type TranslationKey = keyof typeof translations.en;