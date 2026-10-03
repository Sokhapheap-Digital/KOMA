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
import { KidAvatarFace } from './KidMascot';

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
        {/* Backdrop overlay */}
        <div
          className="absolute inset-0 pointer-events-auto"
          onClick={onClose}
          aria-label="Close menu"
        />

        {/* Slide-out Drawer Panel with 2px black border */}
        <div className="absolute inset-y-0 left-0 w-[82%] max-w-[320px] bg-[#FAF7EE] text-black shadow-2xl flex flex-col pointer-events-auto border-r-2 border-black animate-in slide-in-from-left duration-300 select-none">
          
          {/* Top Section */}
          <div className="pt-6 px-5 pb-3">
            <div className="flex items-center justify-between mb-3">
              <button
                id="drawer-btn-exit"
                type="button"
                onClick={onClose}
                className="p-2 -ml-2 text-black bg-white hover:bg-stone-100 border-2 border-black rounded-full transition-all flex items-center justify-center active:translate-y-0.5 shadow-xs"
                title={isKh ? 'ចាកចេញពីម៉ឺនុយ' : 'Exit menu'}
                aria-label="Exit menu"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Circle Avatar */}
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-black shadow-xs bg-[#5CB8E4] flex items-center justify-center">
              {parent.photoUrl ? (
                <img
                  src={parent.photoUrl}
                  alt={parent.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <KidAvatarFace className="w-14 h-14" bg="#5CB8E4" />
              )}
            </div>

            {/* User Name */}
            <h2 className="text-lg font-black text-black tracking-tight mt-3 leading-tight">
              {parent.name || 'Parent User'}
            </h2>
            <p className="text-xs text-stone-500 font-semibold">{parent.email || 'parent@gmail.com'}</p>
          </div>

          <div className="border-t-2 border-black/10 mx-5 my-1" />

          {/* Menu Items with 2px black border pills/cards */}
          <div className="py-2 px-4 space-y-2 flex-1 overflow-y-auto">
            {/* 1. Edit Profile */}
            <button
              id="drawer-item-profile"
              type="button"
              onClick={() => {
                onClose();
                onEditProfile();
              }}
              className="w-full py-2.5 px-3 flex items-center justify-between bg-white hover:bg-stone-50 text-black border-2 border-black rounded-2xl transition-all shadow-xs active:translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-xl bg-[#E8F8F0] border border-black text-[#36B37E]">
                  <User className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-xs font-black">
                  {isKh ? 'កែប្រែព័ត៌មានឪពុកម្តាយ' : 'Edit Profile'}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-black stroke-[2.5]" />
            </button>

            {/* 2. Change Password */}
            <button
              id="drawer-item-password"
              type="button"
              onClick={() => {
                onClose();
                onOpenChangePassword();
              }}
              className="w-full py-2.5 px-3 flex items-center justify-between bg-white hover:bg-stone-50 text-black border-2 border-black rounded-2xl transition-all shadow-xs active:translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-xl bg-[#FEF3D6] border border-black text-[#FABE2C]">
                  <KeyRound className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-xs font-black">
                  {isKh ? 'ប្តូរពាក្យសម្ងាត់' : 'Change Password'}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-black stroke-[2.5]" />
            </button>

            {/* 3. Help & Support */}
            <button
              id="drawer-item-help"
              type="button"
              onClick={() => {
                onClose();
                onOpenHelp();
              }}
              className="w-full py-2.5 px-3 flex items-center justify-between bg-white hover:bg-stone-50 text-black border-2 border-black rounded-2xl transition-all shadow-xs active:translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-xl bg-[#EBF5FC] border border-black text-[#4AAEE8]">
                  <HelpCircle className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-xs font-black">
                  {isKh ? 'ជំនួយ & លេខសង្គ្រោះ' : 'Help & Hotlines'}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-black stroke-[2.5]" />
            </button>
          </div>

          {/* Bottom Logout Button */}
          <div className="p-4 border-t-2 border-black/10">
            <button
              id="drawer-btn-logout"
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="w-full py-3 px-3 flex items-center justify-center gap-2 bg-[#FDF0ED] hover:bg-[#FCE3DD] text-[#EE6748] border-2 border-black rounded-2xl font-black text-xs transition-all shadow-xs active:translate-y-0.5"
            >
              <LogOut className="w-4 h-4 stroke-[2.5]" />
              <span>{isKh ? 'ចាកចេញពីគណនី (Log Out)' : 'Log Out'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
