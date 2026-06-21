'use client';

import Link from 'next/link';
import { useGame } from '@/context/GameContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { state } = useGame();
  const isHindi = state.language !== 'en';

  return (
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="text-xl sm:text-2xl">🛡️</span>
            <div className="hidden xs:block">
              <h1 className="text-sm sm:text-base font-bold text-white leading-tight truncate max-w-[200px] sm:max-w-none">
                {isHindi ? 'डिजिटल अरेस्ट जागरूकता' : 'Digital Arrest Awareness'}
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-400 leading-tight">
                {isHindi ? 'साइबर सुरक्षा सिम्युलेटर' : 'Cyber Safety Simulator'}
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className="px-2 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            >
              {isHindi ? 'होम' : 'Home'}
            </Link>
            <Link
              href="/resources"
              className="px-2 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            >
              {isHindi ? 'संसाधन' : 'Resources'}
            </Link>
            <LanguageSwitcher />
          </nav>
        </div>
      </div>
    </header>
  );
}
