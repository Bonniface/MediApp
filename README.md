# Arabic Patient Dashboard

A mobile-first, dark-themed dashboard designed for patient monitoring and education. This application features full bilingual support (Arabic/English) with automatic RTL/LTR layout switching, course progress tracking, and appointment management.

## Features

- **Bilingual Support**: Toggle seamlessly between Arabic (RTL) and English (LTR).
- **Responsive Design**: Mobile-first layout optimized for ease of use.
- **Dark Mode**: Default dark theme with a sophisticated color palette.
- **Course Player**: Dedicated video player interface with lesson tracking and progress visualization.
- **Dashboard Widgets**:
  - Current course progress
  - Quick statistics (learning streak, test results)
  - Upcoming appointment cards
- **Navigation**: Fixed bottom navigation bar and intuitive internal routing between dashboard and player views.

## Tech Stack

- **React 19**: UI library for building component-based interfaces.
- **Tailwind CSS**: Utility-first CSS framework for rapid and responsive styling.
- **TypeScript**: Static typing for better code quality and developer experience.
- **Google Fonts**: Uses 'IBM Plex Sans Arabic' for Arabic text and 'Lexend' for English/Numerals.
- **Material Symbols**: Google's Material Symbols for scalable, consistent iconography.

## Project Structure

- **`index.html`**: Entry point with Tailwind configuration and font links.
- **`App.tsx`**: Main application component handling routing logic between Dashboard and Course Player.
- **`contexts/LanguageContext.tsx`**: Manages language state (`ar`/`en`) and direction (`rtl`/`ltr`).
- **`translations.ts`**: Dictionary containing all text strings for internationalization.
- **`components/`**:
  - `Header.tsx`: Top bar with user profile and language toggle.
  - `CoursePlayer.tsx`: Detailed video lesson view.
  - `CurrentCourseCard.tsx`: Widget displaying active course progress.
  - `BottomNav.tsx`: Main navigation bar.
  - `QuickStats.tsx`, `NextSessionCard.tsx`, etc.

## Usage

1.  **Language Toggle**: Click the language button (e.g., "English" or "عربي") in the top right of the header to switch languages. The layout will automatically mirror based on the selected language.
2.  **Navigate to Course**: Click "Continue Course" (or "متابعة الدورة") on the main dashboard card to open the Video Player.
3.  **Return to Dashboard**: Inside the Course Player, click the back arrow in the header to return to the main dashboard.
