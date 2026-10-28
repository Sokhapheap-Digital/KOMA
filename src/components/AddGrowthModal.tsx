import React, { useState } from 'react';
import { X, TrendingUp, Calendar } from 'lucide-react';
import { Child, GrowthRecord, Language, getChildName } from '../types';
import { translations } from '../data/translations';
import { KidAvatarFace } from './KidMascot';
import { saveErrorMessage } from '../lib/errors';

interface AddGrowthModalProps {
  child: Child;
  allChildren?: Child[];
  language: Language;
  onSave: (record: GrowthRecord, targetChildId?: string) => Promise<void>;
  onClose: () => void;
}

const formatToDDMMYYYY = (isoDate?: string): string => {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    const [y, m, d] = parts;
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
  }
  return isoDate;
};

export const AddGrowthModal: React.FC<AddGrowthModalProps> = ({
  child: initialChild,
  allChildren,
  language,
  onSave,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';
  const [selectedChildId, setSelectedChildId] = useState(initialChild.id);
  const currentChild = allChildren?.find((c) => c.id === selectedChildId) || initialChild;

  const [date, setDate] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [headCircumferenceCm, setHeadCircumferenceCm] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || isSaving) return;
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm);
    const head = headCircumferenceCm ? parseFloat(headCircumferenceCm) : undefined;

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលទម្ងន់ និងកម្ពស់ឱ្យបានត្រឹមត្រូវ។' : 'Please enter a valid weight and height.');
      return;
    }

    const [by, bm, bd] = currentChild.birthDate.split('-').map(Number);
    const [ry, rm, rd] = date.split('-').map(Number);
    const bDate = new Date(by, bm - 1, bd);
    const rDate = new Date(ry, rm - 1, rd);
    const diffMonths = Math.max(0, Math.round((rDate.getTime() - bDate.getTime()) / (1000 * 60 * 60 * 24 * 30.4375)));

    const newRecord: GrowthRecord = {
      id: `growth-${Date.now()}`,
      date,
      ageMonths: diffMonths,
      weightKg: w,
      heightCm: h,
      headCircumferenceCm: head,
    };

    setErrorMsg('');
    setIsSaving(true);
    try {
      await onSave(newRecord, currentChild.id);
    } catch (err) {
      console.error('Failed to save growth record:', err);
      setErrorMsg(saveErrorMessage(err, isKh));
      setIsSaving(false);
    }
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto overflow-x-hidden touch-pan-y overscroll-x-none"
    >
      <div className="w-full max-w-md max-h-[92vh] bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border-2 border-black relative my-auto animate-in fade-in zoom-in-95 duration-150 overflow-y-auto overflow-x-hidden touch-pan-y select-none">
        <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#E8F8F0] flex items-center justify-center text-[#36B37E] shrink-0">
              <TrendingUp className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-black leading-tight">
                {isKh ? 'កត់ត្រាការលូតលាស់' : (t.addGrowthRecord || 'Log New Growth Measurement')}
              </h3>
              <p className="text-xs text-stone-500 font-bold mt-0.5">{getChildName(currentChild, language)}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full border-2 border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Child Selector Pills for Parent */}
        {allChildren && allChildren.length > 1 && (
          <div className="mt-3">
            <label className="block text-[11px] font-black text-black mb-1.5">
              {isKh ? 'ជ្រើសរើសកូន' : 'Select Child to Record'}
            </label>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5 px-1.5 pl-2">
              {allChildren.map((c) => {
                const isSelected = c.id === currentChild.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedChildId(c.id);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${isSelected
                      ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
                      : 'bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                  >
                    <div className="w-5 h-5 rounded-full border border-black overflow-hidden bg-white shrink-0 flex items-center justify-center">
                      <KidAvatarFace
                        variant={c.gender === 'female' ? 'girl' : 'boy'}
                        className="w-5 h-5"
                        bg="transparent"
                      />
                    </div>
                    <span>{getChildName(c, language)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-3.5 space-y-3">
          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{isKh ? 'កាលបរិច្ឆេទនៃរម្វាស់' : 'Measurement Date'}</span>
            </label>
            <div className="relative w-full min-w-0 max-w-full group">
              <div className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                <span className={date ? 'text-black font-bold' : 'text-stone-400 font-bold'}>
                  {date ? formatToDDMMYYYY(date) : 'dd/mm/yyyy'}
                </span>
                <Calendar className="w-4 h-4 text-black stroke-[2.5] shrink-0 ml-2" />
              </div>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                onClick={(e) => {
                  try {
                    (e.currentTarget as any).showPicker?.();
                  } catch {}
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                    try {
                      (e.currentTarget as any).showPicker?.();
                    } catch {}
                  }
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 text-[16px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1">
                {isKh ? 'ទម្ងន់ (គីឡូក្រាម) *' : `${t.weightLabel || 'Weight (kg)'} *`}
              </label>
              <input
                type="number"
                step="0.1"
                required
                placeholder="e.g. 11.5"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1">
                {isKh ? 'កម្ពស់ (សង់ទីម៉ែត្រ) *' : `${t.heightLabel || 'Height (cm)'} *`}
              </label>
              <input
                type="number"
                step="0.1"
                required
                placeholder="e.g. 85.0"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ទំហំក្បាល (សង់ទីម៉ែត្រ) (ស្រេចចិត្ត)' : `${t.headCircumferenceLabel || 'Head Circumference (cm)'} (Optional)`}
            </label>
            <input
              type="number"
              step="0.1"
              placeholder={isKh ? 'ឧ. 47.0 (ស្រេចចិត្ត)' : 'e.g. 47.0 (optional)'}
              value={headCircumferenceCm}
              onChange={(e) => setHeadCircumferenceCm(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-3 bg-white hover:bg-stone-50 text-black border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all cursor-pointer"
            >
              {t.cancelAction || 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 px-3 bg-[#36B37E] hover:bg-[#2FA270] text-white border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {isSaving ? (isKh ? 'កំពុងរក្សាទុក...' : 'Saving...') : (t.saveRecord || 'Save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
