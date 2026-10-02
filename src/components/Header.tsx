import React, { useState, useRef, useEffect } from 'react';
import { Menu, ChevronDown, Check } from 'lucide-react';
import { Language } from '../types';
import { CambodiaFlag, EnglishFlag } from './FlagIcons';

interface HeaderProps {
  language?: Language;
  onLanguageChange?: (lang: Language) => void;
  titleBadge?: string;
  onOpenMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language = 'en',
  onLanguageChange,
  titleBadge,
  onOpenMenu,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <header className="w-full bg-white border-b border-stone-200 sticky top-0 z-30 shadow-xs">
      {/* Header bar with Hamburger on top-left, Centered Logo, and Flag Language Dropdown on top-right */}
      <div className="relative flex items-center justify-center px-4 py-2.5 min-h-[52px]">
        {/* Hamburger Menu on top-left */}
        {onOpenMenu && (
          <button
            id="btn-hamburger-menu"
            type="button"
            onClick={onOpenMenu}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Settings Menu"
          >
            <Menu className="w-6 h-6 stroke-[2.2]" />
          </button>
        )}

        {/* Centered Logo & Brand */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="KOMA Logo"
            className="w-9 h-9 object-contain select-none shrink-0"
          />
          <div>
            <div className="flex items-center">
              <img
                src="/koma-text.svg"
                alt="KOMA"
                className="h-6 w-auto object-contain select-none"
              />
            </div>
            {titleBadge && (
              <p className="text-[10px] text-stone-500 font-medium leading-tight truncate mt-0.5 text-center">
                {titleBadge}
              </p>
            )}
          </div>
        </div>

        {/* Language Dropdown on the top-right */}
        {onLanguageChange && (
          <div ref={dropdownRef} className="absolute right-3 top-1/2 -translate-y-1/2">
            {/* Active Flag Button with Dropdown Chevron */}
            <button
              id="header-lang-dropdown-trigger"
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1.5 p-1.5 pr-2 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl shadow-2xs transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Select Language"
              aria-expanded={isDropdownOpen}
            >
              {language === 'kh' ? (
                <CambodiaFlag className="w-6 h-4 rounded-xs shadow-2xs" />
              ) : (
                <EnglishFlag className="w-6 h-4 rounded-xs shadow-2xs" />
              )}
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180 text-stone-800' : ''
                }`}
              />
            </button>

            {/* Dropdown Options */}
            {isDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-2xl shadow-xl border border-stone-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                {/* Cambodia Option */}
                <button
                  id="dropdown-lang-kh"
                  type="button"
                  onClick={() => {
                    onLanguageChange('kh');
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 flex items-center justify-between text-left transition-colors ${
                    language === 'kh'
                      ? 'bg-emerald-50/80 text-emerald-900 font-bold'
                      : 'text-stone-700 hover:bg-stone-50 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <CambodiaFlag className="w-6 h-4 rounded-xs shadow-2xs" />
                    <span className="text-xs">ភាសាខ្មែរ</span>
                  </div>
                  {language === 'kh' && (
                    <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                  )}
                </button>

                {/* English Option */}
                <button
                  id="dropdown-lang-en"
                  type="button"
                  onClick={() => {
                    onLanguageChange('en');
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 flex items-center justify-between text-left transition-colors ${
                    language === 'en'
                      ? 'bg-emerald-50/80 text-emerald-900 font-bold'
                      : 'text-stone-700 hover:bg-stone-50 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <EnglishFlag className="w-6 h-4 rounded-xs shadow-2xs" />
                    <span className="text-xs">English</span>
                  </div>
                  {language === 'en' && (
                    <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
