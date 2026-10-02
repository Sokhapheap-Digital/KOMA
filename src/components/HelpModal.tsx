import React from 'react';
import { X, Phone, AlertCircle, Info, HeartPulse } from 'lucide-react';
import { Language } from '../types';

interface HelpModalProps {
  language: Language;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ language, onClose }) => {
  const isKh = language === 'kh';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-stone-200 space-y-4 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-stone-900">
                {isKh ? 'ជំនួយ និងសង្គ្រោះបន្ទាន់' : 'Help & Support'}
              </h3>
              <p className="text-[11px] text-stone-500">
                {isKh ? 'លេខទូរស័ព្ទទាន់ហេតុការណ៍កម្ពុជា' : 'Cambodia Pediatric Hotlines'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hotlines List */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-stone-700 uppercase tracking-wider">
            {isKh ? 'លេខទូរស័ព្ទសង្គ្រោះបន្ទាន់កុមារ' : 'Emergency Hotlines'}
          </p>

          {/* Kantha Bopha */}
          <a
            href="tel:023428009"
            className="flex items-center justify-between p-3 rounded-2xl bg-rose-50/80 border border-rose-200 hover:bg-rose-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-xs">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-stone-900 block">
                  {isKh ? 'មន្ទីរពេទ្យគន្ធបុប្ផា' : 'Kantha Bopha Hospital'}
                </span>
                <span className="text-[11px] text-rose-600 font-mono font-bold">
                  023 428 009
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-rose-600 bg-white px-2.5 py-1 rounded-lg border border-rose-200 shadow-2xs group-hover:bg-rose-600 group-hover:text-white transition-colors">
              {isKh ? 'ហៅទូរស័ព្ទ' : 'Call'}
            </span>
          </a>

          {/* National Emergency 115 */}
          <a
            href="tel:115"
            className="flex items-center justify-between p-3 rounded-2xl bg-amber-50/80 border border-amber-200 hover:bg-amber-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-stone-900 block">
                  {isKh ? 'សង្គ្រោះបន្ទាន់ជាតិ' : 'National Emergency hotline'}
                </span>
                <span className="text-[11px] text-amber-700 font-mono font-bold">
                  115 / 119
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-amber-700 bg-white px-2.5 py-1 rounded-lg border border-amber-200 shadow-2xs group-hover:bg-amber-600 group-hover:text-white transition-colors">
              {isKh ? 'ហៅទូរស័ព្ទ' : 'Call'}
            </span>
          </a>

          {/* National Pediatric Hospital */}
          <a
            href="tel:023880475"
            className="flex items-center justify-between p-3 rounded-2xl bg-blue-50/80 border border-blue-200 hover:bg-blue-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow-xs">
                <HeartPulse className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-stone-900 block">
                  {isKh ? 'មន្ទីរពេទ្យកុមារជាតិ' : 'National Pediatric Hospital'}
                </span>
                <span className="text-[11px] text-blue-700 font-mono font-bold">
                  023 880 475
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-blue-700 bg-white px-2.5 py-1 rounded-lg border border-blue-200 shadow-2xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
              {isKh ? 'ហៅទូរស័ព្ទ' : 'Call'}
            </span>
          </a>
        </div>

        {/* Quick Help Guide */}
        <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200 flex items-start gap-2.5 text-xs text-stone-600">
          <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            {isKh
              ? 'កម្មវិធី KOMA ជួយតាមដានការចាក់ថ្នាំបង្ការ និងការលូតលាស់របស់កុមារស្របតាមប្រតិទិនក្រសួងសុខាភិបាលកម្ពុជា។'
              : 'KOMA helps track child vaccinations and growth stages compliant with Cambodia MOH guidelines.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors"
        >
          {isKh ? 'យល់ព្រម' : 'Done'}
        </button>
      </div>
    </div>
  );
};
