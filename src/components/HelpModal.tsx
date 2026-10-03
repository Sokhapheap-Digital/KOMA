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
      <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border-2 border-black space-y-3.5 animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#EBF5FC] text-[#4AAEE8] flex items-center justify-center">
              <HeartPulse className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-black text-sm text-black">
                {isKh ? 'ជំនួយ និងសង្គ្រោះបន្ទាន់' : 'Help & Support'}
              </h3>
              <p className="text-[11px] text-stone-500 font-bold">
                {isKh ? 'លេខទូរស័ព្ទទាន់ហេតុការណ៍កម្ពុជា' : 'Cambodia Pediatric Hotlines'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Hotlines List */}
        <div className="space-y-2">
          <p className="text-xs font-black text-black uppercase tracking-wider">
            {isKh ? 'លេខទូរស័ព្ទសង្គ្រោះបន្ទាន់កុមារ' : 'Emergency Hotlines'}
          </p>

          {/* Kantha Bopha */}
          <a
            href="tel:023428009"
            className="flex items-center justify-between p-2.5 rounded-2xl bg-white border-2 border-black hover:bg-stone-50 transition-all shadow-xs active:translate-y-0.5 group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#EE6748] text-white border border-black flex items-center justify-center">
                <Phone className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs font-black text-black block leading-tight">
                  {isKh ? 'មន្ទីរពេទ្យគន្ធបុប្ផា' : 'Kantha Bopha Hospital'}
                </span>
                <span className="text-[11px] text-[#EE6748] font-bold">
                  023 428 009
                </span>
              </div>
            </div>
            <span className="text-[10px] font-black text-black bg-[#FAF7EE] px-2.5 py-1 rounded-full border border-black group-hover:bg-[#FABE2C]">
              {isKh ? 'ហៅ' : 'Call'}
            </span>
          </a>

          {/* National Emergency 115 */}
          <a
            href="tel:115"
            className="flex items-center justify-between p-2.5 rounded-2xl bg-white border-2 border-black hover:bg-stone-50 transition-all shadow-xs active:translate-y-0.5 group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#FABE2C] text-black border border-black flex items-center justify-center">
                <AlertCircle className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs font-black text-black block leading-tight">
                  {isKh ? 'សង្គ្រោះបន្ទាន់ជាតិ' : 'National Emergency'}
                </span>
                <span className="text-[11px] text-stone-700 font-bold">
                  115 / 119
                </span>
              </div>
            </div>
            <span className="text-[10px] font-black text-black bg-[#FAF7EE] px-2.5 py-1 rounded-full border border-black group-hover:bg-[#FABE2C]">
              {isKh ? 'ហៅ' : 'Call'}
            </span>
          </a>

          {/* National Pediatric Hospital */}
          <a
            href="tel:023880475"
            className="flex items-center justify-between p-2.5 rounded-2xl bg-white border-2 border-black hover:bg-stone-50 transition-all shadow-xs active:translate-y-0.5 group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#4AAEE8] text-white border border-black flex items-center justify-center">
                <HeartPulse className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs font-black text-black block leading-tight">
                  {isKh ? 'មន្ទីរពេទ្យកុមារជាតិ' : 'National Pediatric Hospital'}
                </span>
                <span className="text-[11px] text-[#1D79AD] font-bold">
                  023 880 475
                </span>
              </div>
            </div>
            <span className="text-[10px] font-black text-black bg-[#FAF7EE] px-2.5 py-1 rounded-full border border-black group-hover:bg-[#FABE2C]">
              {isKh ? 'ហៅ' : 'Call'}
            </span>
          </a>
        </div>

        {/* Quick Help Guide */}
        <div className="p-3 bg-[#FAF7EE] rounded-2xl border-2 border-black flex items-start gap-2 text-xs text-stone-700 font-semibold">
          <Info className="w-4 h-4 text-black stroke-[2.5] shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            {isKh
              ? 'កម្មវិធី KOMA ជួយតាមដានការចាក់ថ្នាំបង្ការ និងការលូតលាស់របស់កុមារស្របតាមប្រតិទិនក្រសួងសុខាភិបាលកម្ពុជា។'
              : 'KOMA tracks child vaccinations and growth stages compliant with Cambodia MOH guidelines.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 bg-[#FABE2C] hover:bg-[#F5B51B] text-black rounded-2xl text-xs font-black border-2 border-black shadow-xs active:translate-y-0.5 transition-all"
        >
          {isKh ? 'យល់ព្រម' : 'Done'}
        </button>
      </div>
    </div>
  );
};
