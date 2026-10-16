import React from 'react';
import { Phone, X, HeartPulse } from 'lucide-react';
import { Language } from '../types';

interface EmergencyHotlineModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

interface HotlineEntry {
  number: string;
  displayNumber: string;
  nameKh: string;
  nameEn: string;
  descKh: string;
  descEn: string;
  badge: string;
  color: string;
}

export const EmergencyHotlineModal: React.FC<EmergencyHotlineModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;

  const isKh = language === 'kh';

  const hotlines: HotlineEntry[] = [
    {
      number: '119',
      displayNumber: '119',
      nameKh: 'សង្គ្រោះបន្ទាន់ & រថយន្តសង្គ្រោះ (SAMU)',
      nameEn: 'Medical Emergency & Ambulance (SAMU)',
      descKh: 'ហៅរថយន្តសង្គ្រោះបន្ទាន់ទូទាំងប្រទេស ដោយឥតគិតថ្លៃ',
      descEn: 'Nationwide ambulance & medical emergency (Free)',
      badge: '24/7 Free',
      color: '#EE6748',
    },
    {
      number: '023430020',
      displayNumber: '023 430 020',
      nameKh: 'មន្ទីរពេទ្យគន្ធបុប្ផា (Kantha Bopha)',
      nameEn: "Kantha Bopha Children's Hospital",
      descKh: 'ពិនិត្យ និងព្យាបាលជំងឺកុមារធ្ងន់ធ្ងរ ២៤ម៉ោង ឥតគិតថ្លៃ',
      descEn: 'Free pediatric emergency & hospital care (24/7)',
      badge: '24/7 Free',
      color: '#0284C7',
    },
    {
      number: '023880475',
      displayNumber: '023 880 475',
      nameKh: 'មន្ទីរពេទ្យកុមារជាតិ (National Kids Hospital)',
      nameEn: 'National Pediatric Hospital (NPH)',
      descKh: 'សេវាសង្គ្រោះបន្ទាន់ និងពិគ្រោះជំងឺកុមារជាតិ',
      descEn: 'National specialized pediatric emergency & care',
      badge: 'Phnom Penh',
      color: '#1E7B53',
    },
  ];

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150"
    >
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative my-6 select-none animate-in zoom-in-95 duration-150">
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors z-10 cursor-pointer shadow-2xs"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 pb-3 border-b-2 border-black/10 pr-8">
          <div className="w-10 h-10 rounded-full border-2 border-black bg-[#FDF0ED] flex items-center justify-center text-[#EE6748] shrink-0">
            <HeartPulse className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-sm font-black text-black">
              {isKh ? 'ខ្សែទូរស័ព្ទសង្គ្រោះបន្ទាន់' : 'Emergency Hotlines'}
            </h3>
          </div>
        </div>

        {/* Hotline List */}
        <div className="mt-3.5 space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
          {hotlines.map((h, i) => (
            <div
              key={i}
              className="p-3 bg-[#FAF7EE] border-2 border-black rounded-2xl flex items-center justify-between gap-3 shadow-xs"
            >
              <div className="min-w-0 flex-1">
                <span className="text-xs font-black text-black block">
                  {h.displayNumber}
                </span>
                <h4 className="text-xs font-black text-black truncate leading-tight mt-0.5">
                  {isKh ? h.nameKh : h.nameEn}
                </h4>
              </div>

              <a
                href={`tel:${h.number}`}
                className="w-10 h-10 rounded-full border-2 border-black bg-[#1E7B53] hover:bg-[#186443] text-white flex items-center justify-center shrink-0 shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
                title={`Call ${h.displayNumber}`}
                aria-label={`Call ${h.displayNumber}`}
              >
                <Phone className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
