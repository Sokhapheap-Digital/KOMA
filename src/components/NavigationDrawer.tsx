import React from 'react';
import { 
  ArrowLeft,
  User,
  KeyRound,
  HelpCircle,
  LogOut,
  ChevronRight 
} from 'lucide-react';
import { Language, ParentProfile } from '../types';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  parent: ParentProfile;
  language: Language;
  onEditProfile: () => void;
  onOpenChangePassword: () => void;
  onOpenHelp: () => void;
  onLogout: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  parent,
  language,
  onEditProfile,
  onOpenChangePassword,
  onOpenHelp,
  onLogout,
}) => {
  if (!isOpen) return null;

  const isKh = language === 'kh';

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full relative overflow-hidden pointer-events-none">
        {/* Backdrop overlay - tap right dimmed area to dismiss */}
        <div
          className="absolute inset-0 pointer-events-auto"
          onClick={onClose}
          aria-label="Close menu"
        />

        {/* Slide-out Drawer Panel (White Theme) */}
        <div className="absolute inset-y-0 left-0 w-[80%] max-w-[320px] bg-white text-stone-900 shadow-2xl flex flex-col pointer-events-auto border-r border-stone-200 animate-in slide-in-from-left duration-300 select-none">
          
          {/* Top Section with Exit Arrow & Profile */}
          <div className="pt-6 px-6 pb-2">
            {/* Arrow that gets out from menu bar */}
            <div className="flex items-center justify-between mb-3">
              <button
                id="drawer-btn-exit"
                type="button"
                onClick={onClose}
                className="p-2 -ml-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-full transition-colors flex items-center justify-center group"
                title={isKh ? 'ចាកចេញពីម៉ឺនុយ' : 'Exit menu'}
                aria-label="Exit menu"
              >
                <ArrowLeft className="w-6 h-6 stroke-[2.2] group-hover:-translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Circle Avatar */}
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-stone-200 shadow-sm bg-stone-100">
              <img
                src={parent.photoUrl || '/soucheav-avatar.png'}
                alt={parent.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/soucheav-avatar.png';
                }}
              />
            </div>

            {/* User Name */}
            <h2 className="text-[20px] font-bold text-stone-900 tracking-tight mt-3.5 leading-tight">
              {parent.name || 'Sokha Chan'}
            </h2>
          </div>

          {/* Divider Line */}
          <div className="border-t border-stone-200 mt-4 mb-2" />

          {/* Menu Items */}
          <div className="py-1 px-3 space-y-1 flex-1 overflow-y-auto">
            
            {/* 1. Edit Profile */}
            <button
              id="drawer-item-profile"
              type="button"
              onClick={() => {
                onClose();
                onEditProfile();
              }}
              className="w-full py-3 px-3 flex items-center justify-between text-left text-stone-800 hover:text-stone-950 hover:bg-stone-100/80 rounded-2xl transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                  <User className="w-4.5 h-4.5 stroke-[2]" />
                </div>
                <span className="text-[14px] font-semibold tracking-tight">
                  {isKh ? 'កែប្រែព័ត៌មាន (Edit Profile)' : 'Edit Profile'}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* 2. Change Password */}
            <button
              id="drawer-item-password"
              type="button"
              onClick={() => {
                onClose();
                onOpenChangePassword();
              }}
              className="w-full py-3 px-3 flex items-center justify-between text-left text-stone-800 hover:text-stone-950 hover:bg-stone-100/80 rounded-2xl transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-100 transition-colors">
                  <KeyRound className="w-4.5 h-4.5 stroke-[2]" />
                </div>
                <span className="text-[14px] font-semibold tracking-tight">
                  {isKh ? 'ប្តូរពាក្យសម្ងាត់ (Change Password)' : 'Change Password'}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* 3. Help & Support */}
            <button
              id="drawer-item-help"
              type="button"
              onClick={() => {
                onClose();
                onOpenHelp();
              }}
              className="w-full py-3 px-3 flex items-center justify-between text-left text-stone-800 hover:text-stone-950 hover:bg-stone-100/80 rounded-2xl transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-sky-50 text-sky-700 group-hover:bg-sky-100 transition-colors">
                  <HelpCircle className="w-4.5 h-4.5 stroke-[2]" />
                </div>
                <span className="text-[14px] font-semibold tracking-tight">
                  {isKh ? 'ជំនួយ (Help)' : 'Help'}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* Divider Line */}
          <div className="border-t border-stone-200 my-2" />

          {/* 4. Log Out */}
          <div className="px-3 pb-6">
            <button
              id="drawer-item-logout"
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="w-full py-3.5 px-3 flex items-center justify-between text-left text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-2xl transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-100 transition-colors">
                  <LogOut className="w-4.5 h-4.5 stroke-[2]" />
                </div>
                <span className="text-[14px] font-semibold tracking-tight">
                  {isKh ? 'ចាកចេញ (Log Out)' : 'Log Out'}
                </span>
              </div>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
