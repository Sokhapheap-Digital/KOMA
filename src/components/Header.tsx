import React, { useState, useRef, useEffect } from 'react';
import { Menu, ChevronDown, Check } from 'lucide-react';
import { Language } from '../types';
import { CambodiaFlag, EnglishFlag } from './FlagIcons';

interface HeaderProps {
  language?: Language;
  onLanguageChange?: (lang: Language) => void;
  titleBadge?: string;
  onOpenMenu?: () => void;
  activeTab?: string;
  parent?: any;
  activeChild?: any;
  onAddNewChild?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language = 'en',
  onLanguageChange,
  onOpenMenu,
}) => {
  const isKh = language === 'kh';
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
    <header className="shrink-0 w-full bg-[#FAFAF5] border-b border-stone-300 sticky top-0 z-30 select-none pt-[env(safe-area-inset-top)]">
      <div className="relative flex items-center justify-between px-4 py-2.5 min-h-[58px]">
        {/* Left Side: Hamburger Menu Button */}
        <div className="flex items-center">
          {onOpenMenu && (
            <button
              id="header-btn-menu"
              type="button"
              onClick={onOpenMenu}
              className="w-10 h-10 bg-white hover:bg-stone-50 border-2 border-stone-400 rounded-full shadow-xs active:translate-y-0.5 text-black flex items-center justify-center transition-all cursor-pointer"
              aria-label={isKh ? 'ម៉ឺនុយ' : 'Menu'}
            >
              <Menu className="w-5 h-5 stroke-[2.5]" />
            </button>
          )}
        </div>

        {/* Center: Prominently Visible KOMA Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none">
          <img
            src="/logo.png"
            alt="KOMA Logo"
            className="w-8 h-8 object-contain shrink-0"
          />
          <img
            src="/koma-text.svg"
            alt="KOMA"
            className="h-6 w-auto object-contain"
          />
        </div>

        {/* Right Side: Language Dropdown between Cambodia & English flags */}
        <div className="flex items-center">
          {onLanguageChange && (
            <div ref={dropdownRef} className="relative">
              {/* Active Flag Button with Chevron */}
              <button
                id="header-lang-dropdown-trigger"
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-stone-50 border-2 border-stone-400 rounded-full shadow-xs transition-all active:scale-95 cursor-pointer"
                aria-label="Select Language"
                aria-expanded={isDropdownOpen}
              >
                {isKh ? (
                  <CambodiaFlag className="w-5 h-3.5 rounded-xs" />
                ) : (
                  <EnglishFlag className="w-5 h-3.5 rounded-xs" />
                )}
                <ChevronDown
                  className={`w-3.5 h-3.5 text-black stroke-[2.5] transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Options */}
              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 bg-white rounded-2xl shadow-xl border-2 border-stone-300 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {/* Cambodia Option */}
                  <button
                    id="dropdown-lang-kh"
                    type="button"
                    onClick={() => {
                      onLanguageChange('kh');
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isKh
                        ? 'bg-[#FABE2C]/25 text-black font-black'
                        : 'text-stone-700 hover:bg-stone-50 font-bold'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <CambodiaFlag className="w-5 h-3.5 rounded-xs" />
                      <span className="text-xs">ភាសាខ្មែរ</span>
                    </div>
                    {isKh && (
                      <Check className="w-4 h-4 text-black stroke-[3]" />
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
                    className={`w-full px-3 py-2 flex items-center justify-between text-left transition-colors cursor-pointer ${
                      !isKh
                        ? 'bg-[#FABE2C]/25 text-black font-black'
                        : 'text-stone-700 hover:bg-stone-50 font-bold'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <EnglishFlag className="w-5 h-3.5 rounded-xs" />
                      <span className="text-xs">English</span>
                    </div>
                    {!isKh && (
                      <Check className="w-4 h-4 text-black stroke-[3]" />
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
