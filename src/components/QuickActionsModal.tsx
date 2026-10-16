import React from 'react';
import { ShieldCheck, Scale, BookOpen, X, PhoneCall } from 'lucide-react';
import { Child, Language, getChildName } from '../types';

interface QuickActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeChild: Child;
  language: Language;
  onRecordVaccine: () => void;
  onRecordGrowth: () => void;
  onOpenBooklet: () => void;
  onAddChild?: () => void;
  onEmergencyHotline?: () => void;
}

export const QuickActionsModal: React.FC<QuickActionsModalProps> = ({
  isOpen,
  onClose,
  activeChild,
  language,
  onRecordVaccine,
  onRecordGrowth,
  onOpenBooklet,
  onAddChild,
  onEmergencyHotline,
}) => {
  if (!isOpen) return null;

  const isKh = language === 'kh';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} aria-label="Close" />

      {/* Bottom Sheet Card matching Image 4 */}
      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl bg-white border-t-2 border-x-2 border-black rounded-t-[32px] p-5 pb-6 shadow-2xl z-10 animate-in slide-in-from-bottom duration-250 select-none">
        {/* Handle Bar */}
        <div className="w-12 h-1.5 bg-stone-300 rounded-full mx-auto mb-3.5" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-black text-black leading-tight">
              {isKh ? 'សកម្មភាពរហ័ស (Quick Actions)' : 'Quick Actions'}
            </h3>
            <p className="text-xs text-stone-500 font-medium mt-0.5">
              {isKh ? `កត់ត្រាសុខភាពសម្រាប់ ${getChildName(activeChild, language)}` : 'Record child health milestones'}
            </p>
          </div>

          {/* X Button to Exit */}
          <button
            type="button"
            onClick={onClose}
            aria-label={isKh ? 'បិទ' : 'Close'}
            className="w-9 h-9 rounded-full bg-[#FABE2C] hover:bg-[#F2AE1C] border-2 border-black flex items-center justify-center text-black shadow-xs active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <X className="w-5 h-5 stroke-[2.8]" />
          </button>
        </div>

        {/* 2x2 Grid of Actions */}
        <div className="grid grid-cols-2 gap-3">
          {/* 1. Record Vaccine */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onRecordVaccine();
            }}
            className="p-3 bg-white border-2 border-black rounded-2xl flex items-center gap-3 text-left hover:bg-stone-50 active:translate-y-0.5 transition-all shadow-xs cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl border-2 border-black bg-[#E8F8F0] text-[#1E7B53] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-black leading-tight">
                {isKh ? 'កំណត់ត្រាវ៉ាក់សាំង' : 'Record Vaccine'}
              </p>
              <p className="text-[10px] text-stone-500 font-semibold leading-tight mt-1 truncate">
                {isKh ? 'ចាក់ដូស & ពេទ្យ' : 'Log dose & hospital'}
              </p>
            </div>
          </button>

          {/* 2. Record Growth */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onRecordGrowth();
            }}
            className="p-3 bg-white border-2 border-black rounded-2xl flex items-center gap-3 text-left hover:bg-stone-50 active:translate-y-0.5 transition-all shadow-xs cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl border-2 border-black bg-[#FEF3D6] text-[#B45309] flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-black leading-tight">
                {isKh ? 'កំណត់ត្រាលូតលាស់' : 'Record Growth'}
              </p>
              <p className="text-[10px] text-stone-500 font-semibold leading-tight mt-1 truncate">
                {isKh ? 'ទម្ងន់ & កម្ពស់' : 'Weight & Height'}
              </p>
            </div>
          </button>

          {/* 3. Health Booklet */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooklet();
            }}
            className="p-3 bg-white border-2 border-black rounded-2xl flex items-center gap-3 text-left hover:bg-stone-50 active:translate-y-0.5 transition-all shadow-xs cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl border-2 border-black bg-[#EBF5FC] text-[#0284C7] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-black leading-tight">
                {isKh ? 'សៀវភៅលឿង' : 'Health Booklet'}
              </p>
              <p className="text-[10px] text-stone-500 font-semibold leading-tight mt-1 truncate">
                {isKh ? 'ក្រសួងសុខាភិបាល' : 'Cambodian MOH book'}
              </p>
            </div>
          </button>

          {/* 4. Emergency Hotline */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onEmergencyHotline?.();
            }}
            className="p-3 bg-white border-2 border-black rounded-2xl flex items-center gap-3 text-left hover:bg-stone-50 active:translate-y-0.5 transition-all shadow-xs cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl border-2 border-black bg-[#FDF0ED] text-[#EE6748] flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-black leading-tight">
                {isKh ? 'ខ្សែទូរស័ព្ទបន្ទាន់' : 'Emergency Hotline'}
              </p>
              <p className="text-[10px] text-stone-500 font-semibold leading-tight mt-1 truncate">
                {isKh ? '១១៩ / គន្ធបុប្ផា / កុមារជាតិ' : '119 / Kids Hospitals'}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
