import React, { useState } from 'react';
import { X, Lock, KeyRound, Check, CircleAlert, Eye, EyeOff } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface ChangePasswordModalProps {
  language: Language;
  currentSavedPassword: string;
  onSavePassword: (newPassword: string) => void;
  onClose: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  language,
  currentSavedPassword,
  onSavePassword,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [currentInput, setCurrentInput] = useState('');
  const [newInput, setNewInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (currentInput !== currentSavedPassword) {
      setErrorMsg(t.passwordCurrentIncorrect || 'Current password is incorrect.');
      return;
    }

    if (newInput.trim().length < 4) {
      setErrorMsg(t.passwordLengthError || 'Password must be at least 4 characters.');
      return;
    }

    if (newInput !== confirmInput) {
      setErrorMsg(t.passwordMismatchError || 'New passwords do not match.');
      return;
    }

    onSavePassword(newInput);
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
    >
      <div 
        id="change-password-modal"
        className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#FEF3D6] flex items-center justify-center text-[#FABE2C]">
              <KeyRound className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-black">
                {t.changePassword || 'Change Password'}
              </h3>
              <p className="text-[11px] text-stone-500 font-bold">
                {t.changePasswordSubtitle || 'Update your app PIN or password'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-6 flex flex-col items-center justify-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full border-2 border-black bg-[#E8F8F0] text-[#36B37E] flex items-center justify-center animate-bounce">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h4 className="text-sm font-black text-black">
              {t.passwordSuccessMsg || 'Password Changed Successfully!'}
            </h4>
            <p className="text-xs text-stone-500 font-bold">
              {isKh ? 'ពាក្យសម្ងាត់ថ្មីត្រូវបានរក្សាទុក' : 'New password is saved securely.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center justify-between">
                <span>{t.currentPasswordLabel || 'Current Password'}</span>
                <span className="text-[10px] text-stone-400 font-bold">
                  {t.defaultPasswordNotice || 'Default: 1234'}
                </span>
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  required
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  placeholder="••••"
                  className="w-full pl-3 pr-10 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black p-1"
                >
                  {showCurrent ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-black mb-1">
                {t.newPasswordLabel || 'New Password'}
              </label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  required
                  value={newInput}
                  onChange={(e) => setNewInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3 pr-10 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black p-1"
                >
                  {showNew ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-black mb-1">
                {t.confirmPasswordLabel || 'Confirm New Password'}
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  required
                  value={confirmInput}
                  onChange={(e) => setConfirmInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3 pr-10 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black p-1"
                >
                  {showConfirm ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
                {errorMsg}
              </p>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 text-xs font-black text-black bg-white hover:bg-stone-50 rounded-2xl border-2 border-black active:translate-y-0.5 transition-all"
              >
                {t.cancel || 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 text-xs font-black text-black bg-[#FABE2C] hover:bg-[#F5B51B] rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all"
              >
                {t.savePassword || 'Save'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
