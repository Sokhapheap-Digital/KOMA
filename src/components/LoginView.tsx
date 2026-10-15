import React, { useState, useRef, useEffect } from 'react';
import { Language, TelegramUser } from '../types';
import { Shield, Mail, Lock, ArrowRight, UserPlus, ChevronDown, Check, User } from 'lucide-react';
import { CambodiaFlag, EnglishFlag } from './FlagIcons';
import { KidMascot } from './KidMascot';

interface LoginViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLoginSuccess: (email: string, setPassword?: string, parentNameEn?: string, parentNameKh?: string) => void;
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
  onLoginSuccess,
  onTelegramLoginSuccess,
  onDemoLogin,
}) => {
  const [parentNameEn, setParentNameEn] = useState('');
  const [parentNameKh, setParentNameKh] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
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
    if (isCreatingAccount) return;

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
  }, [isCreatingAccount, isKh]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលអ៊ីមែល Gmail ឱ្យបានត្រឹមត្រូវ។' : 'Please enter a valid Gmail address.');
      setError(true);
      return;
    }

    if (isCreatingAccount) {
      if (!parentNameEn.trim() && !parentNameKh.trim()) {
        setErrorMsg(isKh ? 'សូមបញ្ចូលឈ្មោះរបស់អាណាព្យាបាល។' : 'Please enter parent’s name.');
        setError(true);
        return;
      }
      if (!password.trim()) {
        setErrorMsg(isKh ? 'សូមកំណត់ពាក្យសម្ងាត់សម្រាប់គណនីរបស់អ្នក។' : 'Please set a password for your new account.');
        setError(true);
        return;
      }
    }

    onLoginSuccess(
      cleanEmail,
      password.trim() || undefined,
      parentNameEn.trim() || undefined,
      parentNameKh.trim() || undefined
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF7EE] flex justify-center items-center p-4 selection:bg-[#FABE2C]/30">
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-black p-6 sm:p-7 shadow-lg flex flex-col justify-between relative overflow-hidden">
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
              className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF7EE] hover:bg-stone-100 border-2 border-black rounded-full shadow-xs active:translate-y-0.5 transition-all"
              aria-label="Select Language"
              aria-expanded={isLangOpen}
            >
              {isKh ? (
                <CambodiaFlag className="w-5 h-3.5 rounded-xs" />
              ) : (
                <EnglishFlag className="w-5 h-3.5 rounded-xs" />
              )}
              <ChevronDown
                className={`w-3 h-3 text-black stroke-[2.5] transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''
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
                  className={`w-full px-3 py-1.5 flex items-center justify-between text-left text-xs ${isKh ? 'bg-[#FABE2C]/20 font-black text-black' : 'text-stone-700 font-semibold hover:bg-stone-50'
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
                  className={`w-full px-3 py-1.5 flex items-center justify-between text-left text-xs ${!isKh ? 'bg-[#FABE2C]/20 font-black text-black' : 'text-stone-700 font-semibold hover:bg-stone-50'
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
        <div className="text-center mb-5 flex flex-col items-center">
          <div className="w-24 h-28 flex items-center justify-center mb-1">
            <KidMascot variant="boy" className="w-24 h-28" />
          </div>
          <div className="flex items-center justify-center mb-1">
            <img
              src="/koma-text.svg"
              alt="KOMA"
              className="h-8 w-auto object-contain select-none"
            />
          </div>
          <p className="text-[11px] font-black text-[#1E7B53] uppercase tracking-wider">
            {isKh ? 'កម្មវិធីតាមដានសុខភាពនិងការចាក់វ៉ាក់សាំងកុមារ' : 'Child Health & Vaccine Tracker'}
          </p>
          <p className="text-xs text-stone-500 font-bold mt-1 max-w-xs mx-auto leading-relaxed">
            {isCreatingAccount
              ? (isKh ? 'បង្កើតគណនីថ្មី និងកំណត់ពាក្យសម្ងាត់សម្រាប់កម្មវិធី' : 'Create account and set your app password')
              : (isKh ? 'ចូលគណនីរបស់អ្នក' : 'Log in to your account')}
          </p>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleAuth} className="space-y-3.5">
          {isCreatingAccount && (
            <>
              <div>
                <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-stone-700 stroke-[2.5]" />
                  {isKh ? 'ឈ្មោះអាណាព្យាបាល (ភាសាអង់គ្លេស)' : 'Parent Name (English)'}
                </label>
                <input
                  id="input-parent-name-en"
                  type="text"
                  value={parentNameEn}
                  onChange={(e) => {
                    setParentNameEn(e.target.value);
                    setError(false);
                  }}
                  placeholder="e.g. Sokha Chan"
                  className="w-full px-4 py-2.5 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black placeholder:text-stone-400 font-bold focus:outline-none focus:bg-white transition-all text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-stone-700 stroke-[2.5]" />
                  {isKh ? 'ឈ្មោះអាណាព្យាបាល (ភាសាខ្មែរ)' : 'Parent Name (Khmer)'}
                </label>
                <input
                  id="input-parent-name-kh"
                  type="text"
                  value={parentNameKh}
                  onChange={(e) => {
                    setParentNameKh(e.target.value);
                    setError(false);
                  }}
                  placeholder={isKh ? 'ឧទាហរណ៍៖ ចាន់ សុខា' : 'Ex. Chan Sokha'}
                  className="w-full px-4 py-2.5 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black placeholder:text-stone-400 font-bold focus:outline-none focus:bg-white transition-all text-xs"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-stone-700 stroke-[2.5]" />
              {isKh ? 'អ៊ីមែល' : 'Email Address'}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(false);
              }}
              placeholder="e.g. parent@gmail.com"
              className="w-full px-4 py-2.5 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black placeholder:text-stone-400 font-bold focus:outline-none focus:bg-white transition-all text-xs"
            />
          </div>

          {isCreatingAccount && (
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-stone-700 stroke-[2.5]" />
                {isKh ? 'កំណត់ពាក្យសម្ងាត់' : 'Set Password'}
              </label>
              <input
                type="password"
                required={isCreatingAccount}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black placeholder:text-stone-400 font-bold focus:outline-none focus:bg-white transition-all text-xs"
              />
            </div>
          )}

          {error && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2.5 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-[#FABE2C] hover:bg-[#F5B51B] text-black font-black rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-2 text-xs mt-1"
          >
            <span>{isCreatingAccount ? (isKh ? 'បង្កើតគណនី' : 'Create Account') : (isKh ? 'ចូលគណនី' : 'Log In')}</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </form>

        {!isCreatingAccount && (
          <div className="mt-4 text-center">
            <div className="flex items-center gap-3 mb-3 text-[10px] font-bold text-stone-400">
              <span className="h-px flex-1 bg-stone-200" />
              <span>{isKh ? 'ឬចូលតាម' : 'OR SIGN IN WITH'}</span>
              <span className="h-px flex-1 bg-stone-200" />
            </div>
            <div
              id="telegram-login-widget"
              className="flex justify-center min-h-10"
              aria-busy={isTelegramLoading}
            />
            {isTelegramLoading && (
              <p className="text-xs text-stone-500 mt-2">
                {isKh ? 'កំពុងផ្ទៀងផ្ទាត់ Telegram...' : 'Verifying Telegram sign-in...'}
              </p>
            )}
          </div>
        )}

        {/* Toggle between Login and Create Account */}
        <div className="mt-4 text-center space-y-2">
          <button
            type="button"
            onClick={() => {
              setIsCreatingAccount(!isCreatingAccount);
              setError(false);
            }}
            className="text-xs font-black text-black hover:underline transition-colors inline-flex items-center gap-1"
          >
            <UserPlus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>
              {isCreatingAccount
                ? (isKh ? 'មានគណនីរួចហើយ? ចូលគណនី' : 'Already have an account? Log In')
                : (isKh ? 'បង្កើតគណនីថ្មី' : "Don't have an account? Create Account")}
            </span>
          </button>

          <div>
            <button
              type="button"
              onClick={onDemoLogin}
              className="w-full py-2 px-3 bg-[#E8F8F0] hover:bg-[#DDF4E8] text-[#1E7B53] font-black rounded-xl border-2 border-black transition-all flex items-center justify-center gap-2 text-xs shadow-xs active:translate-y-0.5"
            >
              <span>{isKh ? '✨ សាកល្បងមើលគំរូ' : '✨ Try Demo Mode (Explore App)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
