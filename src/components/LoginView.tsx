import React, { useState, useRef, useEffect } from 'react';
import { Language, TelegramUser } from '../types';
import { Shield, ChevronDown, Check } from 'lucide-react';
import { CambodiaFlag, EnglishFlag } from './FlagIcons';
import { KidMascot } from './KidMascot';

interface LoginViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLoginSuccess?: (email: string, setPassword?: string, parentNameEn?: string, parentNameKh?: string) => void;
  onTelegramLoginSuccess: (user: TelegramUser) => void;
  onDemoLogin: () => void;
}

declare global {
  interface Window {
    onTelegramAuth?: (user: TelegramUser) => void;
  }
}

export const LoginView: React.FC<LoginViewProps> = ({
  language,
  onLanguageChange,
  onTelegramLoginSuccess,
  onDemoLogin,
}) => {
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isTelegramLoading, setIsTelegramLoading] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const telegramLoginRef = useRef(onTelegramLoginSuccess);
  telegramLoginRef.current = onTelegramLoginSuccess;
  const isKh = language === 'kh';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    if (isLangOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isLangOpen]);

  useEffect(() => {
    const handleTelegramAuth = async (telegramUser: TelegramUser) => {
      setError(false);
      setIsTelegramLoading(true);
      try {
        const response = await fetch('/api/telegram-auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(telegramUser),
        });
        const result: { user?: TelegramUser; error?: string } = await response.json();
        if (!response.ok || !result.user) {
          throw new Error(result.error || 'Telegram sign-in could not be verified.');
        }
        telegramLoginRef.current(result.user);
      } catch (error) {
        console.error('Telegram sign-in failed:', error);
        setErrorMsg(isKh
          ? 'មិនអាចផ្ទៀងផ្ទាត់ការចូលតាម Telegram បានទេ។ សូមព្យាយាមម្ដងទៀត។'
          : 'Could not verify Telegram sign-in. Please try again.');
        setError(true);
      } finally {
        setIsTelegramLoading(false);
      }
    };

    window.onTelegramAuth = handleTelegramAuth;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.setAttribute('data-telegram-login', 'koma_login_bot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '20');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    script.setAttribute('data-request-access', 'write');
    script.onerror = () => {
      setErrorMsg(isKh
        ? 'មិនអាចផ្ទុកប៊ូតុង Telegram បានទេ។'
        : 'Could not load the Telegram sign-in button.');
      setError(true);
    };

    const widgetContainer = document.getElementById('telegram-login-widget');
    widgetContainer?.replaceChildren(script);

    return () => {
      if (window.onTelegramAuth === handleTelegramAuth) {
        delete window.onTelegramAuth;
      }
      script.remove();
    };
  }, [isKh]);

  return (
    <div className="h-full w-full bg-[#FAF7EE] flex justify-center items-center p-4 selection:bg-[#FABE2C]/30 overflow-y-auto">
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-black p-6 sm:p-7 shadow-lg flex flex-col justify-between relative overflow-hidden my-auto">
        {/* Top Header & Language Toggle */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-1.5 text-xs font-black text-[#1E7B53] bg-[#E8F8F0] px-3 py-1 rounded-full border border-[#36B37E]">
            <Shield className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{isKh ? 'សុវត្ថិភាពទិន្នន័យ' : 'Secure & Private'}</span>
          </div>

          <div ref={langRef} className="relative">
            <button
              id="login-lang-dropdown"
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF7EE] hover:bg-stone-100 border-2 border-black rounded-full shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
              aria-label="Select Language"
              aria-expanded={isLangOpen}
            >
              {isKh ? (
                <CambodiaFlag className="w-5 h-3.5 rounded-xs" />
              ) : (
                <EnglishFlag className="w-5 h-3.5 rounded-xs" />
              )}
              <ChevronDown
                className={`w-3 h-3 text-black stroke-[2.5] transition-transform duration-200 ${
                  isLangOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 top-full mt-2 w-36 bg-white rounded-2xl shadow-xl border-2 border-black py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                <button
                  id="login-dropdown-lang-kh"
                  type="button"
                  onClick={() => {
                    onLanguageChange('kh');
                    setIsLangOpen(false);
                  }}
                  className={`w-full px-3 py-1.5 flex items-center justify-between text-left text-xs cursor-pointer ${
                    isKh
                      ? 'bg-[#FABE2C]/20 font-black text-black'
                      : 'text-stone-700 font-semibold hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CambodiaFlag className="w-5 h-3.5 rounded-xs" />
                    <span>ភាសាខ្មែរ</span>
                  </div>
                  {isKh && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                </button>

                <button
                  id="login-dropdown-lang-en"
                  type="button"
                  onClick={() => {
                    onLanguageChange('en');
                    setIsLangOpen(false);
                  }}
                  className={`w-full px-3 py-1.5 flex items-center justify-between text-left text-xs cursor-pointer ${
                    !isKh
                      ? 'bg-[#FABE2C]/20 font-black text-black'
                      : 'text-stone-700 font-semibold hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <EnglishFlag className="w-5 h-3.5 rounded-xs" />
                    <span>English</span>
                  </div>
                  {!isKh && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mascot & Brand Title */}
        <div className="text-center mb-6 flex flex-col items-center">
          <div className="w-28 h-36 flex items-center justify-center mb-1">
            <KidMascot variant="boy" className="w-28 h-36" action="welcome-sign" language={language} />
          </div>
          <div className="flex items-center justify-center mb-1">
            <img
              src="/koma-uploaded.png"
              alt="KOMA"
              className="h-8 w-auto object-contain select-none"
            />
          </div>
          <p className="text-[11px] font-black text-[#1E7B53] uppercase tracking-wider">
            {isKh ? 'កម្មវិធីតាមដានសុខភាពនិងការចាក់វ៉ាក់សាំងកុមារ' : 'Child Health & Vaccine Tracker'}
          </p>
        </div>

        {/* Actions: Sign up with Telegram & Test Demo */}
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-xs font-bold text-stone-500 mb-2.5">
              {isKh ? 'ចូលគណនីតាមរយៈ Telegram របស់អ្នក' : 'Sign in with your Telegram'}
            </p>
            <div
              id="telegram-login-widget"
              className="inline-flex justify-center items-center min-h-10 rounded-[20px] overflow-hidden bg-transparent"
              aria-busy={isTelegramLoading}
            />
            {isTelegramLoading && (
              <p className="text-xs text-stone-500 mt-2 font-bold">
                {isKh ? 'កំពុងផ្ទៀងផ្ទាត់ Telegram...' : 'Verifying Telegram sign-in...'}
              </p>
            )}
          </div>

          {error && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2.5 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          {/* Divider between Telegram Sign In and Demo */}
          <div className="flex items-center gap-3 py-1">
            <span className="h-0.5 flex-1 bg-stone-200 rounded-full" />
            <span className="text-[10px] font-black uppercase text-stone-400 tracking-wider">
              {isKh ? 'ឬ' : 'OR'}
            </span>
            <span className="h-0.5 flex-1 bg-stone-200 rounded-full" />
          </div>

          <div className="text-center">
            <p className="text-xs font-bold text-stone-500 mb-2.5">
              {isKh ? 'សាកល្បងមើលគំរូកម្មវិធីរបស់យើង' : 'Try out our app demo'}
            </p>
            <button
              type="button"
              onClick={onDemoLogin}
              className="w-full py-2.5 px-3 bg-[#E8F8F0] hover:bg-[#DDF4E8] text-[#1E7B53] font-black rounded-xl border-2 border-black transition-all flex items-center justify-center gap-2 text-xs shadow-xs active:translate-y-0.5 cursor-pointer"
            >
              <span>{isKh ? '✨ កម្មវិធីគំរូ KOMA' : '✨ KOMA Demo'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
