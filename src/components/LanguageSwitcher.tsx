'use client';

import { useState, useRef, useEffect } from 'react';
import { useGame } from '@/context/GameContext';
import { LANGUAGE_NAMES, Language } from '@/types';

const languages: { code: Language; native: string; flag: string }[] = [
  { code: 'en', native: 'English', flag: '🇬🇧' },
  { code: 'hi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'bn', native: 'বাংলা', flag: '🇮🇳' },
  { code: 'mr', native: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', native: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', native: 'తెలుగు', flag: '🇮🇳' },
  { code: 'gu', native: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', native: 'മലയാളം', flag: '🇮🇳' },
];

export default function LanguageSwitcher() {
  const { state, dispatch } = useGame();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const current = languages.find(l => l.code === state.language) || languages[0];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 transition-all border border-white/20 min-w-[90px]"
      >
        <span>{current.flag}</span>
        <span className="truncate">{current.native}</span>
        <span className={`text-[8px] transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-44 sm:w-48 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl shadow-black/40 z-50 max-h-72 overflow-y-auto">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                dispatch({ type: 'SET_LANGUAGE', payload: lang.code });
                setIsOpen(false);
              }}
              className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 text-xs sm:text-sm transition-colors ${
                state.language === lang.code
                  ? 'bg-blue-600/30 text-blue-300 font-semibold'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              } ${lang.code === 'en' ? 'rounded-t-xl' : ''} ${
                lang.code === 'ml' ? 'rounded-b-xl' : ''
              }`}
            >
              <span className="text-base">{lang.flag}</span>
              <span>{lang.native}</span>
              {state.language === lang.code && (
                <span className="ml-auto text-blue-400 text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
