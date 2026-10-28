import React, { useState } from 'react';
import { X, ShieldPlus, Calendar, Building2, FileText, CircleCheck } from 'lucide-react';
import { Child, Language, VaccineCategoryType, VaccineDose, getChildName } from '../types';
import { translations } from '../data/translations';

import { CAMBODIAN_HOSPITALS } from '../data/cambodiaVaccineSchedule';
import { todayLocalIso } from '../lib/date';
import { saveErrorMessage } from '../lib/errors';

interface AddVaccineModalProps {
  child: Child;
  language: Language;
  onClose: () => void;
  onSave: (child: Child, newVaccine: VaccineDose) => Promise<void>;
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

export const AddVaccineModal: React.FC<AddVaccineModalProps> = ({
  child,
  language,
  onClose,
  onSave,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [nameEn, setNameEn] = useState('');
  const [nameKh, setNameKh] = useState('');
  const [category, setCategory] = useState<VaccineCategoryType>('OTHER');
  const [isCompleted, setIsCompleted] = useState(false);
  const [dueDate, setDueDate] = useState(todayLocalIso);
  const [completedDate, setCompletedDate] = useState(todayLocalIso);
  const [hospital, setHospital] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!nameEn.trim() && !nameKh.trim()) || isSaving) return;

    const newDose: VaccineDose = {
      id: `custom-vac-${Date.now()}`,
      category,
      nameEn: nameEn.trim() || nameKh.trim(),
      nameKh: nameKh.trim() || nameEn.trim(),
      doseNumber: 1,
      totalDoses: 1,
      recommendedAgeMonths: 0,
      recommendedAgeLabelEn: 'Custom / Additional',
      recommendedAgeLabelKh: 'បន្ថែមពិសេស',
      isCompleted,
      // A dose recorded as already given is scheduled on the day it was given.
      dueDate: isCompleted ? completedDate : dueDate,
      completedDate: isCompleted ? completedDate : undefined,
      hospital: hospital.trim() || undefined,
      lotNumber: lotNumber.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    setErrorMsg('');
    setIsSaving(true);
    try {
      await onSave(child, newDose);
    } catch (err) {
      console.error('Failed to save custom vaccine:', err);
      setErrorMsg(saveErrorMessage(err, isKh));
      setIsSaving(false);
    }
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto overflow-x-hidden touch-pan-y overscroll-x-none"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border-2 border-black relative my-auto animate-in fade-in zoom-in-95 duration-150 overflow-x-hidden touch-pan-y">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-black/10">
          <div className="w-10 h-10 rounded-full border-2 border-black bg-[#36B37E] text-white flex items-center justify-center font-bold">
            <ShieldPlus className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-sm font-black text-black leading-tight">
              {isKh ? 'បន្ថែមវ៉ាក់សាំងថ្មី' : 'Add Custom Vaccination'}
            </h2>
            <p className="text-[11px] text-stone-500 font-bold">
              {getChildName(child, language)}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះវ៉ាក់សាំង (អង់គ្លេស) *' : 'Vaccine Name (English) *'}
            </label>
            <input
              type="text"
              required={!nameKh.trim()}
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
              placeholder="e.g. Hepatitis A Booster, COVID-19"
              className="w-full px-3 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold focus:outline-none focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះវ៉ាក់សាំង (ភាសាខ្មែរ)' : 'Vaccine Name (Khmer - Optional)'}
            </label>
            <input
              type="text"
              value={nameKh}
              onChange={(e) => setNameKh(e.target.value)}
              placeholder="ឧ. វ៉ាក់សាំងការពារជំងឺរលាកថ្លើមប្រភេទ ក"
              className="w-full px-3 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold focus:outline-none focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1">
                {isKh ? 'ប្រភេទ' : 'Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as VaccineCategoryType)}
                className="w-full min-w-0 max-w-full box-border px-2.5 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold focus:outline-none focus:bg-white"
              >
                <option value="BCG">BCG</option>
                <option value="OPV">OPV (Polio)</option>
                <option value="HIB">Pentavalent (HIB)</option>
                <option value="PCV">PCV</option>
                <option value="OTHER">Other / Special</option>
              </select>
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1">
                {isKh ? 'ស្ថានភាព' : 'Status'}
              </label>
              <select
                value={isCompleted ? 'completed' : 'scheduled'}
                onChange={(e) => setIsCompleted(e.target.value === 'completed')}
                className="w-full min-w-0 max-w-full box-border px-2.5 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold focus:outline-none focus:bg-white"
              >
                <option value="scheduled">{isKh ? 'គ្រោងទុក (Scheduled)' : 'Scheduled'}</option>
                <option value="completed">{isKh ? 'បានចាក់រួច (Completed)' : 'Completed'}</option>
              </select>
            </div>
          </div>

          {/* Date Input (Administered Date or Due Date) */}
          <div className="w-full min-w-0 max-w-full">
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>{isCompleted ? (isKh ? 'កាលបរិច្ឆេទចាក់' : 'Administered Date') : (isKh ? 'ថ្ងៃកំណត់ចាក់' : 'Due Date')}</span>
              </label>
              <div className="relative w-full min-w-0 max-w-full group">
                <div className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                  <span className={(isCompleted ? completedDate : dueDate) ? 'text-black font-bold' : 'text-stone-400 font-bold'}>
                    {(isCompleted ? completedDate : dueDate) ? formatToDDMMYYYY(isCompleted ? completedDate : dueDate) : 'dd/mm/yyyy'}
                  </span>
                  <Calendar className="w-4 h-4 text-black stroke-[2.5] shrink-0 ml-2" />
                </div>
                <input
                  type="date"
                  required
                  value={isCompleted ? completedDate : dueDate}
                  onChange={(e) => {
                    if (isCompleted) {
                      setCompletedDate(e.target.value);
                    } else {
                      setDueDate(e.target.value);
                    }
                  }}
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

            {/* Where vaccine was taken at / Hospital / Health Center */}
            <div className="w-full min-w-0 max-w-full mt-3">
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Building2 className="w-2.5 h-2.5 text-black stroke-[2.5] shrink-0 " />
                <span>{isKh ? 'ទីកន្លែងចាក់ថ្នាំ / មន្ទីរពេទ្យ' : 'Where Vaccine Was Taken (Hospital / Clinic)'}</span>
              </label>
              <input
                type="text"
                list="custom-vaccine-hospitals"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                placeholder={isKh ? 'ឧ. មន្ទីរពេទ្យកុមារជាតិ, មណ្ឌលសុខភាព...' : 'e.g. National Pediatric Hospital, Kantha Bopha...'}
                className="w-full px-3 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold focus:outline-none focus:bg-white"
              />
              <datalist id="custom-vaccine-hospitals">
                {CAMBODIAN_HOSPITALS.map((h, idx) => (
                  <option key={idx} value={isKh ? h.kh : h.en} />
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{isKh ? 'ចំណាំ' : 'Notes (Optional)'}</span>
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Batch #, remarks"
              className="w-full px-3 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold focus:outline-none focus:bg-white"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-3 bg-white hover:bg-stone-50 text-black font-black rounded-2xl text-xs border-2 border-black active:translate-y-0.5 transition-all"
            >
              {t.cancel || 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 px-3 bg-[#36B37E] hover:bg-[#2FA270] text-white font-black rounded-2xl text-xs border-2 border-black shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:cursor-wait"
            >
              <CircleCheck className="w-4 h-4 stroke-[2.5]" />
              <span>{isSaving ? (isKh ? 'កំពុងរក្សាទុក...' : 'Saving...') : (isKh ? 'រក្សាទុកវ៉ាក់សាំង' : 'Save Vaccine')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
